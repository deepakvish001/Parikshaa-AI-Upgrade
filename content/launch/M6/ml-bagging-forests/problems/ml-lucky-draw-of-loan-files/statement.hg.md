Ek loan desk ke paas `n` purani files hain, number 0 se shuru. Use `T` trees train karne hain, aur har tree apne alag dher se seekhega. Ek dher ke liye clerk `m` baar file number nikaalta hai, aur har baar number **wapas** daal deta hai. Isliye ek file dher mein do ya zyada baar ho sakti hai, aur kuch files usme hoti hi nahi.

Draws diye hue hain. **`draw_report(draws, n)` likho**, jahan `draws` ek integer array hai jiska shape `(T, m)` hai. Chaar cheezein return karo:

- `counts`, `(T, n)` shape ka integer array: har tree ne har file kitni baar nikaali.
- `share`, har tree ke liye ek value: uske dher mein **alag alag** files ki ginti, `n` se divide karke.
- `missed`, har file ke liye ek integer: kitne trees ne use kabhi nahi nikaala.
- `chance`, ek number: `m` draws ke dher mein ek di hui file ke hone ka chance, jab har draw barabari ka ho.

$$\text{chance} = 1 - \left(1 - \frac{1}{n}\right)^{m}$$

Yahan $n$ files ki ginti hai aur $m$ ek tree ke draws ki ginti; dono alag ho sakte hain. `draws` ko mat badalna, aur koshish karo ki draws par Python loop na chale.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
