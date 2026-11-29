**Task: a multiset with floor and ceil.** Read q queries (1 ≤ q ≤ 2 · 10^5): "add x", "del x" (1 copy), "ceil x" (smallest value ≥ x) or "floor x" (largest value ≤ x), with |x| ≤ 10^9. Print NONE when there is no answer. For add 5, add 5, add 9, ceil 6, del 5, floor 5, del 5, floor 5, ceil 10 the output is 9, 5, NONE, NONE.

Use `multiset<long long>` in C++ and a `TreeMap<Long, Integer>` of counts in Java: O(log q) per query. The starter reads every query and prints NONE; only the container is missing.

The traps: in C++ erase `find(x)`, not `x`, and only when it is not `end()`. In Java drop a key when its count reaches 0, and test `floorKey` or `ceilingKey` for `null`.
