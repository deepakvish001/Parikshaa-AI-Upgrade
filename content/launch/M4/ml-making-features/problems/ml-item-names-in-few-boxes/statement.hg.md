Bhopal mein Farida ki dukaan par har hafte naye item ke naam aate hain, par uske model ko tay ginti ke columns chahiye. Isliye har naam ko ek number milta hai, aur wo number `k` dabbon mein se ek chunta hai.

Naam ko ek ek letter karke padho, `a` = 1, `b` = 2, …, `z` = 26. $h = 0$ se shuru karo aur har letter $c$ ke liye karo

$$h \leftarrow (37 \cdot h + c) \bmod 10007$$

`dal` ke letters 4, 1, 12 hain aur $h$ 4, 149, 5525 banta hai. Naam ka dabba $h \bmod k$ hai. Uska sign $+1$ hai agar $\lfloor h / k \rfloor$ even ho aur $-1$ agar odd ho.

Kul `n` baskets hain. Ek **sale line** kehti hai: is basket mein is item ki `qty` hai. Table mein har basket ki ek row aur `k + 1` columns hain:

- columns $0$ se $k - 1$: basket ki har line ke liye, sign guna `qty` us naam ke dabbe mein **joda** jaata hai;
- aakhri column: basket ki lines par is baat ka sum ki naam kitna aam hai. Yaani purane naamon ki list `seen` mein wo kitni baar hai, `seen` ki lambai se divide karke. Jo naam `seen` mein nahi hai wo 0 ginta hai, aur `qty` ka yahan koi kaam nahi.

Ek basket mein ek hi item ki kai lines ho sakti hain, ya ek bhi line nahi (zeros ki row).

**`fill_boxes(seen, names, basket, qty, n, k)` likho.** `names` shape `(N, 10)` ka integer array hai: har line ke naam ke letters numbers mein, naam khatam hone ke baad `0`. `seen` bhi isi form mein hai, shape `(T, 10)`. `basket` aur `qty` lambai `N` ke integer arrays hain. Shape `(n, k + 1)` ka array return karo. Naam ke baad wale `0` letters nahi hain. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai, naamon ko numbers mein badalta hai aur result print karta hai.
