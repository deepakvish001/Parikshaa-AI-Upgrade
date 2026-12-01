At the school canteen, Pinky Aunty takes the money at the counter. Today her coin box has `m` kinds of coins, each with a different value in rupees, and she has as many coins of each kind as she needs. A student's bill is `k` rupees, and the student must pay it **exactly**, with no change back.

A **combination** is a list of coins that adds up to exactly `k`. The same coin value may be used **any number of times**. Only which coins are used matters, not the order in which they are handed over: `2 3` and `3 2` are the same combination. So write every combination with its coins in **non-decreasing** order.

**The order.** List the combinations in dictionary order: the one with the smaller first coin comes first; if the first coins are equal, the smaller second coin decides; and so on. For coins `5 1 2` and `k = 5` the combinations are:

1. 1 1 1 1 1
2. 1 1 1 2
3. 1 2 2
4. 5

**Print every combination in this order, one per line, the coins separated by single spaces. Then print the number of combinations.** If no combination exists, print only the count `0`.

The coins are given in any order. Write a recursive function `findCombos(coins, start, left, cur, lines)` (in Python and C: `find_combos`; the starter shows the exact parameters in your language) that works on the **sorted** coins. `cur` holds the coins given so far and `left` is what is still to pay. The function tries every coin from `coins[start]` on: it adds the coin to `cur`, calls itself with the same `start` position (so the coin can be used again) and `left` reduced by the coin, and removes it again. As soon as a coin is bigger than `left`, it stops, because every coin after it is bigger too. When `left` is `0`, it adds `cur` to `lines` as one line. It returns how many combinations it listed.
