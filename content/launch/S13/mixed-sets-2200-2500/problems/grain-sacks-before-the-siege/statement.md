**Find the fewest coins needed so that every fort holds an allowed number of sacks, or print `-1`.** `n` forts stand in a line, with a road between fort `i` and `i + 1` for each `i` from `1` to `n − 1`. Fort `i` has `have[i]` sacks.

Fort `i` must end with **at least `low[i]` and at most `high[i]` sacks**.

Sacks can be carried both ways, as far as needed. Each sack carried over road `i` once costs `toll[i]` coins. The order of work does not matter: a fort may pass on sacks that arrive later, and only the final numbers count. No sack is thrown away or bought.

Write `cheapestSupply(have, low, high, toll)` (in Python and C: `cheapest_supply`) that returns this number.
