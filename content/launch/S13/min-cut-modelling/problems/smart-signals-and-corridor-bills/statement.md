A city has `n` traffic signals. Each one will work either as a **timer** signal or as a **smart** signal. Signal `i` costs `t_i` as a timer and `s_i` as a smart signal.

There are also `q` corridors. A corridor is a list of `z` different signals, and one signal may belong to many corridors. The maintenance company sends one bill per corridor. The bill depends only on **how many** of its signals are smart: the price list `g_0, g_1, ..., g_z` says that `k` smart signals cost `g_k`.

The company promises one thing about every price list: each further smart signal changes the bill by no more than the one before it, that is `g_(k+1) - g_k ≤ g_k - g_(k-1)` for `1 ≤ k < z`. So a bill may first grow and then fall.

**Choose timer or smart for every signal so that all signal costs and all corridor bills together are as small as possible.**

Write the function `cheapestSetup(n, timer, smart, corridors)` (in Python and C: `cheapest_setup`) that returns this smallest total.
