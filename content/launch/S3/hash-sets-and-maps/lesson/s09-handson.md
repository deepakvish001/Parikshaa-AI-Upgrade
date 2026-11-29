**Task: a set that answers queries.** Read q queries (1 ≤ q ≤ 2 · 10^5): "add x", "del x", "has x" or "count", with |x| ≤ 10^9. For "has x" print yes or no; for "count" print how many values the set holds. For add 5, add 12, has 5, has 7, add 5, count, del 5, has 5, count the output is yes, no, 2, no, 1.

Use `unordered_set<long long>` in C++ and `HashSet<Long>` in Java: O(1) average per query, O(q) in all. The starter reads every query and prints "no" and 0; only the set is missing.

The traps: answer "has" with `count` or `find`, never `[]`. Use fast input, build the output in 1 string or 1 `StringBuilder`, and reserve room up front so the set never rehashes.
