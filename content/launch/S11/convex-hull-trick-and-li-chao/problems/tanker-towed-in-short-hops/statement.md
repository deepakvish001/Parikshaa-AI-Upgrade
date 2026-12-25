`n` villages lie in a row along the main canal, numbered `1` to `n`. A diesel tanker starts at village `1` and must reach village `n`.

To move it, you hire the tractor of the village where the tanker stands. The tractor of village `j` can tow it **forward** to any village `i` with `j < i ≤ j + w`. There it leaves the tanker, and `load[i]` drums of diesel are unloaded. That one hop costs

`fee[j] + rate[j] * load[i]`

rupees: the hiring fee, plus the tractor's rate for every drum unloaded at the stop. Villages you skip over get nothing and cost nothing. Then you hire the tractor of village `i`, and so on.

**Find the smallest total cost of taking the tanker from village `1` to village `n`.**

Write the function `cheapestTow(n, w, fee, rate, load)` (in Python and C: `cheapest_tow`) that returns this cost.
