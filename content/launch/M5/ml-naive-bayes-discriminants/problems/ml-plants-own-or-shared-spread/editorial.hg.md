## Samasya

**Har naye paudhe ko naam do, jab har species ka spread matrix thoda apna aur thoda saajha ho.**

```text
Input       Output
2           0 -1.262864
5 1 2 2 0   1 -2.397120
4           1 -1.724700
6
1
5
9
0 0 1 1 1
5
9
5 1 2 1 1
4
6
1
5
9
0 0 1 1 1
5
```

Centres same hain, isliye sirf spreads alag hain. 5 par patli species ka score -1.26 hai, doosri ka -1.90. 9 par wo chaar unit door hai aur uska spread 2 hai, isliye chaudi species jeetti hai.

## Samasya samjho

- Apna matrix `n_k - 1` se divide hota hai, saajha `n - K` se.
- `blend` saajhe matrix ka weight hai.
- Print hone wale score mein log determinant aur hisse ka log hai, par `2 pi` wala term nahi.

> **Note:** Blend 1 par saare determinants barabar hote hain aur squared terms kat jaate hain, isliye borders seedhi ho jaati hain. Blend 0 par wo curves hain.

## Hal tak pahuncho

### Example 1: do species, ek naap

Species 0 ke paudhe 0 aur 2 hain: mean 1, spread 2. Species 1 ke 3 aur 9: mean 6, spread 18. Saajha spread (2 + 18) / 2 = 10 hai. Blend 0.5 par wo 6 aur 14 ban jaate hain: ek doosre ke paas, par abhi bhi alag.

**Kyun ye example?** `n - K` se ek division aur ek mix, formula ke saare hisse dikha dete hain.

### Brute force

Har naye paudhe aur har species ke liye elimination chalao. 10,000 paudhe, 6 species aur 40 ke paas `d` par ye Python mein bahut zyada kaam hai.

### Optimal

Har `C_k` ek baar nikalo. Use saajhe matrix se milao aur `slogdet` lo, jo numbers multiply karne ki jagah logs jodta hai. Saare differences ek call mein solve karo, differences se entry by entry multiply karo aur har row mein jodo. `m` by `m` matrix kabhi nahi banta.

## Code likho

Input padho, `name_plants` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d^2 + K · d^3 + m · K · d^2) hai aur extra space O(K · d^2 + m · (K + d)) hai.

Aam galti: `np.log(np.linalg.det(S))` likhna. 40 naap 0.00001 ke aas paas hon to determinant lagbhag 1e-400 hota hai, jise float 0 rakh leta hai.

**Matrices ko blend karo, scores ko nahi, aur logs mein hi raho.**
