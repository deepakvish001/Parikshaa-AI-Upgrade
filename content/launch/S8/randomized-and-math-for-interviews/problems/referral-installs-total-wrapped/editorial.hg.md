## Samasya

**10^18 dinon tak ke campaign ke total installs modulo m nikalo.**

```text
Input         Output
2             573
3 2 13 1000   4
5 3 4 7
```

Roz ke installs 3, 6, 12 aur aise 13 din tak hain. Total 24573 hai, aur 1000 se uska remainder 573.

## Samasya samjho

- Jawab `a · (1 + r + ... + r^(n-1))` modulo `m` hai.
- `m` ka prime hona zaroori nahi, to `r - 1` se divide karne ka tareeka shayad ho hi na.
- 10^9 se chhoti values ka product 10^18 se kam hai, jo 64 bit me aata hai.

> **Note:** Fast powering `r^n` jaldi nikalta hai. Sum usi walk me ban sakta hai.

## Hal tak pahuncho

### Example 1: chhe terms

r = 2 aur 6 terms: S(1) = 1, S(2) = 1 · (1 + 2) = 3, S(3) = 3 · 2 + 1 = 7, aur S(6) = 7 · (1 + 8) = 63. Ye 2^6 - 1 hai, jaisa hona chahiye.

**Kyun ye example?** 6 ke bits 110 hain, to dono tarah ke steps aate hain.

### Brute force

Din dar din jodo. 10^18 din par ye kai saal chalega.

### Optimal

Pehle k terms ke do numbers rakho: sum `S` aur power `r^k`. k double karne par `S · (1 + P)` aur `P · P` milta hai. Ek term aur jodne par `S · r + 1` aur `P · r`. `n` ke bits sabse upar se padho: hamesha double karo, aur bit 1 ho to ek term jodo. Lagbhag 60 steps.

## Code likho

Input padho, `counterShows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:referral-installs-total-wrappe-run]]

Time complexity O(q log n) hai aur extra space O(1) hai.

Aam galti: remainder lene ke baad division formula lagana. Tab division exact nahi rehta.

**Jab divide nahi kar sakte, to sum ko double karo.**
