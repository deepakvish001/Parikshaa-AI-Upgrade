## Samasya

**Kai sawaalon ke liye n ke wo partitions gino jisme koi size r se zyada baar na aaye.**

```text
Input   Output
2       3
5 1     7
6 2
```

Pehle sawaal me 5 sacks ke allowed arrangements 5, 4+1 aur 3+2 hain. Doosre me 6 sacks ke 7 tareeke hain.

## Samasya samjho

- Dher ka arrangement ek partition hai: order matter nahi karta.
- Limit ek size ke repeat hone par hai, dheron ki ginti par nahi.
- `r ≥ n` ho to limit ka koi asar nahi.

> **Note:** Har sawaal par knapsack sahi hai par har ek me n² lagta hai.

## Hal tak pahuncho

### Example 1: saat sacks, har size ek baar

n = 7 aur r = 1 lo. Partition numbers 1, 1, 2, 3, 5, 7, 11, 15 hain. k = 1 ke cuts 2 aur 4 hain, sign minus, aur 10 pehle hi bada hai. To jawab 15 - part[5] - part[3] = 15 - 7 - 3 = 5: 7, 6+1, 5+2, 4+3, 4+2+1.

**Kyun ye example?** Isme k = 1 ki dono powers lagti hain, yahi do jagah aam galti hoti hai.

### Brute force

Har sawaal par knapsack chalao jo har size 0 se r baar le. n = 20000 aur bahut sawaalon par ye bahut slow hai.

### Optimal

Ek size s ka factor 1 + x^s + ... + x^(rs) = (1 - x^(s(r+1)))/(1 - x^s) hai. Neeche wale milke P(x) dete hain, yani partition numbers. Upar wale milke pentagonal series dete hain jisme x ki jagah x^(r+1) hai. To jawab P[n] + Σ (-1)^k (P[n - (r+1)k(3k-1)/2] + P[n - (r+1)k(3k+1)/2]). P ek baar isi series se r+1 = 1 lekar banta hai.

## Code likho

Input padho, `sackPiles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-railway-sack-piles-repea-run]]

Time complexity O(N·√N + t·√N), N is the largest n hai aur extra space O(N) hai.

Aam galti: r+1 ki jagah r lagana, ya har k ki doosri power chhod dena.

**Repeat par limit saade partitions ke upar ek sparse series hai.**
