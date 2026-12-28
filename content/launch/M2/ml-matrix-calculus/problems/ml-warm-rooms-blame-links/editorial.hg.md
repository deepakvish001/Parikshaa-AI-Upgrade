## Samasya

**Pata karo ki temperatures ka weighted sum har leak aur har heater ke saath kaise badalta hai.**

```text
Input   Output
1       15.000000000
1 1     -7.500000000
2       2.500000000
6
5
```

`J = 5 * 6 / 2 = 15`. Garmi ka ek aur unit 5 / 2 jodta hai. Leak ka ek aur unit J ko -30 / 4 = -7.5 se badalta hai.

## Samasya samjho

- `B` ki row $k$ aur `C` ki row $k$ ek hi din ki hain.
- Saare din ek hi table baantte hain, isliye uske slopes dinon par judte hain.
- `GB` dinon ko alag rakhta hai.

> **Note:** Number $z_i$ ka ek matlab hai: heater $i$ ki garmi ke ek aur unit ki keemat.

## Hal tak pahuncho

### Example 1: ek line mein do kamre

A = [[2, 0], [1, 1]], b = (2, 3), c = (0, 1) lo. Tab x = (1, 2). Transpose wala system z = (-0.5, 1) deta hai. Cell (2, 1) ka slope -(1 * 1) = -1 hai, aur cell (1, 1) ka 0.5 * 1 = 0.5.

**Kyun ye example?** Sirf kamra 2 gina jaata hai, phir bhi kamre 1 ke cell ka slope hai, kyunki kamre 1 ki garmi kamre 2 tak pahunchti hai.

### Brute force

Ek cell badlo, building dobara solve karo aur harkat ko tolo. 180 kamron mein ye har din ke liye 32000 se zyada solves hain.

### Optimal

Table ka badlaav $D$ temperatures ko $-A^{-1} D x$ se hilata hai, isliye J $-c^\top A^{-1} D x$ se hilta hai. Ise baayein se padho: $z = A^{-\top} c$ har $D$ ke liye wahi hai. Transpose ki hui table ke saath ek solve use de deta hai, aur J $-z^\top D x$ se hilta hai. Cell $(i, j)$ ko $-z_i x_j$ milta hai. In products ko ek matrix product se dinon par jodo.

## Code likho

Input padho, `score_and_slopes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^3 + m n^2) hai aur extra space O(n^2 + m n) hai.

Aam galti: Wapas aate hue transpose ki jagah A se hi solve karna. Har symmetric table par ye sahi dikhta hai.

**Jawab ke liye ek solve aage, zimmedaari ke liye ek solve peeche.**
