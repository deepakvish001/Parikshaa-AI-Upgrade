- **Greedy**: at each step take the choice that is best right now, by 1 simple rule, and never undo it. Usually a sort and 1 pass, O(n log n).
- It is correct when 2 properties hold: the **greedy choice property** (some best answer contains the first greedy choice) and **optimal substructure** (what is left is the same problem, smaller).
- **Activity selection**: sort by end, keep `lastEnd`, take a talk when `start >= lastEnd` (or `>` if touching clashes). Earliest start, shortest and fewest clashes are all wrong.
- **Exchange argument**: take any best answer, swap its first choice that differs for the greedy's choice, show it stays allowed and no worse, repeat. For orders, swap 2 neighbours: a slow job before a fast one costs exactly (slow − fast) extra, so shortest first is best.
- **Counter-examples**: before trusting a greedy, try to break it with a tiny input aimed at what the rule likes. Then stress test against a brute force on random small inputs, and test ties on purpose. A test that finds nothing is not a proof.
- **Shapes**: sort by the key that hurts the future least; sort and pair (neighbours to maximise the sum of minimums, ends to keep the largest pair small, 2 sorted lists matched in order); sort and sweep with 1 running value.
- **When greedy fails**: coins `1 3 4` (6 = 3 + 3, not 4 + 1 + 1), whole-item knapsack. Do not patch the rule; that is DP, in stage S7.
- **C++**: `vector<array<int, 2>>`, a strict comparator `a[1] < b[1]`, `stable_sort` or a full tie-break when the order matters. **Java**: `Arrays.sort(v, (x, y) -> Integer.compare(x[1], y[1]))` on `int[][]` is a stable object sort. 64-bit sums in both.

The revision card below holds the same facts in 1 place. Then try the hands-on task: a sort, a pairing from the ends, and a 64-bit answer.
