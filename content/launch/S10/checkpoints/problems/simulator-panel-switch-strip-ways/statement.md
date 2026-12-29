Count the sets of switches that leave the lamps exactly in the pattern `target`.

- There are `n` lamps numbered `1` to `n`, all **off**.
- Switch `i` flips every lamp from `l` to `r`.
- `target` is a string of `0` (off) and `1` (on).
- You pick a **set** of switches and flip each once. Order does not matter.

**Count the sets that give `target`, modulo `10^9 + 7`.** Two sets differ if some switch is in one and not the other; switches with the same strip are still different. If none works, the count is `0`.

Write the function `countChoices(target, switches)` (in Python and C: `count_choices`) that returns it.
