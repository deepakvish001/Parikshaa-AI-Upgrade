## Samasya

**Dono list ka sabse lamba lagaataar hissa, aur pehli list me uski shuruaat batao.**

```text
Input   Output
abcab   3 1
cabc
```

List abcab aur cabc hain. Length 3 wale abc aur cab dono doosri list me hain. abc position 1 se aur cab position 3 se shuru hota hai, to 3 1 print hota hai.

## Samasya samjho

- Hissa dono list me lagaataar hona chahiye.
- Sirf pehli list ki position print hoti hai, 1 se gin kar.
- Kuch common na ho to `0 0`.

> **Note:** "Lagaataar" hi wo farak hai jo gaps ke saath letters rakhne se alag karta hai.

## Hal tak pahuncho

### Example 1: beech me toota hua match

`poha` aur `upoma` lo. p aur o lagaataar match hote hain, length 2. Phir h ko m milta hai aur fail, to length wapas 0. Baad me a, a se match hota hai, length 1. Jawab length 2, position 1 se.

**Kyun ye example?** Aakhri letter a bhi match hota hai, par use po se nahi jod sakte, kyunki beech me mismatch hai.

### Brute force

Shuruaati jagahon ka har joda lo aur jab tak letters match hon aage chalo. Sab letters same hon to ye karib ek billion steps hai.

### Optimal

`run[i][j]` ko `a` ke letter `i` aur `b` ke letter `j` par khatam hone wale match ki length maano. Letters barabar hon to `run[i-1][j-1] + 1`, nahi to 0. Ab tak ki sabse badi value aur uski shuruaat `i - run + 1` rakho. Rows `i` ke kram me chalti hain, isliye sirf strictly badi value par badalne se sabse chhoti shuruaat bachti hai. Ek row ki memory kaafi hai.

## Code likho

Input padho, `sameRun` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mess-menu-same-run-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: mismatch par bade padosi ki value copy karna. Isse lagaataar na hone wali dishes gin jaati hain.

**Lagaataar hisse me mismatch ginti ko zero kar deta hai.**
