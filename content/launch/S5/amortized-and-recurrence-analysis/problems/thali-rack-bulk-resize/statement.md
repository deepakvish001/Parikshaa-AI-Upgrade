Count the moves made by a dynamic array that doubles when full and halves when a quarter full, under bulk commands.

A rack starts with **1 slot** and no thalis.

- **A thali arrives.** If the rack is **full** (thalis = slots), first move every thali to a rack with **twice** the slots; each is **1 move**. Then add the new thali.
- **A thali leaves.** Take it off. Then, if the rack has more than 1 slot and `4 · thalis ≤ slots`, move every remaining thali to a rack with **half** the slots; each is 1 move.

Commands are in bulk:

- `+ k`: `k` thalis arrive, **one after another**;
- `- k`: `k` thalis leave, one after another. There are always at least `k` thalis.

The rules apply thali by thali. For example, `+ 5` from empty moves 1 (rack 1 → 2), then 2 (rack 2 → 4), then 4 (rack 4 → 8): 7 moves, and 8 slots.

**After all commands, print the total number of moves and the number of slots of the final rack.**

Write the functions `addThalis(k)` and `removeThalis(k)` (in Python and C: `add_thalis` and `remove_thalis`).

`k` can be `10^9` with `5 · 10^4` commands, so one by one is far too slow. Jump over thalis that cause no move. The total can pass `2^31`: use 64-bit integers.
