A siege is coming. There are `n` desert forts in a line. A road joins fort `i` and fort `i + 1`, for each `i` from `1` to `n − 1`. Fort `i` has `have[i]` sacks of grain in its store.

Before the siege starts, fort `i` must hold **at least `low[i]` and at most `high[i]` sacks**. Fewer is not enough for the winter, and more does not fit into the dry room.

Sacks can be carried over the roads in both directions, as far as needed. Each sack that is carried over road `i` once costs `toll[i]` coins. The order of the work does not matter: a fort may pass sacks on that come later, and only the numbers at the end count. No sack is thrown away and none is bought.

**Find the least number of coins, or print `-1` if it can not be done.**

Write the function `cheapestSupply(have, low, high, toll)` (in Python and C: `cheapest_supply`) that returns this number.
