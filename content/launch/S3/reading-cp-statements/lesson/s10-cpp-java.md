**C++:**

- A global array is zeroed once. A `memset` of the whole global array in every test is a TLE; reset only up to n: `fill(a, a + n + 1, 0)`.
- `memset` sets bytes: it is safe only for 0 and -1.
- A `vector<int> cnt(n + 1)` inside the test loop starts clean at O(n) cost.
- Use `"\n"`, not `endl`; `endl` flushes every time. Flush only in interactive problems.

**Java:**

- `new int[n + 1]` per test is fine: the total is the sum of n. A huge `new int[1000001]` in each of 10^4 tests is a TLE or an MLE.
- With a `static` array, reset only up to n: `Arrays.fill(a, 0, n + 1, 0)`.
- Collect output in a `StringBuilder` and print once; in interactive problems call `flush()` after each query.
- `clear()` a `HashMap` that lives across tests, or make a new one per test.
