A line of `m` wells stands in the desert, numbered `1` to `m` from west to east. Well `v` has `k_v` full water skins, enough for `k_v` camels.

`n` camels come one after another. Camel `i` knows only the first `c_i` wells, so its driver picks one well `a_i` with `1 ≤ a_i ≤ c_i`. The camel walks to well `a_i`. If a skin is left there, it empties one and is happy. If not, it walks on to the next well in the east, and so on. It never turns back. A camel that passes well `m` without water stays **thirsty**.

**Count the choices `a_1, ..., a_n` for which exactly `r` camels stay thirsty.** Give the count modulo `10^9 + 7`. Two choices differ if some camel's `a_i` differs.

Write the function `countChoices(n, m, r, k, c)` (in Python and C: `count_choices`) that returns this count.
