**`function runStalls(jobs, units)` likho**, jo async jobs chalaye aur kabhi `units` se zyada bijli units use na kare. Har job `{ size, run }` hai: chalte waqt use `size` units chahiye, aur `run()` use shuru karke promise deta hai. Kharab job `run()` ke andar turant `throw` bhi kar sakti hai.

- Jobs **theek diye gaye order mein** shuru hoti hain. Agli job tabhi shuru hoti hai jab kaafi units khaali hon. Uske peeche wali chhoti job aage nahi kood sakti.
- Ek saath `units` se zyada units kabhi use mat karo. Job apne units tab chhodti hai jab uska promise settle ho, achha ya bura. Throw karne wali job koi unit nahi leti.
- **Jobs ke order** mein array ka promise return karo: `{ ok: true, value }` ya `{ ok: false, error }`, jahan `error` error ka message hai.
- Ek job fail ho to baaki nahi rukti. Koi job na ho to array khaali.

Function ke aas paas ka program jobs banata hai, har start ka time log karta hai aur results print karta hai.
