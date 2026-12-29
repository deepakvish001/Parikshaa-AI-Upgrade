Diffusion model se photo ke torn (phate) pixels bharo, aur beech beech mein upar jump karke dobara sample karo (RePaint jaisa).

**`fill_corner(photo, known, beta, J, R, guess, noise)` likho.** `photo` `(D,)` (torn pixels ignore karo), `known` boolean `(D,)`, `beta` `(T,)` din 1 pehle, `noise` `(M, B, D)`: ek block shuruaat ka aur har move ka ek. `guess(x, t)` `(B, D)` array aur din leta hai, `(B, D)` noise guess deta hai. `B` tries ek saath chalti hain.

**Din.** $x_t = \sqrt{1 - \beta_t}\, x_{t-1} + \sqrt{\beta_t}\, z$. $\alpha_t = 1 - \beta_t$, $\bar\alpha_t = \alpha_1 \cdots \alpha_t$, $\bar\alpha_0 = 1$ ho to saaf photo $c$ din $t$ par $\sqrt{\bar\alpha_t}\, c + \sqrt{1 - \bar\alpha_t}\, z$ jaisi dikhti hai.

**Moves.** $x$ din `T` par `noise[0]` se shuru. Har move `noise` ka agla block $z$ ki tarah leta hai.

- **Down**, $t$ se $t - 1$, $e$ = `guess(x, t)` ke saath. **Torn** pixels ye bante hain:

$$\frac{1}{\sqrt{\alpha_t}}\left(x - \frac{\beta_t}{\sqrt{1 - \bar\alpha_t}}\, e\right) + \sqrt{\beta_t \cdot \frac{1 - \bar\alpha_{t-1}}{1 - \bar\alpha_t}}\, z$$

  **Known** pixels purani photo ban jaate hain jaisi wo isi $z$ ke saath din $t - 1$ par dikhti hai.
- **Up**, $m$ se $m + J$ **ek** move mein. Saare pixels $p \cdot x + q \cdot z$ bante hain, $p, q > 0$, usi law se jo `J` ek-ek din ke noise ka hai. $p$ aur $q$ khud nikaalo.

**Timetable.** Down move se din $m$ par pahunchne ke baad upar jao agar $m$, `J` ka positive multiple ho, $m + J \le T$ ho, aur din $m$ se ab tak `R - 1` se kam up moves shuru hue hon. Warna neeche. Din 0 par khatam.

**Din 0 ki tries `(B, D)`, aur `guess` kitni baar poocha, return karo.** Inputs ko mat badalna.
