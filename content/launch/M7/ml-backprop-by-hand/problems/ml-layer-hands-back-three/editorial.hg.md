## Samasya

**Dense layer ke scores ke gradient se uske weights, bias aur input ka gradient nikaalo.**

```text
Input    Output
1        -2.000000 5.000000
2 3 2    3.000000 3.000000
1 2 0    -2.000000 2.000000
3 -1 2   0.000000 3.000000
1 0      1.000000 4.000000 -2.000000
2 1      -1.000000 -1.000000 -1.000000
0 -1
1 2
-1 1
```

Weight (1, 1) do rows mein 1 aur 3 le jaata hai, aur uske score ke gradients 1 aur -1 hain. Hisse 1 aur -3 hain, milkar -2.

## Samasya samjho

- Har gradient ka shape usi cheez jaisa hota hai jiska wo hai.
- Bias aise weight jaisa hai jiska input hamesha 1 hai, isliye wo bas column jodta hai.
- `dX` wahi hai jo pichhli layer ko apne incoming gradient ki tarah milega.

> **Note:** Baad mein jo bhi hua wo sab $G$ mein hai. Agar loss rows ka mean hai, to $G$ ka har number pehle hi $n$ se divide ho chuka hai.

## Hal tak pahuncho

### Example 1: do rows, ek input, do units

`X` 2 aur 3 hai, `W` (1, 4) hai, aur `G` ki rows (1, 0) aur (-1, 2) hain. `dW` = (2 - 3, 0 + 6) = (-1, 6). `db` = (0, 2). `dX` row 1 ke liye 1 + 0 = 1 aur row 2 ke liye -1 + 8 = 7 hai.

**Kyun ye example?** Isme teen alag shapes hain, isliye har galat palat turant dikh jaati hai.

### Brute force

Rows, inputs aur units par teen loops har taar ka hissa jodte hain. 400 rows, 60 inputs aur 70 units par ye dheeme Python mein 1.7 million steps hain.

### Optimal

Ek weight pakdo aur uska sum likho: $\sum_r X_{ri} G_{rj}$. Ye $X^\top$ ki row $i$ guna $G$ ka column $j$ hai, isliye $dW = X^\top G$. Input ka sum $\sum_j G_{rj} W_{ij}$ yaani $G W^\top$ hai. Bias ka sum $G$ ki rows ke upar chalta hai.

## Code likho

Input padho, `hand_back` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d_in · d_out) hai aur extra space O(n · d_in + d_in · d_out) hai.

Aam galti: Galat product ko `reshape` se fit karna. Shape sahi dikhta hai, par numbers doosre cells mein baithe hote hain.

**Jo cheez kai baar kaam aati hai, wo har jagah se lautne wala hissa jodti hai.**
