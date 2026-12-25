## Samasya

**Valid rosters gino aur un sab ki night duties ka sum bhi.**

```text
Input   Output
7 1 1   121 154
4 0
```

Fixed rest day hafte ko do barabar hisson me kaatta hai, aur har hisse ke 11 rosters hain.

## Samasya samjho

- Streak me day aur night duty dono ginti hain.
- Agle din ke liye sirf aakhri kind aur streak ki length maayne rakhti hai.
- Total rosters par hai, to ek night duty har us roster me gini jaati hai jisme wo hai.

> **Note:** D itna bada hai ki din-ba-din loop namumkin hai.

## Hal tak pahuncho

### Example 1: do blocks ko jodna

`A = 1` par ek din ke 3 rosters aur 1 night duty hai. Do dinon ke RR, RD, RN, DR, NR, yaani 5 rosters. Night duties RN aur NR me hain, total 2. Do din ka block ek-ek din ke do blocks se waise hi banta hai jaise matrices judti hain.

**Kyun ye example?** Isse dikhta hai ki lambe block ka night total dono halves se aata hai.

### Brute force

Saare `3^D` rosters likho. 20 din ke baad hi ye bahut slow hai.

### Optimal

Zyada se zyada 13 states lo: rest, ya streak length ke saath aakhri kind. `P` block ke raaste ginta hai, `Q` un raaston ki night duties. Jude block me night pehle half me hai ya doosre me, isse `Q = P1 Q2 + Q1 P2` milta hai. `2^k` dinon ke blocks pehle se banao aur do row vectors par lagao. Fixed din ek step hai, phir galat states mita do.

## Code likho

Input padho, `nightTotals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:night-duty-totals-across-all-r-run]]

Time complexity O(S^3 · 60 + m · 60 · S^2), S = 2A + 1 hai aur extra space O(S^2 · 60) hai.

Aam galti: `Q` me do halves me se sirf ek rakhna.

**Saare raaston par kuch jodna ho to count ke saath sum bhi le chalo.**
