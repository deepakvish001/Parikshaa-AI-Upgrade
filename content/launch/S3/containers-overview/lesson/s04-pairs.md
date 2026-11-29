Many DSA items are 2 or 3 values that belong together: an edge (u, v), a point (x, y), a score with a name. Keep them as 1 item, not in 2 parallel lists that can drift out of step.

**C++ `pair<A, B>`.** Make one with `{3, 4}` or `make_pair(3, 4)`, read it with `.first` and `.second`. Pairs compare **lexicographically**: first by `.first`, and only on a tie by `.second`. So sorting a `vector<pair<int, string>>` sorts by score, then by name, with no extra code. Since C++17 you can unpack it: `auto [u, v] = edge;`.

**C++ `tuple<A, B, C>`.** The same idea for 3 or more values. Read with `get<0>(t)`, or unpack with `auto [lo, hi, sum] = t;`. A tuple is handy for returning several answers from 1 function. When the fields have real meanings, a small `struct` with names reads better than `get<2>`.

**`emplace_back`.** `edges.emplace_back(1, 3)` builds the pair inside the vector from the 2 arguments. `push_back({1, 3})` builds a pair first and then moves it in. For small types the speed is the same; `emplace_back` just saves typing.

**Java has no standard `Pair`.** The 3 usual choices:

| Choice | Example | Good | Watch out |
|---|---|---|---|
| `record` (Java 16+) | `record Edge(int u, int v) {}` | names, `equals`, `hashCode`, `toString` for free | no order: write a comparator |
| `int[]` or `long[]` | `new int[]{u, v}` | short, fast to write | no names; `equals` compares references |
| 1 `long` holding 2 ints | `((long) u << 32) + v` (for u, v ≥ 0) | 1 primitive, no object | easy to get wrong; only for speed |

**Worked example 2: edges, a tie and 3 answers.** 4 edges are stored as pairs (C++) or `int[]` (Java), and each node's degree is counted. Then (90, "dev") and (90, "asha") are compared: the first values tie, so "asha" wins. Last, 1 function returns min, max and sum together: a `tuple` in C++, a `record` in Java.
