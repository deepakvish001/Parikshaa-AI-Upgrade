## Samasya

**Har kind ko aisa weight do jo ginti badhne par ghate, aur galtiyon ko un weights se naapo.**

```text
Input         Output
1             0.750000 1.500000
6 2           0.375000
0 0 0 0 1 1
0 0 1 0 0 1
```

Kind 0 ki chaar photos ka weight 0.75 hai aur kind 1 ki do photos ka 1.5, isliye dono kinds ke paas 3 points hain. Galat photos ke paas 6 mein se 2.25 hain.

## Samasya samjho

- $P$ sirf truth mein mile kinds ginta hai, saare `k` nahi.
- Photo ka weight uske sahi kind se aata hai, guess chahe jo ho.
- Saari photos ke weights ka jod $n$ hota hai.

> **Note:** Seekhne wala program yahi weights apne loss mein use kar sakta hai. Tab rare kind ki ek galti utna hi kheenchti hai jitna common kind ki kai galtiyan.

## Hal tak pahuncho

### Example 1: ek tray mein das pattiyan

10 pattiyon mein 8 healthy hain aur 2 mein rust hai. Weights 10 / (2 · 8) = 0.625 aur 10 / (2 · 2) = 2.5 hain. Aalsi program har baar healthy kehta hai. Uska seedha share of mistakes 0.2 hai, par weighted wala 2 · 2.5 / 10 = 0.5 hai.

**Kyun ye example?** Wahi aalsi jawab ek number mein theek lagta hai aur doosre mein sikka uchhalne jitna bura.

### Brute force

Har kind ko ginne ke liye saari photos par ek baar chalo. 100,000 photos aur 50 kinds par ye 5 million dheeme Python steps hain.

### Optimal

`np.bincount` `minlength=k` ke saath saare kinds ek saath ginta hai aur gayab kinds ki jagah bhi rakhta hai. 0 se zyada ginti ka mask $P$ deta hai aur 0 se divide hone se bachata hai. Weights ko truth se index karo to har photo ka ek weight milta hai, aur doosra mask galat photos chunta hai.

## Code likho

Input padho, `fair_mistakes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + k) hai aur extra space O(n + k) hai.

Aam galti: Kuch kinds gayab hon tab bhi `k` se divide karna. Tab weights ka jod $n$ nahi rehta. `minlength` bhool jaana bhi aam hai: array chhota nikalta hai.

**Ginti se divide karo, aur har class ek hi awaaz mein bolti hai.**
