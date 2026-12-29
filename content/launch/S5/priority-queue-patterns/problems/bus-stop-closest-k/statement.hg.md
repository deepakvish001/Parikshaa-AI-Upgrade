`n` students ek road par rehte hain. Student `i` (roll number, 1 se `n`) school gate se `h[i]` metre par rehta hai (negative matlab west). Van ek hi baar point `T` par rukti hai aur usme `k` seats hain. Wo **stop ke sabse paas** wale `k` students ko milti hain, distance `|h[i] - T|` se; barabari me **chhota roll number** jeetta hai.

**`k` students ke roll numbers print karo, sabse paas wala pehle** (barabar distance: chhota roll number pehle).

`closestK(h, T, k)` function likho (Python aur C me: `closest_k`) jo roll numbers isi order me lautaaye.

Points dono taraf `1500000000` metre tak ho sakte hain, isliye distance `3000000000` tak ja sakti hai, jo 32-bit `int` me nahi aata: 64-bit number use karo (C++ aur C me `long long`, Java me `long`).
