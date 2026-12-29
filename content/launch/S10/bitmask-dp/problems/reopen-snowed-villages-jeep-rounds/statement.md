Choose the order to open the villages so that the total checking cost is smallest.

- There are `n` closed villages. Village `i` has `weight[i]` sacks to check. There are `m` two-way roads.
- Villages open **one at a time**, in any order. A road works when both its villages are open.
- Right after a village opens, a jeep checks every sack in it and in every open village reachable from it by working roads, even sacks checked before. The step costs the number of sacks checked.

**Find the smallest total cost of opening all villages.**

Write the function `cheapestOpening(n, weight, roads)` (in Python and C: `cheapest_opening`) that returns this total.
