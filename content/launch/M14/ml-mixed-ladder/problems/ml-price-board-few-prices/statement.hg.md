Zyada se zyada `k` board prices chuno taaki har label price ko unme se kisi tak **neeche** round karne ka nuksaan sabse kam ho.

**`board_losses(prices, sold, k)` likho.** `prices` aur `sold` length `n` ke 1-D whole-number arrays hain, kisi khaas order mein nahi. Label price $p$ wali har cheez board price $b \le p$ par bikni chahiye. $w$ baar khareedi gayi ho to uska loss $w \cdot (p - b)^2$; board ka loss saari cheezon ka jod. Board prices koi bhi numbers ho sakte hain.

**`k` whole numbers return karo:** board par **zyada se zyada 1** price ke saath sabse chhota loss, zyada se zyada 2, aur aise zyada se zyada `k` tak. `k`, `n` se bada ho sakta hai. Inputs ko mat badalna.
