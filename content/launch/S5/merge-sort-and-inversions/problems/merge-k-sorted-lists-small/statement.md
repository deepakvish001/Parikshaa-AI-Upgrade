A mithai company has `k` godowns. Each godown sends the head office a list of the weights of its parcels in grams, **sorted from light to heavy**. A godown with no parcels sends an empty list. The head office wants one list of all the parcels, sorted from light to heavy.

Bhavna, the clerk, merges the lists **in rounds**:

- In each round, the lists are taken in their current order and paired: list 1 with list 2, list 3 with list 4, and so on. Each pair is **merged** into one sorted list, in the same place in the order.
- If the number of lists is odd, the last list has no partner. It **waits**: it goes, unchanged, to the end of the next round's lists, and costs nothing.
- Rounds go on until only one list is left. If `k = 1`, there is no round at all.

Merging two lists with `p` and `q` parcels writes every parcel once into the new list, so it costs **`p + q` moves**.

**Print the final sorted list, and then the total number of moves of all the rounds.**

For example, with the lists `[3, 9]`, `[1, 4, 4]`, `[7]`, `[2, 8, 10]`, `[5, 6]`: round 1 merges the first two (5 moves) and the next two (4 moves), and `[5, 6]` waits. Round 2 has three lists: it merges the first two (9 moves), and `[5, 6]` waits again. Round 3 merges the last two lists (11 moves). The total is `5 + 4 + 9 + 11 = 29`.

Write `mergeTwo(a, b)` (in Python and C: `merge_two`), which merges two sorted lists, and `mergeRounds(lists)` (in Python and C: `merge_rounds`), which runs the rounds and gives the final list and the moves.
