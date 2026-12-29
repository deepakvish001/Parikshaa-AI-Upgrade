Tumhe kuch sawaal milte hain, har ek me `n` aur `r`. **Print karo ki `n` players me se `r` players ki kitni alag teams ban sakti hain.** Order matter nahi karta: do teams alag tab hain jab kam se kam ek player ek me ho aur doosri me na ho. Is number ko C(n, r), ya "n choose r", kehte hain.

Ek function `nCr(n, r)` likho. Bade factorials mat nikaalo: 21! hi 64-bit integer ke liye bahut bada hai, aur `n` 60 tak jaata hai. Jawab ko `c = c * (n - i) / (i + 1)` se kadam-kadam banao, aur loop chhota rakhne ke liye C(n, r) = C(n, n - r) ka use karo.

0 players chunna theek 1 tareeka hai (khaali team), isliye C(n, 0) = 1. Jawab 118264581564861424 tak bada ho sakta hai, isliye use `long long` / `long` me rakho (JavaScript me `BigInt`).
