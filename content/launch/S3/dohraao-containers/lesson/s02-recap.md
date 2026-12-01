The whole module on 1 page:

| Tool | C++ | Java | Fast at | Cost |
|---|---|---|---|---|
| Dynamic array | `vector` | `ArrayList` | index, add at the end | O(1); middle insert O(n) |
| Sort | `sort` + comparator | `Arrays.sort`, `Collections.sort` + `Comparator` | any order you define | O(n log n) |
| Hash set and map | `unordered_set`, `unordered_map` | `HashSet`, `HashMap` | "seen before?", count per key | O(1) average, no order |
| Ordered set and map | `set`, `map`, `multiset` | `TreeSet`, `TreeMap` | sorted order, smallest, nearest ≥ x | O(log n) |
| Stack, queue, deque | `stack`, `queue`, `deque` | `ArrayDeque` | the ends | O(1) |
| Priority queue | `priority_queue` (largest on top) | `PriorityQueue` (smallest on top) | the best item now | O(log n) add or remove, O(1) look |
| Library algorithms | `lower_bound`, `accumulate`, `unique` | `Arrays`, `Collections` | search, sum, count | O(log n) search, O(n) scan |

3 ideas tie it together. Each container is fast at a few operations and slow at the rest, so there is no best container, only the best fit. The 2 languages give the same tools with different names and some different defaults. And hidden costs matter: boxing in Java, and a free `lower_bound` on a `set` that walks O(n).
