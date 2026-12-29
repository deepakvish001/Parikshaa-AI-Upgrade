You get `n` cash book entries in rupees. A **positive** entry is money in, a **negative** entry is money out, and an entry can also be 0. **What is the total of all `n` entries? Find it with recursion.**

Write it with one recursive function and no loop:

- `sumFrom(a, i)` returns `a[i] + a[i + 1] + ... + a[n - 1]`, the total of the part that starts at index `i`.
- The base case is `i == n`: nothing is left, so the total is 0.
- In the recursive case, `sumFrom(a, i)` is `a[i] + sumFrom(a, i + 1)`.
- Pass the array **by reference** with an index (`const vector<long long>&` in C++), never a new shorter copy.

The answer is `sumFrom(a, 0)`. The total can be as large as `5 · 10^12`, so use 64-bit numbers (`long long` in C++, `long` in Java).

The recursion goes at most 5001 calls deep.
