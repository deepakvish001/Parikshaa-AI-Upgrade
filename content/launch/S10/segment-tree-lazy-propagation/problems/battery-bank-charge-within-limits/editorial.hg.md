## Samasya

**Limits 0 aur C ke saath ranges me charge jodo ya nikaalo, aur range ka sabse kam aur sabse zyada charge batao.**

```text
Input      Output
4 6 10     2 9
2 7 9 4    2 7
2 1 4      0 5
1 1 4 5
1 2 3 -8
2 1 3
1 1 4 -4
2 1 4
```

C = 10 aur 2 7 9 4 se, 5 jodne par 7 10 10 9. Beech se 8 nikaalne par 7 2 2 9, to check 2 7 deta hai. Sabse 4 nikaalne par 3 0 0 5.

## Samasya samjho

- Limits har message ke baad lagti hain, sirf ant me nahi.
- Barbaad hui units wapas nahi aati.
- Ek check do numbers deta hai.

> **Note:** Saare badlav jodkar ek baar clip karna galat hai.

## Hal tak pahuncho

### Example 1: ek battery

C = 10 aur charge 4. 9 jodo: 10, 13 nahi. 5 nikaalo: 5. Sirf total +4 lagate to 8 aata.

**Kyun ye example?** Isse dikhta hai ki limit lagte hi messages ka kram matter karta hai.

### Brute force

Har message range ki har battery par lagao, karib 1 billion steps.

### Optimal

Battery par har message f(y) = clip(y + a, b, c) hai, aur aise do milkar usi shakl ka hota hai. Tag par naya niyam (a2, 0, C) lagane ke liye a = a + a2, b = clip(b + a2), c = clip(c + a2). Aisa function values ka kram nahi ulat-ta, to node ka min aur max seedhe usse guzarte hain. Lazy tree dono kaam O(log n) me karta hai.

## Code likho

Input padho, `bankLevels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:battery-bank-charge-within-lim-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: sirf naye limits rakhna. Purane floor aur ceiling ko bhi khiskana aur kaatna zaroori hai.

**Lazy tag tab chalte hain jab do updates milkar usi tarah ka ek update bante hain.**
