'use client'
import * as z from "zod";
import React from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from "@/components/Input";
import { Button } from "@/components/Button";

const User = z.object({
  name: z.string().min(3),
  age: z.number(),
});

//this is the manual way of doing it
// type Inputs = {
//   name: string;
//   age: number;
//   height: number;
// }

//using zod infer to extract the type from the schema
type Inputs = z.infer<typeof User>;


// use input from shadcn 
// https://ui.shadcn.com/docs/components/input


export default function Home() {
  const { watch, register, handleSubmit, formState: { errors } } = useForm<Inputs>({
    defaultValues: {
      name: "Bo",
      age: 10,
    },
    mode: "onSubmit",
    reValidateMode: "onChange",
    resolver: zodResolver(User),
  })
  const onSubmit: SubmitHandler<Inputs> = (data) => console.log(data)

  return (
    <div className="flex min-h-screen flex-col items-center justify-between p-24">
      <form onSubmit={handleSubmit(onSubmit)}>

        <div>Name:</div>
        <Input className="border" {...register("name")} />
        {errors.name && <span>{errors.name.message} </span>}
        <div>Age:</div>
        <Input className="border" {...register("age")} />
        {errors.age && <span>{errors.age.message}</span>}
        <br />
        <Button className="border">Submit</Button>
      </form>
    </div>
  );
}


//npm i react-hook-form zod @hookform/resolvers class-variance-authority