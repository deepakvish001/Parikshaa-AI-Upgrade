## Samasya

**Ek link ko uski dono taraf sach rakho.**

```text
Input              Output
5                  yes
enrol asha maths   yes
admit music asha   maths music
courses asha       asha
students maths     no
enrol asha music
```

`asha` khud `maths` leti hai aur `music` use admit karta hai, isliye uske paas dono hain. Aakhri `enrol` ko wo link milta hai jo `music` ne banaya tha, aur false aata hai.

## Samasya samjho

- Ek student ke kai courses hain aur ek course ke kai students, isliye dono taraf list chahiye.
- Objects jude hain, unke naam nahi: `courses()` se `Course` objects milte hain, aur wahan se aage ja sakte ho.
- Return hui list call karne wale ki hai. Andar ki list object ki hai.

> **Note:** Ye two-way association hai: har object doosre tak pahunch sakta hai.

## Hal tak pahuncho

### Example 1: school ka club day

`ravi` `chess` mein enrol karta hai. Wo apni list mein `chess` likhta hai aur `chess.enrol(ravi)` call karta hai. Club `ravi` ko likhta hai aur use wapas call karta hai. Use apni list mein `chess` dikhta hai, wo false deta hai, aur calls ruk jaate hain.

**Kyun ye example?** Isse dikhta hai ki check sabse pehle kyun hai, aur doosre ko batane se pehle apni taraf kyun badalte hain.

### Brute force

Link sirf courses mein rakho. Tab `student.courses()` ko saare courses mein dhoondhna padega, aur student ke paas aisi list hai hi nahi. Ek global list chahiye hogi, jo har school ko ek se baandh degi.

### Optimal

Dono classes ko wahi teen kadam do: dekho ki link hai kya, apni list badlo, doosre object ko batao. Koi class doosre ke andar haath nahi daalti, aur program kisi bhi taraf se call kar sakta hai. Getters copy return karte hain.

```text
   Student  <------------------>  Course
   name()      0..*      0..*     name()
   enrol(course)                  enrol(student)
   drop(course)                   drop(student)
   courses()                      students()

   student.enrol(c) -> c.enrol(student) -> already there, stop
```

## Code likho

Ek `Student` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) for a call, k links of one object hai aur extra space O(links) hai.

Aam galti: Sirf usi taraf badalna jise call kiya gaya. Jab tak usi taraf se poochho sahi lagta hai, doosri taraf ke pehle sawaal par fail hota hai.

**Do siron wale link ka ek hi niyam hai: koi method sirf ek sira badalkar na chhode.**
