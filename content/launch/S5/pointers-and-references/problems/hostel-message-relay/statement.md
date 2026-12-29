`n` students are numbered `1` to `n`; student `i` lives in room `val[i]` and passes a notice to student `nxt[i]`, or to nobody if `nxt[i]` is `0`. You get `q` questions, each with a student `s` and a number `k`. Student `s` is the **1st** to hear the notice, `nxt[s]` the 2nd, and so on.

**For each question, print the room of the `k`-th person to hear it, or `none` if the notice stops before `k` people.**

The students are nodes in arrays: `val[i]` is the value of node `i`, `nxt[i]` its arrow, `0` as null. You may walk the arrays or build real nodes.

Write the function `kthValue(start, k, val, nxt)` (in Python and C: `kth_value`). It returns the room of the `k`-th person, or `-1` if there is none; print `none` for `-1`.

- The passing never loops.
- `k = 1` is the start itself.
- `k` can be much bigger than `n`. Stop as soon as the notice stops: never take `nxt` of `0`.
