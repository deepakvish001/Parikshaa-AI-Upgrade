## Samasya

**Har x ke liye wo pehla din batao jiska running balance kam se kam x ho.**

```text
Input       Output
4 3         1 3 -1
5 -3 7 -8
4 6 10
```

Balances 5, 2, 9 aur 1 hain. To 4 pehli baar din 1 par aur 6 din 3 par milta hai. Kisi din 10 ya zyada nahi.

## Samasya samjho

- Din ke baad wale balance me us din ka change shamil hai.
- Sirf x tak pahunchne wala pehla din matter karta hai.
- Sawaal alag-alag hain aur kisi bhi kram me aate hain.

> **Note:** Balance negative ho sakta hai, par har sawaal kam se kam 1 hai.

## Hal tak pahuncho

### Example 1: beech me ek giravat

Changes 3, -2, 4 se balances 3, 1, 5 bante hain. Ab tak ka sabse ooncha 3, 3, 5 hai. x = 2 ka jawab din 1. x = 4 ke liye kam se kam 4 wala pehla value din 3 par hai.

**Kyun ye example?** Balance beech me girta hai, par sabse ooncha value 3 par hi rehta hai.

### Brute force

Har sawaal ke liye din dobara chalo. 50000-50000 par ye 2.5 billion steps hain.

### Optimal

Jis pehle din balance x tak pahunchta hai, usi din ab tak ka sabse ooncha bhi pehli baar x tak pahunchta hai. Ye list kabhi neeche nahi jaati, to ise aadha karke search kar sakte hain. Ek pass me banao, phir har sawaal me lagbhag 16 steps.

## Code likho

Input padho, `firstDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rain-tank-first-day-level-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: balance par hi binary search karna, jo kram me nahi hai.

**List sorted na ho to bhi uska running maximum sorted hota hai.**
