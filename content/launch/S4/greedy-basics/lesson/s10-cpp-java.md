The greedy is the same in both languages. The sort that comes before it is where the 2 differ.

| need | C++ | Java |
|---|---|---|
| a list of pairs | `vector<array<int, 2>>`, flat in memory and fast | `int[][]`, an array of small arrays |
| sort by end | `sort(v.begin(), v.end(), [](auto& a, auto& b) { return a[1] < b[1]; })` | `Arrays.sort(v, (x, y) -> Integer.compare(x[1], y[1]))` |
| stable on ties? | `sort` is not; `stable_sort` is | sorting objects (`int[][]`, `Integer[]`) is stable |
| sort indexes by a key | `iota`, then `sort` with a lambda that reads `key[a]` | `Integer[] idx`, then `Arrays.sort(idx, ...)` |
| a sum that can pass 2^31 − 1 | `long long` | `long` |

**C++: the comparator must be strict.** Write `a[1] < b[1]`, never `a[1] <= b[1]`. `sort` needs "less than"; with `<=` it is undefined behaviour and can crash or read out of the vector on inputs with many equal ends. `auto&` in the lambda's parameters needs C++14 or later; with an older standard write `const array<int, 2>& a`.

**C++: no free tie-break.** `sort` may put 2 talks with the same end in any order. The count from activity selection does not care, but if you print the chosen talks and the problem asks for a fixed tie rule, put it in the comparator: `a[1] != b[1] ? a[1] < b[1] : a[0] < b[0]`, or sort indexes and compare the index last, as worked example 3 does. A `vector<pair<int, int>>` sorts by first and then second with no lambda at all, so storing `{end, start}` is another way.

**Java: `int[][]` is an object sort.** `Arrays.sort` on `int[]` sorts numbers in place and fast. On `int[][]` each row is an object, so it uses a stable merge-based sort with a comparator call per comparison: correct, a bit slower, and fine for 2 · 10^5 rows. Because it is stable, rows with equal ends keep their input order, which gives you a tie rule for free.

**Java: `Integer.compare`, not subtraction.** `(x, y) -> x[1] - y[1]` looks shorter, but if the values can be large or negative, the difference overflows `int` and the sort silently goes wrong. `Integer.compare` and `Long.compare` are always safe.

**Both: read fast.** Greedy problems often have n up to 2 · 10^5. In C++ use `ios::sync_with_stdio(false); cin.tie(nullptr);`, and in Java a `BufferedReader`, as the practice problems' starters do.
