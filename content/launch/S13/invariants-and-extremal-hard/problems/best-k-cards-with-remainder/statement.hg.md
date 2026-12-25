Jaipur ke ek card magician ke paas `n` cards hain. Card `i` par number `a_i` hai, jo negative bhi ho sakta hai. Aakhri trick ke liye wo **theek** `k` cards leta hai.

Trick tabhi chalti hai jab liye gaye cards ka sum `S`, `M` se divide karne par remainder `r` de. Yaani `S - r`, `M` se divisible ho. (Jaise `M = 5` ho to sum `-3` ka remainder 2 hai, kyonki `-3 - 2 = -5`.)

Sum jitna bada, taaliyan utni zyada. **Theek `k` cards ka sabse bada sum batao jisse trick chale.**

Function `bestTotal(a, k, M, r)` likho (Python aur C me: `best_total`) jo ye sum lautaye, ya bataye ki `k` cards ka koi chunaav kaam nahi karta.
