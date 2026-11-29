The ideas are the same in both languages; the names, the defaults and the hidden costs differ.

| Need | C++ | Java |
|---|---|---|
| Growable list | `vector<int>` | `ArrayList<Integer>` (boxed) or your own `int[]` with a size |
| Both ends | `deque<int>` (also has `[i]`) | `ArrayDeque<Integer>` (no index, no `null`) |
| Fixed size | `array<int, N>` or `int a[N]` | `int[]`, `long[]` |
| 2 values together | `pair<int, int>` | `record`, or `int[]` / `long[]` |
| 3 or more values | `tuple<...>` or a `struct` | `record` |
| Walk through | `for (auto& x : v)` | `for (int x : list)` |
| Build in place | `emplace_back(a, b)` | `add(new Edge(a, b))` |

**C++:** `vector`, `deque` and `array` cover nearly every sequence you need, and `pair` and `tuple` compare lexicographically out of the box. Write `auto` and range-for to keep loops short, and `const auto&` to avoid copying strings. `emplace_back` builds the item in place from its arguments. A big `array` declared inside a function lives on the stack and can overflow it; make big ones global, or use a `vector`.

**Java:** use `ArrayList` for lists and `ArrayDeque` for stacks, queues and both-ends lines; leave `Stack` and `LinkedList` alone. `int[]` is lean and starts at 0; `Integer[]` is 1 reference plus 1 object per item and starts full of `null`. For a pair, write a `record` when you need names, `equals` or use as a map key, and an `int[]` or `long[]` when you only need speed and the values never go into a `HashSet` or `HashMap`.

> **Note:** `Arrays.sort` on an `int[]` uses a quicksort that special tests can push to O(n²), while on an `Integer[]` or a `List` it uses a merge-based sort that is always O(n log n). The next chapter shows what to do about it.
