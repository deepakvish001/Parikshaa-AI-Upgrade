## Samasya

**Har change ke baad saare spare cash se saari zarooraton tak maximum flow batao, do rings par jo har stop par judi hain.**

```text
Input          Output
3 2            7
9 0 0 7 0      10
-4 0 2 0 5
0 -6 0 0 0
2 -4 0 3 0 5
3 7 -6 4 0 0
```

Change 1 ke baad sirf pehla andar wala counter deta hai, aur uski road 7 le jati hai, to jawab 7 hai.

## Samasya samjho

- Cash ring par dono taraf ja sakta hai aur kisi bhi stop par ring badal sakta hai.
- Road limits total hain, har chakkar ki nahi.
- Change poora column badalta hai aur bana rehta hai.

> **Note:** Har change ke baad augmenting paths bahut slow hain. Aisi shakal chahiye jisme update ho sake.

## Hal tak pahuncho

### Example 1: do stops ke beech ek road

Stop 1 par spare 8, stop 2 par zaroorat 5, road limit 3 aur koi road nahi. Dene wale ke baad kaatna 8, lene wale par 5, road par 3 ka hai. Sabse sasta 3 hai.

**Kyun ye example?** Isse dikhta hai ki jawab dene walon ko lene walon se alag karne ka sabse sasta tareeka hai.

### Brute force

Har change ke baad max flow chalao. 20000 counters aur 10^4 changes par ye namumkin hai.

### Optimal

Max flow min cut ke barabar hai. Har counter ko giver side ya taker side par rakho. Taker side wala apna spare cash deta hai, giver side wala apni zaroorat, aur road apni limit deti hai agar uske sire alag sides par hon. Ring par chalte hue sirf current column ki do sides matter karti hain, to column i ek 4×4 matrix hai: apni cost plus agle column tak ki ring roads. Min-plus product associative hai, to segment tree ek column O(log n) me badalta hai. Ring band karne ke liye ek hi state se shuru aur khatam karo: sabse chhoti diagonal entry lo.

## Code likho

Input padho, `bestDeliveries` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cash-moves-on-twin-ring-roads-run]]

Time complexity O((n + q log n) · 64) hai aur extra space O(n · 16) hai.

Aam galti: saari 16 entries me sabse chhoti lena, jisse ring khul jati hai.

**Patle network me updates ho to flow ki jagah cut, phir matrices.**
