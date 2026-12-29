You are given `k` lists of parcel weights, each **sorted from light to heavy**; a list can be empty. Merge them **in rounds**:

- In each round, pair the lists in their current order (1 with 2, 3 with 4, …). Each pair is **merged** into one sorted list, in the same place.
- With an odd number of lists, the last one **waits**: it goes unchanged to the end of the next round, and costs nothing.
- Stop when one list is left. If `k = 1`, there is no round.

Merging lists of `p` and `q` parcels costs **`p + q` moves**. **Print the final sorted list, then the total moves of all rounds.**

For example, with `[3, 9]`, `[1, 4, 4]`, `[7]`, `[2, 8, 10]`, `[5, 6]`: round 1 costs 5 and 4, and `[5, 6]` waits. Round 2 merges the first two (9), and `[5, 6]` waits again. Round 3 costs 11. The total is `5 + 4 + 9 + 11 = 29`.

Write `mergeTwo(a, b)` (in Python and C: `merge_two`), which merges two sorted lists, and `mergeRounds(lists)` (in Python and C: `merge_rounds`), which runs the rounds and gives the final list and the moves.
