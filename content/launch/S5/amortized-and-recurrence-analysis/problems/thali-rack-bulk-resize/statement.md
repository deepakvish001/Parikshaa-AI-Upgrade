The central kitchen of a big wedding caterer in Indore keeps clean steel thalis on a **rack** that can be replaced by a bigger or smaller one. The rack starts with **1 slot** and no thalis. Bablu, the store keeper, follows two rules, exactly like a dynamic array:

- **A thali arrives.** If the rack is **full** (thalis = slots), he first brings a rack with **twice** the slots and moves every thali to it; each thali moved is **1 move**. Then he puts the new thali on the rack.
- **A thali leaves.** He takes it off. Then, if the rack has more than 1 slot and the thalis are at most **a quarter** of the slots (`4 · thalis ≤ slots`), he brings a rack with **half** the slots and moves every remaining thali to it; each is 1 move.

Waiters come with big orders, so the commands are in bulk:

- `+ k`: `k` thalis arrive, **one after another**;
- `- k`: `k` thalis leave, one after another. There are always at least `k` thalis on the rack.

The rules work thali by thali, even inside one command. For example, `+ 5` from an empty rack moves 1 (rack 1 → 2), then 2 (rack 2 → 4), then 4 (rack 4 → 8): 7 moves, and the rack has 8 slots.

**After all commands, print the total number of moves and the number of slots of the final rack.**

Write the functions `addThalis(k)` and `removeThalis(k)` (in Python and C: `add_thalis` and `remove_thalis`).

`k` can be `10^9` and there can be `5 · 10^4` commands, so handling the thalis one by one is far too slow. Jump over the thalis that cause no move; only the moments when the rack changes matter. The total can pass `2^31`: use 64-bit integers.
