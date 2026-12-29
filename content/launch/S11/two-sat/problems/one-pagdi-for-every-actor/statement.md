There are `k` pagdis (turbans), numbered `1` to `k`, one of each, and `n` actors; actor `i` fits only `u_i` and `v_i`. There are `r` clashes: a clash `c d` means pagdi `c` and pagdi `d` must not **both** be worn.

**Give every actor one of their two pagdis so that no pagdi is used twice and no clash occurs.** Return the list of pagdi numbers, one per actor. Any valid list is accepted. If it cannot be done, return an empty list (the program prints `NO`).

Write the function `pickPagdis(n, k, choices, clashes)` (in Python and C: `pick_pagdis`).
