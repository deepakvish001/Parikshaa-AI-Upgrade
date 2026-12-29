Har sequence par ek simple RNN chalao aur har shabd ke baad uska hidden **state** return karo.

Time $t$ par state us time ke shabd aur theek pichhle state se banta hai:

$$h_t = \tanh(x_t W + h_{t-1} U + b), \quad t = 1, \dots, T$$

$x_t$ time $t$ ka shabd hai (`d` numbers), $h_t$ uske baad ka state (`k` numbers), $W$ aur $U$ shabd aur purane state ke weights hain, aur $b$ bias hai. Har time par wahi $W$, $U$ aur $b$ lagte hain. $h_0$ diya hai.

**`state_diary(X, h0, W, U, b)` likho.** Shapes ye hain:

- `X`: `(n, T, d)`, yaani announcement, time, number;
- `h0`: `(n, k)`, har announcement ka ek shuruaati state;
- `W`: `(d, k)`; `U`: `(k, k)`; `b`: `(k,)`.

**Saare states $h_1$ se $h_T$ return karo**, ek array me jiski shape `(n, T, k)` hai: pehle announcement, phir time. $h_0$ answer ka hissa **nahi** hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
