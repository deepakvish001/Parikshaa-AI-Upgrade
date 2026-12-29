Nikaalo ki residual blocks ko stream mein kitni zor se jodna chahiye taaki final variance target ke barabar ho.

`N` blocks mein se har ek stream mein sirf **jodta** hai:

$$x_i = x_{i-1} + a \cdot f_i(x_{i-1}), \quad i = 1, \dots, N$$

Saare blocks ka $a \ge 0$ same hai. Pata hai:

- stream mean 0 aur variance `v0` se shuru hoti hai;
- $f_i(x_{i-1})$ ka mean 0 hai aur $x_{i-1}$ se correlate nahi karta;
- $f_i(x_{i-1})$ ka variance, $x_{i-1}$ ke variance ka $g_i$ guna hai. $g_i$ block ka **gain** hai.

Ek aam rule $a = 1 / \sqrt{N}$ leta hai aur gains ko dekhta nahi. Use jaanchne ke liye likho

$$a = \frac{c}{\sqrt{N}}$$

to $c = 1$ hi rule hai.

**`tune_branches(v0, gains, targets)` likho.** `gains` `N` values ka 1-D float array hai, `targets` 1-D float array. Do cheezein return karo:

- har target ke liye ek $c \ge 0$ ka array: uske saath saare `N` blocks ke baad variance theek target ho. Target `v0` ke barabar ho to jawab `0`. Koi $c$ na pahunche to `-1`;
- rule, $c = 1$, wale final variance ka base 10 logarithm.

Inputs ko mat badalna. Wo variance khud float ke liye bahut bada ho sakta hai; uska logarithm kabhi nahi.
