**Make each of `n` signals a timer or a smart signal so that all signal costs plus all corridor bills are as small as possible.** Signal `i` costs `t_i` as a timer and `s_i` as smart.

There are `q` corridors, each a list of `z` different signals; a signal may be in many. A corridor's bill depends only on **how many** of its signals are smart: price list `g_0, g_1, ..., g_z` says `k` smart signals cost `g_k`.

Every price list satisfies `g_(k+1) - g_k ≤ g_k - g_(k-1)` for `1 ≤ k < z`: each further smart signal changes the bill by no more than the one before. So a bill may first grow and then fall.

Write `cheapestSetup(n, timer, smart, corridors)` (in Python and C: `cheapest_setup`) that returns this smallest total.
