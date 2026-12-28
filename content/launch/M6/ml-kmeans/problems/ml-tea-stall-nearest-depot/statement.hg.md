Ek chai company ke `n` stalls aur `k` doodh ke depots sheher ke map par hain. Har jagah ek point hai jiske do whole numbers hain, `x` aur `y`. Har stall ko doodh us depot se milta hai jo uske sabse paas hai.

Depots ki tulna ke liye hum **squared distance** lete hain. Stall $(x, y)$ par ho aur depot $(a, b)$ par, to wo hai

$$D = (x - a)^2 + (y - b)^2$$

Jis depot ka $D$ sabse chhota hai, wahi map par bhi sabse paas hai, isliye square root ki zaroorat nahi.

**`nearest_depot(stalls, depots)` likho.** `stalls` whole numbers ka array hai, shape `(n, 2)`, har row mein ek stall, aur `depots` whole numbers ka array hai, shape `(k, 2)`. `n` whole numbers return karo: har stall ke liye uske sabse paas wale depot ka row number. Rows `0` se gini jaati hain. Agar kai depots barabar paas hon, to **sabse chhote row number** wala chuno.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
