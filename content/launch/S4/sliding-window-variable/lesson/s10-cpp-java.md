**C++:**

- For characters, `int cnt[128] = {0};` with `cnt[(int)s[r]]` covers every ASCII character. It is faster than any map.
- For large values, such as ids up to 10^9, use `unordered_map<int, int>`. To count distinct values, erase a key at count 0: `if (--m[x] == 0) m.erase(x);`.
- Keep the bound in the `while` that moves `l`. With `while (sum > S)` and positive values, an empty window has sum 0, so the loop stops by itself. Otherwise write it out: `while (l <= r && sum >= S)`, as in Worked example 4.
- Sums and counts in `long long`.

**Java:**

- `int[] cnt = new int[128];` with `cnt[s.charAt(r)]++` beats `HashMap<Character, Integer>`, which boxes every char and every count.
- With a map, `m.merge(c, 1, Integer::sum)` adds 1, and `m.merge(c, -1, Integer::sum)` takes 1 away. The key stays with value 0. That is fine if you never use `m.size()`.
- To remove the key at 0 in the same call, return null: `m.merge(c, -1, (x, y) -> x + y == 0 ? null : x + y)`.
- `long` for sums and counts. `int` overflows in silence.

> **Note:** The window length is `r - l + 1`, not `r - l`. Check it on a window of 1 item.
