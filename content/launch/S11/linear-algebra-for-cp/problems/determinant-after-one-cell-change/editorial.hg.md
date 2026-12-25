## Samasya

**Har ek cell badlaav ke liye badle hue panel ka determinant nikaalo.**

```text
Input   Output
2 2     6 5
2 1
1 3
1 2 0
1 2 1
```

Determinant `2·3 - 1·1 = 5` hai. Upar right wale 1 par 0 likhne se `6 - 0 = 6`. Wahan 1 likhne se kuch nahi badalta.

## Samasya samjho

- Har badlaav sirf original panel par lagta hai.
- Saara hisaab ek prime modulo me hai.
- Panel ka determinant khud 0 ho sakta hai.

> **Note:** Ek badlaav zero lock number ko non-zero bana sakta hai.

## Hal tak pahuncho

### Example 1: zero determinant wala panel

Rows `1 2` aur `2 4` lo, determinant 0. Neeche right cell ka cofactor 1 hai, to wahan 7 likhne se `0 + (7 - 4) · 1 = 3`, jo `1·7 - 2·2` hai.

**Kyun ye example?** Yahan inverse hota hi nahi, phir bhi jawab zero nahi.

### Brute force

Har badlaav lagakar dobara eliminate karo. 20000 badlaavon me har ek ke karib `10^6` steps.

### Optimal

Row `i` par expand karne se dikhta hai ki determinant ek cell me linear hai, slope cofactor `C[i][j]` hai, jo us cell par depend nahi karta. To saare cofactors ek baar nikaalo. Non-zero determinant par Gauss-Jordan inverse deta hai, aur `C[i][j] = det · inv[j][i]`. Rank `n - 1` par cofactor matrix ki rank ek hai: wo `y[i] · x[j]` ka multiple hai, jahan `a x = 0` aur `y a = 0`. Multiple paane ke liye non-zero `x[j]` aur `y[i]` wala ek cofactor seedha nikaalo. Rank `n - 2` ya kam par har minor 0 hai.

## Code likho

Input padho, `changedDeterminants` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:determinant-after-one-cell-cha-run]]

Time complexity O(n^3 + q) hai aur extra space O(n^2) hai.

Aam galti: singular panel ke har badlaav ka jawab 0 dena, ya inverse ke indices ulte lena.

**Ek cell determinant ko seedhi line par chalata hai jiska slope uska cofactor hai.**
