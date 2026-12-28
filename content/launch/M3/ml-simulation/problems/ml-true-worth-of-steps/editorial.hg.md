## Samasya

**Har plan ke liye n guna average ke variance ki exact limit nikaalo, aur wo plan jise sabse kam din chahiye.**

```text
Input   Output
1       25.00000000 0.00000000 75.00000000
3 2     1.00000000 0.00000000 3.00000000
0 10    1
2 2
2 2
0 4
4 0
3 1
1 3
```

Plan 2 mein `r` din door ke notes ka covariance 25 · 0.5^r hai. Isliye limit 25 + 2 · (12.5 + 6.25 + …) = 75 hai, 25 ka teen guna.

## Samasya samjho

- Saare plans ka mean aur `s²` ek hi hai; sirf dino ke beech ka rishta alag hai.
- `c` 1 se kam ho to plan independent draws se behtar hai.
- Ek area se doosre tak jaane ke chances dono taraf ek jaise hona zaroori nahi.

> **Note:** Jo plan gol ghoomta hai uske covariances kabhi khatam nahi hote, phir bhi uski limit hoti hai.

## Hal tak pahuncho

### Example 1: ek aalsi coin

Do areas, notes 0 aur 2, aur badalne ka chance 0.25. Tab g = (-1, 1) aur P g = 0.5 g. Equation h - P h = g se h = 2 g milta hai. Limit g · (4 g - g) ka mean = 3 hai, jabki s² = 1, isliye c = 3.

**Kyun ye example?** Vector `h` ka andaza lagakar turant jaancha ja sakta hai.

### Brute force

Doori ke baad doori covariances jodo. 80 areas wale dheeme plan mein hazaaron dooriyan ginti mein aati hain, aur gol plan mein sum hamesha jhoolta rehta hai.

### Optimal

Agar h - P h = g ho, to n dino par g ka sum simat jaata hai: wo bina correlation wale steps ka sum hai, plus shuru ka h minus ant ka h. Kinaare badhte nahi, isliye limit aise ek step ka variance hai, yaani h² - (P h)² = g (2h - g) ka π se weighted sum. Matrix I - P singular hai; Π jodne se, jiski har row π hai, wo theek ho jaati hai aur h ka π-mean 0 ban jaata hai.

## Code likho

Input padho, `worth_of_days` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m k^3) hai aur extra space O(m k^2) hai.

Aam galti: Table ko pehle symmetric bana dena. Isse ek hi disha mein chalne ka fayda kho jaata hai.

**Ek equation solve karo aur kabhi na khatam hone wala sum poora.**
