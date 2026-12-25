## Samasya

**Theek t gamlon se guzarne wali walks gino.**

```text
Input     Output
2 2 2 1   3
1 0
1 1
```

Teen walks (1, 0) se aur chaar (1, 1) se guzarti hain, to S(1) = 7. Do walks dono se, to S(2) = 2. Theek ek gamla: 7 - 2 · 2 = 3.

## Samasya samjho

- Walk sirf wahi gamle pa sakti hai jo ek doosre ke north-east me hon.
- Gate aur bench wale gamle bhi ginte hain.
- Gamle 300 se zyada nahi, par bageecha bahut bada hai.

> **Note:** t = 0 par ye saare gamlon se bachne wala aam inclusion-exclusion hai.

## Hal tak pahuncho

### Example 1: ek line me teen gamle

4 kadam ki ek row lo, gamle x = 1, 2 aur 3 par, aur t = 3. Ek hi walk hai. S(3) = 1 hai aur isse lambi chain nahi, to jawab 1. t = 2 par: S(2) = 3 aur S(3) = 1, to 3 - 3 · 1 = 0.

**Kyun ye example?** Teen gamlon wali walk S(2) me teen baar ginti hai.

### Brute force

Har crossing par gamlon ki har ginti ka count rakho. 10^5 guna 10^5 bageeche me 10^10 crossings hain.

### Optimal

Gamlon ko x, phir y se sort karo. Chain un gamlon ki list hai jinhe ek walk order me pa sakti hai; uski walks tukdon ke binomials ka product hain. Har chain ko ek gamle se badhakar S(j) se S(j + 1) nikaalo. e gamlon wali walk S(j) me C(e, j) baar aati hai. Binomial inversion inhe exact ginti banata hai: j = t se k tak (-1)^(j - t) · C(j, t) · S(j) jodo.

## Code likho

Input padho, `countRoutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flower-pots-passed-exactly-t-run]]

Time complexity O(n + m + k^3) hai aur extra space O(n + m + k^2) hai.

Aam galti: S(t) print karna. Wo t se zyada gamlon wali walks ko bhi kai baar ginta hai.

**Pehle chune hue points gino, phir C(j, t) se chunaav hatao.**
