## Samasya

**n by m board ko 1 se n * m se aise bharo ki rows, columns aur 2 by 2 blocks ke apne apne totals same hon, aur diye cell me x ho.**

```text
Input       Output
2 4 1 1 6   6 4 7 1
            3 5 2 8
```

Beech ki value 4.5 hai. Har column me dono numbers usse barabar door hain, isliye har column ka total 9 hai. Row aur block totals 18 hain.

## Samasya samjho

- Rows sirf rows se, columns columns se aur blocks blocks se compare hote hain.
- Saath wale blocks overlap karte hain: board me `(n - 1) * (m - 1)` blocks hain.
- Ek cell mehmaan tay karta hai.

> **Note:** Same parity ki do rows swap karne se saare niyam bache rehte hain. Alag parity ki rows swap karne se nahi.

## Hal tak pahuncho

### Example 1: 2 rows aur 4 columns ka board

Chaar columns ke liye doori numbers 0, 1, 3, 2 lo. Row 0 beech se upar, neeche, upar, neeche jaati hai: 5, 3, 8, 2. Row 1 doosri taraf leti hai: 4, 6, 1, 7. Dono rows ka total 18 hai, aur blocks ka bhi.

**Kyun ye example?** Isse dikhta hai ki order 0, 1, 3, 2 kyon hai: `0 - 1 + 3 - 2 = 0`, to row balanced rehti hai.

### Brute force

Har cell me har bacha hua number rakho aur galat total par wapas jao. Karib 30 cells ke board hi bahut slow hain.

### Optimal

Average ghatao aur cells ko chess-board signs do. Ab barabar blocks ka matlab hai ki board `a[i] + b[j]` hai. Rows `2k` aur `2k + 1` ko same `a = k * m` do, to columns balance hote hain. Har chaar columns ko 0, 1, 3, 2 do, to rows balance hoti hain. Har doori ek baar beech ke upar aur ek baar neeche aati hai. Agar `m` 4 se divide nahi hota, to board ghuma do. `x` ko uske cell me laane ke liye, parity galat ho to pehle saare padosi jodiyon me swap karo, phir same parity ki do lines swap karo.

## Code likho

Input padho, `magicBoard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:magician-board-equal-two-by-tw-run]]

Time complexity O(n * m) hai aur extra space O(n * m) hai.

Aam galti: parity dekhe bina `x` ki row ko chahi hui row se swap karna. Tab block totals toot jaate hain.

**Saare chhote blocks par laga niyam aksar kehta hai ki board row part plus column part hai.**
