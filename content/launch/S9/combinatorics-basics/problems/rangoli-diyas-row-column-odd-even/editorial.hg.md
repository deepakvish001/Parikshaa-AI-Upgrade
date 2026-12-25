## Samasya

**Har holder ke baad diya jalane ke wo tareeke gino jinme har row aur column ki odd ya even ichha poori ho.**

```text
Input   Output
2 2 4   1 1 1 2
1 0
1 0
1 1
1 2
2 2
2 1
```

Pehle teen holders dono rows aur dono columns se hokar ek path banate hain, to har diya majboori hai. Chautha square band karta hai, aur ek diya free ho jaata hai.

## Samasya samjho

- Holder ek haan ya naa ki choice hai jo ek row aur ek column badalti hai.
- Khaali lines ki bhi ichha hoti hai, aur `0` jalte diye even hain.
- Count abhi `0` ho kar baad me positive ho sakta hai.

> **Note:** `h + w` dots socho, har row aur column ka ek, aur har holder unke beech ek edge.

## Hal tak pahuncho

### Example 1: square aur uski latakti poonch

Rows `R1, R2` aur columns `C1, C2` lo, jahan sirf `C2` aur `R2` ko odd chahiye. Holders `(1,1)`, `(1,2)`, `(2,1)` path `C2 - R1 - C1 - R2` banate hain. Uske dono sire odd lines hain, to teeno jalana chalta hai, aur yahi ek tareeka hai. `(2,2)` jodne se loop band hota hai: wo diya marzi se chuno, baaki teen tay ho jaate hain, `2` tareeke.

**Kyun ye example?** Isme pehle majboori wala path dikhta hai, phir ek free choice.

### Brute force

Har holder ke baad saare `2^k` tareeke aazmao. `k = 40` hi namumkin hai.

### Optimal

Har diya do dots palatta hai, isliye ek jude tukde me odd lines ki ginti hamesha even hoti hai. Jis tukde ki ichhaon ka jod odd ho, wo jawab `0` bana deta hai. Warna har tukde ka spanning tree lo. Baaki edges marzi se chuno; phir leaves hatate jao, aur har leaf apni tree edge tay karta hai. To count `2` ki power hai, loop band karne wale holders jitni. Union-find tukde, unki parity aur odd tukdon ki ginti rakhta hai.

## Code likho

Input padho, `waysAfterEach` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rangoli-diyas-row-column-odd-e-run]]

Time complexity O((h + w + k) · α) hai aur extra space O(h + w) hai.

Aam galti: un rows ko bhool jaana jinme abhi koi holder nahi par odd chahiye.

**Graph par parity choice: tree edges tay hain, baaki free hain.**
