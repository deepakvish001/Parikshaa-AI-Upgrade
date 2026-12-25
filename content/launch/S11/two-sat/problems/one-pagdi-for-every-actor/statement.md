A drama troupe's costume room has `k` pagdis (turbans), numbered `1` to `k`. There is exactly one of each. The play needs `n` actors on stage together, and each actor wears one pagdi. Actor `i` fits only two of them, `u_i` and `v_i`.

The director also has `r` colour clashes. A clash `c d` means pagdi `c` and pagdi `d` must not **both** be on stage, no matter who wears them.

**Give every actor one of their two pagdis so that no pagdi is used twice and no clash is on stage.** Return the list of pagdi numbers, one per actor. Any valid list is accepted. If it cannot be done, return an empty list (the program prints `NO`).

Write the function `pickPagdis(n, k, choices, clashes)` (in Python and C: `pick_pagdis`).
