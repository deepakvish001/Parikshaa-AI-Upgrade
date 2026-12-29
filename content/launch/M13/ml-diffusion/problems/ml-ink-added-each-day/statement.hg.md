Linear diffusion noise schedule banao aur dekho ki har din ke baad picture kitni bachi hai.

**`picture_left(T, first, last, line)` likho.** Values $\beta_1, \ldots, \beta_T$ `first` se `last` tak barabar steps mein jaati hain, dono ends samet. `T` 1 ho to ek hi value `first` hai.

Din `t` (1 se gina) par jo hissa bachta hai wo $\alpha_t = 1 - \beta_t$ hai. Din `t` ke baad pehli picture ka bacha share hai

$$\bar\alpha_t = \alpha_1 \cdot \alpha_2 \cdot \ldots \cdot \alpha_t$$

**Do cheezein return karo:**

- 1-D float array `(T,)` jisme din 1, din 2, ..., din `T` ke baad ka share ho;
- pehle din ka number jiska share `line` se **kam** ho, aisa koi na ho to `0`.
