## Samasya

**a / b ko exact likho, repeating digits brackets me.**

```text
Input   Output
5 14    0.3(571428)
```

5 < 14, to whole part 0 hai. Remainders 5, 8, 10, 2, 6, 4, 12 se digits 3, 5, 7, 1, 4, 2, 8 milte hain, aur phir 8 lautta hai. Loop uski pehli visit se shuru hota hai.

## Samasya samjho

- Bracket me sabse chhota block hota hai, jitni jaldi shuru ho sake.
- Minus sign dono ke signs se tay hota hai, whole part se nahi.
- Khatam hone wale result me brackets nahi hote.

> **Note:** Remainders sirf `|b|` tarah ke ho sakte hain, to point ke baad lagbhag `|b|` se zyada digits nahi.

## Hal tak pahuncho

### Example 1: loop jo der se shuru hota hai

7/12 lo. Whole part 0, remainder 7. 70 se 5 milta hai aur 10 bachta hai. 100 se 8, bachta hai 4. 40 se 3, phir 4 bachta hai. To 3 repeat hota hai: `0.58(3)`.

**Kyun ye example?** Loop point ke theek baad shuru nahi hota, aur ye sirf remainders se dikhta hai.

### Brute force

Reduced denominator ke 2 aur 5 factors gin kar loop se pehle ke digits nikaalo, baaki ke liye 10 ka order dhoondo aur ek bahut bade number ko divide karo. Sahi hai par big integers chahiye.

### Optimal

Sign lo, phir absolute values. `a / b` likho aur `rest = a % b` rakho. Jab tak `rest` 0 nahi aur pehle nahi dekha, uski position note karo, 10 se multiply karo, `rest / b` likho aur `rest % b` rakho. Dekhe hue remainder par ruke to us position par bracket kholo. Map ya `b` size ka array har check turant karta hai.

## Code likho

Input padho, `toDecimal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mess-share-decimal-loo-run]]

Time complexity O(|b|) hai aur extra space O(|b|) hai.

Aam galti: loop ko repeated remainder ki jagah repeated digit se pakadna.

**Long division me remainder hi poora state hai; wo repeat hua to sab repeat hoga.**
