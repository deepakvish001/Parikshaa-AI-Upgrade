1. **A hash map for a range question.** "Between a and b" needs order. Sort and binary search.
2. **Forgetting `seen[0] = 1` in prefix sum + map.** A stretch that starts at index 0 needs the empty prefix. Without it, you miss every stretch from the start.
3. **Adding the current prefix to the map before looking up.** For "count stretches", look up first, then insert, or a stretch of length 0 is counted.
4. **An unsafe `unordered_map` on a contest.** Planted keys make it O(n²). Use a seeded hash or sort.
5. **Comparing with a sorted copy and forgetting duplicates.** Equal values can swap places, so check values, not indexes.
6. **`while (lo < hi)` mixed with `hi = mid - 1`.** It mixes 2 templates and skips the answer or loops forever. Keep 1 template: `while (lo <= hi)` with an answer variable.
7. **`ans` started inside the range.** Start it outside (`hi + 1`, `-1` or `n`), so "no answer" is visible.
8. **A check that is not monotone.** Before you binary search on x, say in 1 line why "x works" means "x + 1 works".
9. **A greedy with no proof.** Sort, take the best now, and then try a swap on a small case. If 1 swap makes it better, the greedy is wrong.
10. **Counts and answers in `int`.** Pairs of 10^5 items are about 5·10^9, more than 2^31. Use `long long` or `long`.
