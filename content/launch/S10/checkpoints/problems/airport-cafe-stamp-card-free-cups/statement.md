Count how many cups are free under the cafe's stamp card rules.

- There are `n` visits. Visit `i` is on day `t[i]`, days in non-decreasing order. Each visit is one cup.
- With no card when paying, a new card with `1` stamp is given. A card opened on day `s` works on days `s` to `s + d - 1`.
- Each paid cup on a working card adds `1` stamp.
- If a working card already has `k` stamps, the next cup is **free**. The card is then taken back. A free cup gets no stamp and opens no new card.
- A card that stopped working is thrown away.

**Count the free cups.**

Write the function `freeCups(t, k, d)` (in Python and C: `free_cups`) that returns it.
