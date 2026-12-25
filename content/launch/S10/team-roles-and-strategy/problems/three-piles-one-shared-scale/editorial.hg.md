## Samasya

**Teeno dheron ke lots ka order banao, har dher ka order rakhte hue, taaki fee guna finishing minute ka sum sabse kam ho.**

```text
Input   Output
2 1 0   25
2 1
1 5
1 2
```

Dher 1 me mehngi slip sasti ke neeche hai. Dono milkar 3 minute me 6 dete hain, to dher 2 ki akeli slip ke barabar hain.

## Samasya samjho

- Lot ki fee us minute par nirbhar hai jab uski weighing khatam hoti hai.
- Dher ke andar order tay hai; dheron ke beech free hai.
- Dher na ho to best order per minute fee se hai, sabse badi pehle.

> **Note:** Sirf upar wali slips compare karna tab fail hota hai jab mehngi slip sasti ke neeche chhupi ho.

## Hal tak pahuncho

### Example 1: ek chhupi slip

Dher 1 me (4, 1) ke neeche (1, 9), dher 2 me (2, 4) hai. Upar ke ratio 0.25 aur 2 hain, par dher 1 ka joda 5 minute me 10 hai, ratio 2. Wo dher 2 ke barabar hai. Dher 2 pehle lo to 4·2 + 1·6 + 9·7 = 77.

**Kyun ye example?** Isse dikhta hai ki ek block apni pehli slip se zyada keemti ho sakta hai.

### Brute force

Har dher se kitni slips gayi, us par DP ke n1 · n2 · n3 states hain, limits par karib 4 · 10^12.

### Optimal

Agar slip ka ratio upar wale block se zyada hai, to best plan dono ko lagataar weigh karta hai, isliye unhe ek lot maano jiske minute aur rate jud jaate hain. Har dher ka ek stack ye saare merges karta hai, har slip ek baar push aur pop hoti hai. Uske baad dher me neeche ratio kabhi nahi badhta, to saare blocks ko ratio se, sabse bada pehle, sort karna har dher ka order rakhta hai. Ratio cross multiplication se compare karo aur har block ki fee `rate · start + inside` se jodo.

## Code likho

Input padho, `leastFees` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:three-piles-one-shared-scale-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf ek baar merge karna. Merge ke baad naya block upar wale ko bhi hara sakta hai.

**Jo saath jaana hi chahiye use jod do, to tay order free blocks ban jaata hai.**
