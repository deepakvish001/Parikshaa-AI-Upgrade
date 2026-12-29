Choose repair calls so that pay minus travel cost is as large as possible.

- There are `n` calls in order. Call `i` is at pole `x` and pays `w` rupees. The whole list is known in the morning.
- You may accept or refuse each call, and accepted calls are done in list order.
- Reaching the first accepted pole is free.
- After that you travel from the previous accepted pole. Going to higher pole numbers costs `u` rupees per pole, to lower numbers `d` rupees per pole.

**Find the largest total: pay of accepted calls minus travel cost.** Refusing every call gives `0`.

Write the function `bestEarnings(n, u, d, calls)` (in Python and C: `best_earnings`).
