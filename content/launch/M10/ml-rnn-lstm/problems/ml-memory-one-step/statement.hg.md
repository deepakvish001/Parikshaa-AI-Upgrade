Naye shabd aur purane state se ek simple RNN ka naya **state** banao. State numbers ki ek chhoti list hai: ab tak jo suna uski network wali memory.

Ek step naya shabd $x$ aur purana state $h$ leta hai:

$$h' = \tanh(x W + h U + b)$$

- $x$ shabd ke `d` numbers ki row hai;
- $h$ purane state ke `k` numbers ki row hai;
- $W$ shabd ko `k` numbers me badalta hai, aur $U$ purane state ko `k` numbers me;
- $b$ `k` numbers ki row hai, bias.

$\tanh$ har number par alag chalta hai aur use -1 aur 1 ke beech rakhta hai.

**`remember_step(x, h, W, U, b)` likho.** Ye `n` announcements ke liye ek saath ye step karta hai. Shapes: `x` `(n, d)` hai, `h` `(n, k)`, `W` `(d, k)`, `U` `(k, k)` aur `b` `(k,)`. `x` ki row `i` `h` ki row `i` ki hai, aur saari rows wahi `W`, `U` aur `b` use karti hain. **Naye states return karo, shape `(n, k)`.** Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
