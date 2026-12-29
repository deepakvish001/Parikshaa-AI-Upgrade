Find the smallest rise in cost from swapping one road of the plan, and how many swaps give it.

There are `n` villages and `m` possible roads. Road `i` joins `u[i]` and `v[i]` and costs `w[i]`. The **plan** is the first `n - 1` roads of the list. It connects all villages and no network is cheaper.

A **swap** takes one road out of the plan and puts one road from outside the plan in, so that all villages are still connected. Its **rise** is the price of the new road minus the price of the old one. Only swaps with a rise **greater than `0`** count.

**Return the smallest such rise, and the number of swaps with exactly this rise.** Two swaps are different if they remove different roads or add different roads (roads are told apart by their place in the list).

Write the function `cheapestSwaps(n, m, u, v, w)` (in Python and C: `cheapest_swaps`).
