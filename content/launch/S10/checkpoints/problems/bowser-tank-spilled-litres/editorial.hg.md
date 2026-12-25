## Samasya

**x litre se steps l se r chalakar aakhri level aur gire litre batao, jabki akele steps badalte rehte hain.**

```text
Input       Output
4 3 10      0 1
7 6 -20 4   8 1
2 2 3 5
1 3 -2
2 2 3 5
```

Pehle sawaal me step 2 par 1 litre girta hai, aur step 3 tank khaali kar deta hai.

## Samasya samjho

- C ke upar ka fuel kho jaata hai aur gina jaata hai; kam fuel se nikaalna bas chhota ho jaata hai.
- Steps ka order maayne rakhta hai.
- Sawaal plan ko nahi badalta.

> **Note:** Poore block ka level aur spill dono sirf x se nikalne chahiye.

## Hal tak pahuncho

### Example 1: ek extra litre

C = 5 aur steps +4, -6, +7 lo. 0 se: 4, 0, 5 aur 2 gire. 5 se: 5 aur 4 gire, 0, 5 aur 2 gire, kul 6. Extra 5 litre me se 4 zyada gire, ek floor par kho gaya.

**Kyun ye example?** Isse dikhta hai ki do alag shuruaat same level par khatam hokar bhi alag matra gira sakti hain.

### Brute force

Har sawaal ke steps chalao. Limits par ye karib 10^9 steps hain.

### Optimal

Block x ko clamp(x + s, lo, hi) banata hai, aur aise do maps judkar ek bante hain. Ek litre zyada se shuru karo: wo tank me rehta hai, floor par kha liya jaata hai, ya girta hai. Neeche wali shuruaat floor se milti hai, upar wali ceiling se, isliye block a + max(0, x - t) girata hai. 0 aur C par uski values a aur t tay karti hain. Segment tree right child ko us level se chalakar jodta hai jo left child chhodta hai.

## Code likho

Input padho, `tankLog` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bowser-tank-spilled-litres-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: dono children ke spill same x ke liye jodna. Doosra child kisi aur level se shuru hota hai.

**Poochho ki input ki ek extra unit kahan jaati hai, jawab ki shakal dikh jaati hai.**
