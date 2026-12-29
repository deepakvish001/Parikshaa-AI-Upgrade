Frozen layer par LoRA fix lagao: badi matrix `W` waisi hi rehti hai, aur do patli trainable matrices `A` aur `B` uske bagal me hain.

- `W` ki shape `(out, in)`, `A` ki `(r, in)` aur `B` ki `(out, r)` hai.
- Ek input column $x$ ke liye layer deti hai

$$y = W x + \frac{\alpha}{r} B A x$$

jahan $\alpha$ whole number `alpha` hai, jo fix ki taaqat tay karta hai.

Training ke baad fix ko purani shape ki ek matrix me mila sakte hain, aur `A`, `B` phenk dete hain:

$$M = W + \frac{\alpha}{r} B A$$

**`small_fix(W, A, B, alpha, X)` likho.** `X` ki shape `(n, in)` hai: har **row** ek input $x$. Is order me chaar cheezein return karo:

1. `Y`, shape `(n, out)`: row `i`, `X` ki row `i` ka output $y$ hai;
2. `M`, shape `(out, in)`;
3. kitne numbers train hote hain: `A` aur `B` ke saare numbers milakar;
4. product `B A` ki rank: uski kitni rows independent hain, product poora zeros ho to 0.

`A` aur `B` me yahan whole numbers hain, isliye rank me koi shak nahi. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
