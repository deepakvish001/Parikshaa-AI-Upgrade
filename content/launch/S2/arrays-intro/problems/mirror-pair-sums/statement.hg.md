Maths class me Riya ek lambi kaagaz ki patti banati hai jisme ek line me `n` boxes hain, aur har box me ek number likhti hai. Phir wo **patti ko beech se modti hai**, taaki pehla box aakhri box par aaye, doosra box aakhri se doosre box par aaye, aur aise hi aage.

Jo do boxes ek doosre par aate hain, unhe joda jaata hai. **Har jodi ke liye, bahar se andar ki taraf, dono numbers ka jod print karo.**

Agar `n` **odd** hai, to ek box bilkul beech me hota hai. Patti modne par beech wala box **khud par** aata hai, isliye uska number **khud me joda** jaata hai. Jaise, beech ke box me `9` ho to `9 + 9 = 18` milta hai. Ye beech wala jod hamesha aakhri number hota hai jo print hota hai.

To `(n + 1) / 2` jod hote hain, neeche ki taraf round karke: `n = 5` ke liye `3` jod, aur `n = 4` ke liye `2` jod.

Function `mirrorPairSums(a)` likho. Ise array `a` milta hai aur ye ek naya array lautata hai jiske box `i` me `a[i] + a[n - 1 - i]` ho, har `i` ke liye `0` se `(n - 1) / 2` tak. Numbers `2000000000` tak bade ho sakte hain, isliye jod 32-bit `int` ki seema se bada ho sakta hai. Baaki program input padhta hai aur tumhare function ka lautaya array ek line me, single spaces ke saath, print karta hai.
