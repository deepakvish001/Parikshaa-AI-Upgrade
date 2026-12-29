**Count the choices `a_1, ..., a_n` for which exactly `r` camels stay thirsty, modulo `10^9 + 7`.** `m` wells stand in a line, numbered `1` to `m` west to east. Well `v` has `k_v` full water skins.

`n` camels come one after another. Camel `i` knows only the first `c_i` wells, so it picks a well `a_i` with `1 ≤ a_i ≤ c_i` and walks to it. If a skin is left, it empties one and is happy. If not, it walks on to the next well eastwards, and so on, never turning back. A camel that passes well `m` without water is **thirsty**.

Two choices differ if some `a_i` differs.

Write `countChoices(n, m, r, k, c)` (in Python and C: `count_choices`) that returns this count.
