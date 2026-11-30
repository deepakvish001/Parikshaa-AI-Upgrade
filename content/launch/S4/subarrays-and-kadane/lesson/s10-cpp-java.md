**C++:**

- Write `long long best = LLONG_MIN;`. `LLONG_MIN` comes from `<climits>`, which `<bits/stdc++.h>` includes. An `int` sum of 2 · 10^5 values up to 10^9 overflows.
- `max` needs both sides of the same type. `max(0, cur)` with a `long long cur` does not compile. Write `max(0LL, cur)`.
- Read fast with `ios::sync_with_stdio(false); cin.tie(nullptr);`.

**Java:**

- Start from `Long.MIN_VALUE`, and keep every sum in `long`. Read numbers with `Long.parseLong`.
- `Math.max` takes only 2 values, so chain it for more. Without the swap, the product variant needs 3 choices: `Math.max(x, Math.max(hi * x, lo * x))`. Save the old `hi` first, because `lo` needs it too.
- `Math.max(0, cur)` with a `long cur` does compile, because 0 widens to `long`. But it brings back the empty-block bug.
- Read with `BufferedReader` and `StringTokenizer`, and print through a `StringBuilder`.

> **Note:** In both languages, `cur` starts from the first element, not from the minimum. Only `best` starts from the minimum.
