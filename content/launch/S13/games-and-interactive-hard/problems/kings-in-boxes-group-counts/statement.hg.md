Chess club ne apni almaari jaldi me pack ki. Usme `n` band boxes hain, `1` se `n` tak number wale. Har box me **ek safed raja hai ya kuch nahi**, aur kisi ne likha nahi ki kisme kya hai.

Gopi ke paas ek machine hai jo band boxes ke andar dekh leti hai. Tum use box numbers ka ek group dete ho. Wo group ko machine me rakhta hai aur **sirf itna batata hai ki group ke kitne boxes me raja hai**. Machine zyada se zyada **256** baar chalti hai. Boxes 1000 tak ho sakte hain.

**Theek theek pata karo ki kin boxes me raja hai.**

Function `findKings(n)` likho (Python aur C me: `find_kings`). Ye `n` characters ki string lautata hai (C me ye array `kings` bharta hai): character `i`, `1` hai agar box `i` me raja hai aur `0` hai agar wo khaali hai. Iske andar `ask` call karo, jo starter me diya hai:

- `ask(group)` `1` se `n` tak ke box numbers ki list leta hai (C me: `ask(group, size)`) aur in boxes me rajaon ki ginti lautata hai. Jo box list me do baar ho wo ek baar gina jaata hai. List khaali bhi ho sakti hai.
- 256 se zyada baar call karne par program `Too many questions` print karke ruk jaata hai, aur jawab galat hota hai.

Input me chhupe hue boxes hain kyunki `ask` ko unki zaroorat hai. Tumhare function ko unhe nahi padhna hai.
