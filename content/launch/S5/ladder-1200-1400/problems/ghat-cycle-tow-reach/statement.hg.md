Ek road par `n` points hain, `0` se `n − 1` tak numbered, aur point `i` ki height `h[i]` metre hai. Cyclist point `0` se shuru karke point dar point, order me chalta hai.

Point `i` se point `i + 1` tak:

- `h[i + 1] ≤ h[i]` ho to safar **free** hai;
- `h[i + 1] > h[i]` ho to `d = h[i + 1] − h[i]` metre ki **chadhai** hai. Ya to wo `d` units energy kharch karta hai, ya ek **tow** leta hai jo poori chadhai bina energy ke paar kara deta hai.

Uske paas `E` units energy aur poore safar me zyada se zyada `k` tows hain, aur wo har chadhai ka tareeka soch samajh kar chunta hai.

**Do numbers print karo: sabse door ka point jahan wo pahunch sakta hai, aur `k` tows ke saath point `n − 1` tak pahunchne ke liye kam se kam energy.** Pehli hi chadhai mushkil ho to pehla number `0`. Har chadhai tow le sake to doosra `0`.

`furthestPoint(h, E, k)` aur `leastEnergy(h, k)` functions likho (Python aur C me: `furthest_point`, `least_energy`). Road me `10^5` points ho sakte hain, aur doosra number `2^31` paar kar sakta hai: 64-bit integers use karo.
