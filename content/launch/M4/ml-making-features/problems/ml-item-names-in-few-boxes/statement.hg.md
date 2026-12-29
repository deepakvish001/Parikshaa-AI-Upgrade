Basket ke item names ko fixed number of columns mein badlo, har naam ko hash karke `k` mein se ek box mein daalo.

Naam ko akshar-akshar padho, `a` = 1, `b` = 2, …, `z` = 26. $h = 0$ se shuru karo aur har akshar $c$ par

$$h \leftarrow (37 \cdot h + c) \bmod 10007$$

`dal` ke akshar 4, 1, 12 hain aur $h$ 4, 149, 5525 hota hai. Naam ka box $h \bmod k$ hai. Uska sign $+1$ hai agar $\lfloor h / k \rfloor$ even ho, aur $-1$ agar odd.

`n` baskets hain. Ek **sale line** kehti hai: is basket mein is item ki `qty` hai. Table mein har basket ki ek row aur `k + 1` columns hain:

- columns $0$ se $k - 1$: basket ki har line ke liye sign guna `qty` uske naam ke box mein **judta** hai;
- aakhri column: basket ki lines par naam kitna aam hai uska jod: purane naamon ki list `seen` mein wo kitni baar hai, bhaag `seen` ki lambai. `seen` mein na ho to 0, aur yahan `qty` ka koi role nahi.

Ek basket mein ek hi item ki kai lines ho sakti hain, ya ek bhi nahi (zeros ki row).

**`fill_boxes(seen, names, basket, qty, n, k)` likho.** `names` shape `(N, 10)` ka integer array hai: har line ke naam ke akshar numbers mein, naam khatam hone ke baad `0`. `seen` usi roop mein shape `(T, 10)` ka hai. `basket` aur `qty` `N` lambai ke integer arrays hain. `(n, k + 1)` shape ka **array return karo**. Naam ke baad wale `0` akshar nahi hain. Inputs mat badalna.
