## Samasya

**Chances badalte rahein to uge hue gaddhon ke patches ki expected ginti rakho.**

```text
Input      Output
3 2        11500 13000 7000
90 50 40
2 0
1 30
```

Gaddha i se patch tab shuru hota hai jab wo uge aur pichhla gaddha na uge. Iske chances 0.9, 0.5 × 0.1 aur 0.4 × 0.5 hain, jinka sum 1.15 hai. 10000 se guna karne par 11500.

## Samasya samjho

- Gaddhe ek doosre se independent hain.
- Change baad ke saare jawabon ke liye bana rehta hai.
- Har value ka 10000 guna poora number hai, to rounding ki zaroorat nahi.

> **Note:** Padosi gaddhe ek hi patch me ho sakte hain, par isse chances jodne me koi dikkat nahi aati.

## Hal tak pahuncho

### Example 1: do gaddhe

Chances 50 aur 50 lo. Chaar outcomes me 0, 1, 1 aur 1 patches hain, to average 0.75 hai. Formula 0.5 + 0.5 × 0.5 = 0.75 deta hai.

**Kyun ye example?** Saare outcomes likhe ja sakte hain, aur formula ko unse seedha mila sakte hain.

### Brute force

Bade n ke liye 2^n outcomes banana namumkin hai. Har change ke baad n terms dobara jodne me bhi karib 2.5 billion steps lagte hain.

### Optimal

Har patch me theek ek sabse baayaan gaddha hai, to patches ki ginti aise gaddhon ki ginti hai. Maano I(i) 1 hai jab gaddha i sabse baayaan ho. Linearity se expectation P(I(i) = 1) ka sum hai, aur markers ka independent hona zaroori nahi. Gaddha i sabse baayaan tab hai jab wo uge aur gaddha i − 1 na uge, chance p[i] × (100 − p[i−1]) bata 10000, jahan p[0] = 0. To jawab ka 10000 guna inhi products ka sum hai. p[i] sirf term i aur term i + 1 me aata hai. Change par ye do terms ghatao, x rakho, wapas jodo aur total print karo.

## Code likho

Input padho, `patchForecast` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-sapling-patches-after-ch-run]]

Time complexity O(n + q) hai aur extra space O(n + q) hai.

Aam galti: Sirf term i update karna aur bhool jaana ki gaddha i, gaddha i + 1 ka baayaan padosi hai.

**Har block ko ek tay point par gino, phir chances jodo.**
