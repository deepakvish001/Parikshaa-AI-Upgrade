Mele ke ek stall par `n` cheezein bikti hain. Purane board par thode hi price aate hain, isliye maalkin round karegi. Uska ek niyam hai: **koi bhi label ke price se zyada nahi dega**. Yaani har cheez board ke kisi aise price par bikti hai jo uske label price se upar nahi hai.

Jis cheez ka label price $p$ hai, jo board price $b$ par bikti hai aur $w$ baar kharidi jaati hai, uska loss $w \cdot (p - b)^2$ hai. Board ka loss saari cheezon ka jod hai. Board ke prices koi bhi numbers ho sakte hain, aur har cheez ke liye ek chalne wala board price hona chahiye.

**`board_losses(prices, sold, k)` likho.** `prices` aur `sold` `n` lambai ke 1-D whole number arrays hain, kisi khaas kram mein nahi. `k` whole numbers return karo: board par **zyada se zyada 1** price ho to sabse kam loss, zyada se zyada 2 ho to, aur aise hi zyada se zyada `k` tak. `k`, `n` se bada ho sakta hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur loss print karta hai.
