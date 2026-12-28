Ek help desk ke paas badi matrix `W` wali trained layer hai. Use desk ke apne sawaal sikhane hain, par `W` ko koi nahi chhoota. Uske bagal mein do patli matrices `A` aur `B` lagti hain, aur sirf yahi train hoti hain.

- `W` ki shape `(out, in)` hai, `A` ki `(r, in)` aur `B` ki `(out, r)`.
- Ek input column $x$ ke liye layer deti hai

$$y = W x + \frac{\alpha}{r} B A x$$

jahan $\alpha$ ek whole number hai, `alpha`, jo sudhaar ki taakat tay karta hai.

Training khatam hone par sudhaar ko purani shape ki ek hi matrix mein mila sakte hain, aur `A` aur `B` ko hata dete hain:

$$M = W + \frac{\alpha}{r} B A$$

**`small_fix(W, A, B, alpha, X)` likho.** `X` ki shape `(n, in)` hai: har **row** ek input $x$ hai. Isi kram mein chaar cheezein return karo:

1. `Y`, shape `(n, out)`: row `i`, `X` ki row `i` ka output $y$ hai;
2. `M`, shape `(out, in)`;
3. kitne numbers train hote hain: `A` aur `B` ke saare numbers milakar;
4. product `B A` ki rank: uski kitni rows independent hain, aur product poora zero ho to 0.

Yahan `A` aur `B` mein whole numbers hain, isliye rank mein koi shak nahi rehta. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
