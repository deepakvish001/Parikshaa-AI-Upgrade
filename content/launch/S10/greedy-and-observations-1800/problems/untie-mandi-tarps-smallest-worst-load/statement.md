A vegetable mandi has `n` stalls. There are `m` shade sheets, and sheet `j` is tied between two stalls `u` and `v`. It weighs `w`. Stall `i` also has `h[i]` kilos of its own unsold vegetables.

At night the stalls close **one at a time**, in an order that you choose. The owner of the closing stall must carry her own `h[i]` kilos, plus **every sheet that is still tied to her stall**. She takes those sheets away, so the owner at the other end does not carry them later.

**Choose the order so that the heaviest load carried by any single owner is as small as possible. Print that load.**

Write the function `worstLoad(h, sheets)` (in Python and C: `worst_load`).
