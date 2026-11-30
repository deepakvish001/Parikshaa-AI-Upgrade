**C++:**

- Write `vector<long long> pre(n + 1, 0);`. The `0` is the default anyway, but writing it shows what you mean.
- `partial_sum` from `<numeric>` fills a prefix in 1 line. Careful: it keeps its running total in the element type of the input. If the input is a `vector<int>`, the sum is done in `int` and can overflow, even when `pre` is `vector<long long>`. Read the values into `long long`, or write the loop.
- `accumulate(a.begin(), a.end(), 0)` has the same trap. The start value `0` is an `int`, so the total is an `int`. Write `0LL`.
- When `q` is 2 · 10^5, input speed matters. Use `ios::sync_with_stdio(false); cin.tie(nullptr);` and print `"\n"`, not `endl`.

**Java:**

- Write `long[] pre = new long[n + 1];`. Java fills a new array with 0, so `pre[0] = 0` is already true.
- Adding an `int` to a `long` is safe: in `pre[i] = pre[i - 1] + a[i]`, Java widens `a[i]` first. But `int s = a[l] + a[r]` adds 2 `int` values and can wrap before anything is stored.
- An `int` overflow in Java gives no error. It wraps silently, so the bug is hard to see.
- `Arrays.parallelPrefix(arr, Long::sum)` exists. But it changes the array in place, and it has no `pre[0] = 0`. The plain loop is clearer.
- `Scanner` is slow for 2 · 10^5 numbers. Use `BufferedReader` with `StringTokenizer`, and collect the output in a `StringBuilder`.

> **Note:** In both languages, the indexes `l` and `r` can stay `int`. Only the sums need 64 bits.
