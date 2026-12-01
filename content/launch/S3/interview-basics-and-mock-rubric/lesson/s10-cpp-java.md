**C++:**

- Name what you use out loud: `auto`, a range-for, "`unordered_map` for O(1) average lookups".
- `#include <bits/stdc++.h>` is fine in an OA on GCC. In an interview, say and write the real includes (`<vector>`, `<algorithm>`): that header is not standard C++.
- When any number can be an answer, mark "no answer" with a flag or `std::optional`, not -1.
- A difference of 2 values near 2 · 10^9 needs `long long` and `llabs`.

**Java:**

- Write the frame fast: `public class Main`, 1 `static` method for the logic, `main` only for input and output.
- Decide `int[]` vs `List<Integer>` out loud: "`int[]`, since the size is fixed and there is no boxing."
- In an OA, paste your own FastReader from your template first; `Scanner` can be too slow for large input.
- Use `Math.abs` on a `long` difference; with `int` the subtraction overflows first.
