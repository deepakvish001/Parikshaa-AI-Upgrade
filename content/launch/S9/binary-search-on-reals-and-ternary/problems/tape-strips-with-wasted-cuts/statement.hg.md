Ek packing godown me tape ke `n` bache hue rolls hain. Roll `i` ki length `rolls[i]` cm hai. Packers ko `k` strips chahiye, sabki **length same** `L`. Do rolls ke tukde jodkar strip nahi banti.

Cutting machine kharab hai: **do strips ke beech** ka har cut `w` cm tape barbaad karta hai. Isliye ek roll se `m` strips tabhi nikalti hain jab `m·L + (m − 1)·w` uski length se zyada na ho. Roll ke end me bacha tape phenk diya jaata hai, uska koi kharcha nahi.

**Wo sabse badi length `L` batao jiske liye kam se kam `k` strips kat sakein.** `L` ka poora number hona zaroori nahi. Agar `0` se badi koi length kaam nahi karti, to jawab `0` hai.

Function `longestStrip(rolls, k, w)` likho (Python aur C me: `longest_strip`) jo `L` lautaye.
