**Wo sabse badi length `L` batao jiske liye `L` lambi kam se kam `k` strips kat sakein.** `L` ka poora number hona zaroori nahi. Agar `0` se badi koi length kaam nahi karti, to jawab `0` hai.

- Tape ke `n` rolls hain. Roll `i` ki length `rolls[i]` cm hai.
- Sab strips ki **length same** hai. Do rolls ke tukde jodkar strip nahi banti.
- **Do strips ke beech** ka har cut `w` cm tape barbaad karta hai. Isliye ek roll se `m` strips tabhi nikalti hain jab `m·L + (m − 1)·w` uski length se zyada na ho.
- Roll ke end me bacha tape phenk diya jaata hai, uska koi kharcha nahi.

Function `longestStrip(rolls, k, w)` likho (Python aur C me: `longest_strip`) jo `L` lautaye.
