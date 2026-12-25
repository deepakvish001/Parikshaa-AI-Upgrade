## Samasya

**Har check ke liye wo sabse chhota shade batao jiski ginti dono hisson me alag hai, ya batao ki wo twins hain.**

```text
Input         Output
6 3           0 0
5 2 7 2 5 7   5 1
1 3 4 6       2 1
1 2 3 4
1 6 1 3
```

Pehle check me shades 2, 5 aur 7 dono taraf ek ek baar hain. Doosre me shade 5 sirf left me hai. Teesre me shade 2 do baar aur ek baar hai.

## Samasya samjho

- Hisson ko ginti se compare karte hain, order se nahi.
- Difference pehli ginti minus doosri hai, to negative bhi ho sakta hai.
- `0 0` matlab har shade ki ginti barabar hai.

> **Note:** Do hisson ki length alag ho sakti hai, aur tab wo kabhi twins nahi hote.

## Hal tak pahuncho

### Example 1: size same, shades alag

Shelf 3, 8, 5, 6 lo. 1..2 ko 3..4 se compare karo: {3, 8} aur {5, 6}. Dono me do sarees hain aur dono ka sum 11 hai. Sabse chhota alag shade 3 hai, ek baar banaam zero, to jawab `3 1`.

**Kyun ye example?** Na sarees ki ginti in dono ko alag karti hai, na codes ka sum, to kuch mazboot chahiye.

### Brute force

Har check ke liye dono hisse gino. Limits par ye 10^9 steps hai.

### Optimal

Har shade ko ek bada random weight do. Same multisets ke weights ka sum same hota hai, aur alag ka lagbhag kabhi nahi. Shelf ke har prefix ke liye sorted shades par tree rakho; naya version purane se sirf ek path me alag hota hai. Kisi hisse ka tree version `r` minus version `l - 1` hai. Root sums barabar hon to twins hain. Warna utro: left halves alag hon to jawab wahan hai, nahi to right me. Leaf par counts ghatao.

## Code likho

Input padho, `firstMismatch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-sari-shelves-first-unequal-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: Sarees ki ginti se half chunna. Barabar size wale halves me alag shades ho sakte hain.

**Random weights "same contents" ko ek number bana dete hain, aur prefix versions wo number kisi bhi hisse ke liye dete hain.**
