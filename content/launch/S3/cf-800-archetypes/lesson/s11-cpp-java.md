| Need | C++ | Java |
|---|---|---|
| Print YES or NO | `cout << (ok ? "YES" : "NO") << '\n';` | `out.println(ok ? "YES" : "NO");` with a `PrintWriter out`, or a `StringBuilder` |
| Minimum, maximum | `*min_element(a.begin(), a.end())`, `*max_element(...)` | a plain loop; `Arrays.stream(a).min()` is slow and returns an `OptionalInt` |
| Sort | `sort(a.begin(), a.end())` | `Arrays.sort(a)` |
| Count small values | `int cnt[101] = {0};` | `int[] cnt = new int[101];` (zeros by default) |
| Test "odd" | `x % 2 != 0` | `x % 2 != 0` |

Pitfalls at this level:

- **Many test cases mean a lot of output.** In C++, use `'\n'`, not `endl`, which flushes every time. In Java, collect lines in a `StringBuilder` and print once; 10^5 calls to `System.out.println` are slow.
- **Sums overflow.** 2·10^5 numbers up to 10^9 add up to 2·10^14, far above the `int` limit. Use `long long` and `long`.
- **Empty ranges.** `*min_element` on an empty vector is undefined behaviour; make sure n ≥ 1.
- **Negative remainders.** `-3 % 2` is `-1` in both languages.
