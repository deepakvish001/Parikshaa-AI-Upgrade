Coach Sandhu Ludhiana ke ek school ka cricket club chalate hain. Har match se pehle unhe `n` players ke squad me se `r` players ki team chunni hoti hai. Kram zaroori nahi: team bas players ka ek group hai. Do teams alag hain jab kam se kam ek player ek team me ho aur doosri me nahi.

Coach jaanna chahte hain ki unke paas kitne options hain. **Har sawaal ke liye `n` me se `r` players ki alag-alag teams ki ginti print karo.** Is number ko C(n, r), ya "n choose r", kehte hain.

Ek function `nCr(n, r)` likho. Bade factorials mat nikaalo: 21! hi 64-bit integer ke liye bahut bada hai, aur `n` 60 tak jaata hai. Jawab ko `c = c * (n - i) / (i + 1)` se kadam-kadam banao, aur loop chhota rakhne ke liye C(n, r) = C(n, n - r) ka use karo.

0 players chunna theek 1 tareeka hai (khaali team), isliye C(n, 0) = 1. Jawab 118264581564861424 tak bada ho sakta hai, isliye use `long long` / `long` me rakho (JavaScript me `BigInt`).
