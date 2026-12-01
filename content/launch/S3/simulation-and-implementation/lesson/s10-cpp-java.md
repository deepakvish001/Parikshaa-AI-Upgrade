The logic is the same. Helpers and bugs differ.

| Need | C++ | Java |
|---|---|---|
| A helper that sees the grid | a lambda in `main`: `auto inside = [&](int r, int c) { ... };` | a `static` method; the grid and its sizes in `static` fields |
| A grid | `vector<string> g(rows)` | `char[][] g`, rows from `br.readLine().toCharArray()` |
| A line that re-joins | `queue<pair<int,int>>` | `ArrayDeque<int[]>` |
| State → first step | `map<string, long long>`, or an array for small states | `HashMap<String, Long>`, or a `long[]` |
| Leading zeros | `printf("%02lld:%02lld\n", h, m)` | `String.format("%02d:%02d", h, m)` |
| Index out of range | **undefined behaviour**: garbage, a later crash, or even a pass | `ArrayIndexOutOfBoundsException` at once, with the line number |

The last row matters most. In C++, a walk that reads `g[-1][c]` may read other memory and carry on quietly, and the bug shows up as a strange Wrong Answer on test 17. Catch it first: compile local tests with `-fsanitize=address,undefined` and `-D_GLIBCXX_DEBUG`, or use `.at(i)` while debugging, and run a stress test of tiny random grids against a slow, simple version. In Java, the stack trace names the line.
