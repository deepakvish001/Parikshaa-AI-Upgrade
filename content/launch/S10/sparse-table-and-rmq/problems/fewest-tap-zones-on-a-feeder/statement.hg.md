Ek feeder par `n` poles hain, aur pole `i` par voltage `a[i]` hai. Ek crew poles ke ek hisse ko **zones** me kaat kar theek karti hai. Zone matlab lagataar poles jinhe ek tap setting milti hai. Ye tabhi chalta hai jab **zone ke sabse zyada aur sabse kam voltage ka antar zyada se zyada `D` ho**.

`D` poore feeder ke liye ek hi hai.

**Har hisse `l..r` ke liye batao ki use dhakne ke liye kam se kam kitne zones chahiye.** Hisse ka har pole theek ek zone me hota hai, aur koi zone hisse ke bahar nahi jaata.

Function `fewestZones(a, d, queries)` likho (Python aur C me: `fewest_zones`) jo har query ki ginti usi kram me lautaye.
