## Samasya

**Wo wheels gino jinme padosi alag hon aur har alloy use ho, ghumakar same hone wale ek baar gine jayen.**

```text
Input   Output
6 3     11
```

Sample 1 me 6 ke ring ki saare 3 alloys wali 60 colourings hain. Unme se 6 har 3 steps par repeat hoti hain, aur 6 ghumavon ka average 11 hai.

## Samasya samjho

- Ghumane se wahi wheel rehta hai, mirror image se nahi.
- Aakhri ghanti pehli ki padosi hai.
- `k` jab `n` se bada ho to jawab 0 hai.

> **Note:** `n` modulus se chhota hai, to uska inverse hai.

## Hal tak pahuncho

### Example 1: ek chhota wheel

4 ghantiyan aur 3 alloys lo. 3 alloys se 4 ke ring ki 18 colourings hain, aur unme se 12 me teeno use hote hain. 0 ka ghumav 12 rakhta hai, 1 aur 3 wale kuch nahi, aur 2 wala wo jo 2 ghantiyon par repeat hoti hain, jinme zyada se zyada do alloys hain, to kuch nahi. Jawab 12 / 4 = 3.

**Kyun ye example?** Isse dikhta hai ki har ghumav alag set of colourings rakhta hai.

### Brute force

Saari colourings likho aur ghumi hui copies me se ek rakho. n jab ek arab ke paas ho to ye namumkin hai.

### Optimal

`s` steps ka ghumav wahi colourings rakhta hai jo har gcd(s, n) ghantiyon par repeat hoti hain, aur ye us lambai ke ring ki colourings hain. j alloys wale L ke ring ki (j−1)^L + (−1)^L (j−1) sahi colourings hain. j par inclusion-exclusion se saare k alloys wali bachti hain. Theek phi(n/L) ghumavon ki lambai L hai. Saare divisors par jodo aur n se divide karo.

## Code likho

Input padho, `countWheels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:chime-wheel-alloys-turned-alik-run]]

Time complexity O(√n + d(n) · k · log n), d(n) is the number of divisors of n hai aur extra space O(k + d(n)) hai.

Aam galti: Colourings ki ginti ko n se divide karna. Repeat pattern wale wheels ke kam ghumav hote hain, to jawab galat aata hai.

**Ghumav tak ginne ke liye har ghumav jo rakhta hai uska average lo.**
