A leaf-disease model is used where illnesses have different rates. Estimate the new rates from unlabelled leaves, then pick the cheapest spray for each.

**Write `move_app(chance, old, cost, rounds)`.** `chance` `(n, k)`: the model's chances, right for the home district, where illness $j$ had share $o_j$. `old` `(k,)`, `cost` `(q, k)`: `cost[s][j]` is the loss when spray `s` is used on illness `j`. Each illness looks the same in both districts; only its rate changed.

For any rates $r$ a leaf's chances can be **corrected** to be right for a district with rates $r$: work out how.

- First guess: `old`.
- Each of `rounds` rounds: correct every leaf for the present guess; the new guess for illness $j$ is the mean of its corrected chance over all `n` leaves.

Then correct once more for the final rates, and give each leaf the spray with the **smallest expected loss** (losses differing by less than `0.000000001` are equal; smallest spray number wins).

**Return the final rates, the `n` sprays and the total expected loss of the chosen sprays.**

A row of `chance` may add to slightly more or less than 1; corrected chances always add to 1. Do not change the inputs.
