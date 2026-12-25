A hill district has `n` villages and `m` possible roads. Road `i` joins villages `u[i]` and `v[i]` and costs `w[i]`. The district has chosen a **plan**: the first `n - 1` roads of the list. The plan connects all villages and no network is cheaper.

A minister wants the plan changed, but the cost must really go up. A **swap** takes one road out of the plan and puts one road from outside the plan in, so that all villages are still connected. Its **rise** is the price of the new road minus the price of the old one. Only swaps with a rise **greater than `0`** are of interest.

**Find the smallest such rise, and the number of swaps that have exactly this rise.** Two swaps are different if they remove different roads or add different roads (roads are told apart by their place in the list).

Write the function `cheapestSwaps(n, m, u, v, w)` (in Python and C: `cheapest_swaps`) that returns the rise and the number of swaps.
