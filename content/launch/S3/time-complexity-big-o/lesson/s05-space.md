Time is not the only limit. A judge also gives a **memory limit**, often 256 MB. **Space complexity** is the Big-O of the extra memory your code uses as n grows.

"Extra" is the key word. The input itself is usually **not counted**: every solution must store it. We count what you add on top of it: new arrays, maps, strings, and the recursion stack.

- Summing an array with a loop uses 2 variables, whatever n is: **O(1) extra space**.
- Making a copy of the array, or a prefix-sum array, uses **O(n)**.
- A table `dp[n][n]` uses **O(n²)**. For n = 10^4 that is 10^8 numbers: 400 MB as `int` (4 bytes each), 800 MB as `long long` or `long` (8 bytes each). Too much.

**Recursion uses memory too.** Every call that has not finished yet keeps its own frame on the stack: its parameters, its local variables and where to return. So the extra space of a recursive function is at least its **deepest chain of calls**. The subset recursion in worked example 5 makes 2^(n + 1) − 1 calls, but at most n + 1 of them are open at the same time, so it uses O(2^n) time and only O(n) space. A recursion that goes 10^6 calls deep, on the other hand, may crash even though it does very little work.

Quick sizes to remember:

| What | Memory |
|---|---|
| 10^6 `int` | 4 MB |
| 10^6 `long long` / `long` | 8 MB |
| 10^7 `int` | 40 MB |
| 10^8 `int` | 400 MB (too much for 256 MB) |

> **Note:** Time and space often trade against each other. Storing more (a prefix-sum array, a table of answers) can turn an O(n) step into O(1). The question is always whether the extra memory still fits.
