## Samasya

**List ke har badlav ke baad wo sabse pehla minute batao jab bhatti poori list khatam kar sakti hai.**

```text
Input       Output
3 5         9
2 1 6       12
6 1 3       16
4 2 4       14
1 2 3 1 1   16
```

Akele batch 1 ko 9 minute chahiye. Baad ke jawab list ke batches ka kram 1, 3, 2 lete hain.

## Samasya samjho

- Dono machines ka kram ek hi hai.
- Aaram karte batches ek doosre ko nahi rokte.
- Khaali list ka jawab 0 hai.

> **Note:** Tay kram ke liye khatam hone ka minute saare k par is value me sabse bada hai: "batch k tak roller time, plus uska aaram, plus batch k se aage ka bhatti time".

## Hal tak pahuncho

### Example 1: aaram kram tay karta hai

Do batches lo: (2, 9, 3) aur (3, 0, 4). Pehle batch 2: roller 3 aur 5 par khatam karta hai, bhatti batch 2 ko 7 tak sukhati hai, par batch 1 minute 14 tak aaram karta hai aur 17 par khatam hota hai. Pehle batch 1: wo 2 + 9 + 3 = 14 par khatam hota hai, aur batch 2 minute 18 par. To batch 2 pehle jaata hai, jabki uska roller time zyada hai.

**Kyun ye example?** Sirf roller time se sort karne par yahan 18 aata hai.

### Brute force

Har kram aazmaana namumkin hai. Sahi kram ke saath bhi har badlav ke baad poori list par chalna 30000 · 50000 steps tak hai.

### Optimal

Do padosi `x` aur `y` ko badlo. Sirf do values badalti hain, aur `x` pehle ja sakta hai jab `min(a_x + r_x, b_y + r_y) ≤ min(a_y + r_y, b_x + r_x)`. Ye ek tay kram me sach hota hai: `a ≤ b` wale batches badhte `a + r` se, phir baaki ghatte `b + r` se. Ye kram list par nirbhar nahi. To ek baar sort karo aur us par segment tree banao. Har tukda apna roller sum, bhatti sum aur khatam hone ka minute rakhta hai, aur do tukde `max(left finish + right oven, left roller + right finish)` se judte hain. Badlav ek leaf aur uske upar walon ko update karta hai.

## Code likho

Input padho, `ovenTimes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tea-roller-rest-oven-changing-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: sorting keys me se aaram ko chhod dena.

**Jab exchange proof har subset ke liye ek hi kram de, to wo kram data structure ka index ban sakta hai.**
