`n` villages lie in a row, numbered `1` to `n`. A diesel tanker starts at village `1` and must reach village `n`.

The tractor of village `j` can tow it **forward** to any village `i` with `j < i ≤ j + w`, where `load[i]` drums are unloaded. That hop costs `fee[j] + rate[j] * load[i]` rupees:

`fee[j] + rate[j] * load[i]`

Then you hire the tractor of village `i`, and so on. Villages you skip get nothing and cost nothing.

**Find the smallest total cost of taking the tanker from village `1` to village `n`.**

Write the function `cheapestTow(n, w, fee, rate, load)` (in Python and C: `cheapest_tow`) that returns this cost.
