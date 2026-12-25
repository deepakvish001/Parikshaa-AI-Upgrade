## Samasya

**Wo `+1`/`-1` sequences gino jo tank ke andar rahein aur khaali aur bhara dono nishaan tak pahunchein.**

```text
Input     Output
4 2 1 1   2
```

Level 1 se 4 moves me 1 par khatam karna hai, to har do moves 0 ya 2 jaakar wapas aate hain. Dono aane chahiye, to do kram se 2 milta hai.

## Samasya samjho

- Sequence `n` steps `+1` ya `-1` ka path hai, `s` se `e` tak.
- Wo kabhi `0..H` se bahar nahi jaata.
- Usse `0` aur `H` dono par jaana hai.

> **Note:** Jo sequences 0 aur H dono miss karte hain wo do baar ghat jaate hain, isliye unhe ek baar wapas jodo.

## Hal tak pahuncho

### Example 1: 0 se 3 nishaan wala tank

`H = 3`, shuru 1, khatam 2, teen moves lo. Band 0..3 me paths hain up-down-up, up-up-down aur down-up-up. Sirf down-up-up 0 chhuta hai, aur uska sabse upar ka level 2 hai. To koi bhi 3 aur 0 dono nahi chhuta, jawab 0 hai.

**Kyun ye example?** Isse dikhta hai ki ek deewar chhoona aam hai, dono bahut kam.

### Brute force

Har level aur "kya chhua ja chuka" flags ke liye sequences ki ginti move dar move rakho. Ye O(n · H) hai, 10^12 tak.

### Optimal

`f(lo, hi)` un paths ki ginti hai jo `lo..hi` me rehte hain. Jawab hai `f(0,H) - f(1,H) - f(0,H-1) + f(1,H-1)`. Ek band ke liye mirrors `lo-1` aur `hi+1` par rakho. Kharab path ko pehle mile mirror par baar baar reflect karne se binomials ka jod banta hai: `e + k·P` par khatam hone wale paths minus mirror image `-e + k·P` par khatam hone wale, jahan `P = 2(hi - lo + 2)`. Har jod me lagbhag `2n/P` terms hain, to kul lagbhag `n`.

## Code likho

Input padho, `countDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dye-tank-level-touches-empty-a-run]]

Time complexity O(n + n/H) hai aur extra space O(n) hai.

Aam galti: har deewar par sirf ek baar reflect karna. Path dono deewaron ke beech kai baar takra sakta hai.

**Do deewarein matlab baar baar reflection, aur "dono chhuo" matlab chhote bands par inclusion-exclusion.**
