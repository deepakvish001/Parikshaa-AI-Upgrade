**Zyada se zyada 256 group queries me pata karo ki `n` band boxes me se kin me king hai.** `1` se `n` tak number wale har box me **ek white king hai ya kuch nahi**. Boxes 1000 tak ho sakte hain.

Box numbers ke group par ek query **sirf ye batati hai ki group ke kitne boxes me king hai**.

`findKings(n)` likho (Python aur C me: `find_kings`). Ye `n` characters ki string lautata hai (C me array `kings` bharta hai): character `i`, `1` hai agar box `i` me king hai aur `0` agar khaali hai. Starter ka `ask` call karo:

- `ask(group)` `1` se `n` tak ke box numbers ki list leta hai (C me: `ask(group, size)`) aur unme kings ki ginti lautata hai. List me do baar aaya box ek baar gina jaata hai. List khaali bhi ho sakti hai.
- 256 se zyada calls par program `Too many questions` print karke ruk jaata hai, aur jawab galat hota hai.

Input me `ask` ke liye chhupe boxes hain. Tumhare function ko unhe nahi padhna hai.
