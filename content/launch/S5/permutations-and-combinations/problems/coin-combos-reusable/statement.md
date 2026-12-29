You have `m` coin values, with any number of coins of each. **Print every combination of coins that adds up to exactly `k`, then the number of combinations.** The same value may be used **any number of times**, and order does not matter (`2 3` and `3 2` are one combination), so write each with its coins in **non-decreasing** order.

List them in dictionary order. For coins `5 1 2` and `k = 5`: `1 1 1 1 1`, `1 1 1 2`, `1 2 2`, `5`.

One combination per line, coins separated by single spaces. If none exists, print only the count `0`.

The coins come in any order. Write a recursive function `findCombos(coins, start, left, cur, lines)` (in Python and C: `find_combos`; the starter shows the exact parameters) on the **sorted** coins. `cur` holds the coins so far, `left` is what is still to pay. Try every coin from `coins[start]` on: add it to `cur`, call with the same `start` (so it can be used again) and `left` reduced, then remove it. Stop as soon as a coin is bigger than `left`. When `left` is `0`, add `cur` to `lines` as one line. Return how many combinations were listed.
