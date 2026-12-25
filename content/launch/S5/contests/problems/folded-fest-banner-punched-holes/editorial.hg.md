## Samasya

**Har `j` ke liye batao ki mode aur punch kiye banner ko kholne par `j`-wa chhed kis square me hai.**

```text
Input     Output
5 2 2 5   1
4 1       7
1         10
3         14
4         20
6
8
```

5 ki gaddi ke square 1 aur 4 punch hain, aur do folds se tukde seedha, mirrored, seedha, mirrored bante hain.

## Samasya samjho

- Ek fold kholne par jo tha uski mirror image judti hai.
- `w` squares ke har tukde me theek `m` chhed hain.
- Numbers lagbhag 10^15 tak jaate hain, to 64 bits lo.

> **Note:** Fold me kaunsa aadha upar tha, isse fark nahi padta: chhed dono haal me mirror image hote hain.

## Hal tak pahuncho

### Example 1: ek punch, do folds

4 squares ki gaddi, punch 1 par, do baar modi, to 16 squares. Tukde seedha, mirrored, seedha, mirrored hain. Chhed 1, 8, 9 aur 16 par hain.

**Kyun ye example?** Chhed barabar doori par nahi hain, isliye seedha `w` ka step galat squares deta hai.

### Brute force

Ek ek fold kholo aur saare chhed rakho. 30 folds aur 30000 punches par ye lagbhag 3 * 10^13 chhed hain.

### Optimal

Ek level chhota banner solve hua maan lo: ek aur fold kholne par wo mirror hota hai. To tukde alternate karte hain. Punches sort karo. Chhed `j` ke liye tukda `(j - 1) / m` aur jagah `(j - 1) % m` hai. Even tukda `piece * w + p[at]` deta hai, odd wala `piece * w + w + 1 - p[m - 1 - at]`.

## Code likho

Input padho, `holePositions` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:folded-fest-banner-punched-hol-run]]

Time complexity O(m log m + q) hai aur extra space O(m) hai.

Aam galti: odd tukde mirror karna par unke chhed purane order me rakhna.

**Modna yaani mirror: har doosra tukda ulta hota hai.**
