Start from the operations, not the container. Write down what the program does again and again, then pick the tool that makes all of it cheap.

| The problem needs | C++ / Java | Cost |
|---|---|---|
| Index access | `vector` / `ArrayList` | O(1) |
| "Seen before?", count per key, no order | `unordered_set`, `unordered_map` / `HashSet`, `HashMap` | O(1) average |
| Sorted order, smallest, nearest ≥ x | `set`, `map` / `TreeSet`, `TreeMap` | O(log n) |
| The same with duplicates | `multiset` / `TreeMap` of value → count | O(log n) |
| Only the best item, again and again | `priority_queue` / `PriorityQueue` | O(log n) |
| Last in, first out | `stack` / `ArrayDeque` | O(1) |
| First in, first out, or both ends | `queue`, `deque` / `ArrayDeque` | O(1) |
| Fixed data, many "how many ≤ x?" | sorted `vector` + `lower_bound` / sorted array + own bound | O(log n) |

3 questions settle most cases. Is order needed? If not, hash. Do I take only the best, or remove any value? The best means a heap; any value means a tree. Do values repeat? Then a `multiset`, or a `TreeMap` of counts in Java.

**Worked example 1: distinct visitors.** n ids up to 10^9 arrive. Print how many are distinct and the first id that comes a 2nd time. The operations are "add" and "seen before?", with no order, so a hash set wins: O(1) average per id.

> **Note:** Java's `seen.add(x)` returns `false` when x is already there, so 1 call does both jobs.
