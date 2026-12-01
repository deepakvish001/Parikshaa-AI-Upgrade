School fest ke liye Sunrise Public School ka art club farsh par dark tiles (`D`) aur light tiles (`L`) se ek square pattern banata hai. Club captain Meera ise levels me banati hai:

- **level 0** ka pattern ek dark tile hai;
- **level `k`** ka pattern `2^k` rows aur `2^k` columns ka square hai, jo level `k − 1` ke chaar patterns se bana hai: top-left, top-right aur bottom-left quarters seedhi copies hain, aur **bottom-right quarter aisi copy hai jisme har colour badal diya gaya hai** (`D` ban jaata hai `L` aur `L` ban jaata hai `D`).

To pehle levels aise dikhte hain:

```text
level 1     level 2
D D         D D D D
D L         D L D L
            D D L L
            D L L D
```

Rows upar se gini jaati hain aur columns baayen se, dono **1 se**.

Volunteers `t` sawaal poochhte hain. Har sawaal me ek level `k`, ek row `r` aur ek column `c` hai. **Har sawaal ke liye level-`k` pattern ki row `r` aur column `c` wali tile ka colour print karo: `D` ya `L`.**

Level 60 ke pattern me `10^36` se zyada tiles hain, to use banaya nahi ja sakta. Ek recursive function `tileColour(k, r, c)` likho (Python aur C me: `tile_colour`) jo pata kare ki tile kis quarter me hai aur chhote pattern se poochhe.

`r` aur `c` `2^60` tak bade ho sakte hain, to unke liye 64-bit numbers lo (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`).
