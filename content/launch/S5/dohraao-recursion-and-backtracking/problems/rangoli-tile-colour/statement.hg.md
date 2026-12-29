Level-dar-level bane square pattern me ek tile ka colour batao.

- **Level 0** ek dark tile (`D`) hai.
- **Level `k`** `2^k × 2^k` square hai jo chaar level `k − 1` patterns se banta hai: top-left, top-right aur bottom-left copy hain, aur **bottom-right colour ulte wali copy** (`D` ↔ `L`).

```text
level 1     level 2
D D         D D D D
D L         D L D L
            D D L L
            D L L D
```

Rows upar se aur columns left se, dono **1 se**.

`t` sawaal hain, har ek `k`, `r`, `c`. **Level `k` ki row `r`, column `c` ki tile ke liye `D` ya `L` print karo.**

Level 60 me `10^36` se zyada tiles hain, to banaya nahi ja sakta. Recursive `tileColour(k, r, c)` likho (Python aur C me: `tile_colour`) jo quarter dhoondhe aur chhote pattern se poochhe.

`r` aur `c` `2^60` tak ho sakte hain: 64-bit numbers use karo (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`).
