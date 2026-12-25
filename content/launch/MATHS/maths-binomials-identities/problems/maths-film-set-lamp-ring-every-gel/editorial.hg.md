## Samasya

**Saare k colours wali ring colourings gino, jahan turn aur flip se same design banta hai.**

```text
Input   Output
2       6
4 3     2
3 2
```

4 lamps aur 3 colours me ek colour do lamps par hai, paas paas ya aamne saamne, aur baaki do ek hi tareeke se lagte hain: 3 options guna 2, yani 6. 3 lamps aur 2 colours ka jawab 2 hai.

## Samasya samjho

- Ek design turns aur flips ki poori orbit hai.
- Saare k colours aane chahiye.
- `k > n` ho to 0.

> **Note:** Colourings ki list sirf bahut chhote n par chalti hai.

## Hal tak pahuncho

### Example 1: paanch lamps par do colours

n = 5 aur k = 2 lo. S(c) = 2^c - 2. 0 wale turn ke 5 cycles: S = 30. Baaki 4 turns ka 1 cycle: S = 0. 5 flips ke 3 cycles: 5 · 6 = 30. Total 60, 10 se bhaag, 6 designs.

**Kyun ye example?** Isse dikhta hai ki ek cycle wale move kabhi do colours nahi laga sakte.

### Brute force

Saari k^n colourings banao aur har orbit se ek rakho. n 20 tak pahunchne se pehle hi khatam.

### Optimal

Burnside se jawab 2n moves ke fixed colourings ka average hai. c cycles wala move wahi colourings fix karta hai jo har cycle par ek colour aur saare colours use kare, yani inclusion-exclusion se Σ (-1)^j C(k,j) (k-j)^c. Turns d | n se group hote hain: φ(d) turns ke n/d cycles. Odd n me flips ke (n+1)/2 cycles; even n me n/2 ke n/2+1 aur n/2 ke n/2.

## Code likho

Input padho, `lampRings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-film-set-lamp-ring-every-run]]

Time complexity O(t · (√n + τ(n)·k·log n)) hai aur extra space O(k) hai.

Aam galti: even n me ek hi mirror shape lagana, ya flips ginkar bhi n se bhaag dena.

**Cycles gino, phir poochho un cycles ko bharne ke kitne tareeke hain.**
