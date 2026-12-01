**C++:**

- For letters, `int cnt[26] = {0};` with `cnt[c - 'a']` is faster than a `map` or `unordered_map`.
- With a `map`, erase the key when its count reaches 0: `if (--m[x] == 0) m.erase(x);`. Then `m.size()` is the number of kinds.
- `m[x]` on a missing key **creates** it with count 0. Reading `m[x]` just to look can grow the map. Use `m.count(x)` or `find` to look.
- Keep the sum in `long long` when values can be large. k values of 10^9 pass 2^31 - 1 once k is 3.

**Java:**

- `int[] cnt = new int[26];` starts at 0 and is the best choice for letters.
- With a `HashMap`, call `m.remove(key)` when the count reaches 0. If you only store 0, `m.size()` still counts that key, and the kinds are wrong.
- `m.merge(x, 1, Integer::sum)` adds 1 in one call. To decrease, read with `get`, then `remove` or `put`.
- `HashMap<Character, Integer>` boxes every value. It works, but `int[26]` is several times faster.
- Use `long` for the sum, as in C++. `int` overflows in silence.

> **Note:** In both languages, `size()` is only right if count-0 keys are removed. The count array has no such trap, because you keep `kinds` yourself.
