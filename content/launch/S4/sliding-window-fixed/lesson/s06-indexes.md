Most bugs in this topic are off by one. Fix these 4 facts once, and check them every time.

| question | 0-based answer |
|---|---|
| How many windows? | n - k + 1 |
| Window that starts at `s` | `a[s .. s + k - 1]` |
| Window that ends at `i` | `a[i - k + 1 .. i]` |
| Who leaves when `a[i]` comes in? | `a[i - k]` |

A quick check: with n = 10 and k = 4, the last window is `a[6 .. 9]`. Its start is n - k = 6, so the starts are 0 to 6. That makes 7 windows, and 10 - 4 + 1 = 7.

There are 2 common loop shapes:

1. Build the first window, then `for i = k to n - 1`: slide, then use the window. This is the shape of Worked example 1.
2. 1 loop `for i = 0 to n - 1`: add `a[i]`; if `i >= k`, remove `a[i - k]`; if `i >= k - 1`, the window is full, so use it. This is the shape of Worked examples 2 and 3.

The 2nd shape is easy to get right for frequency tables. The test `i >= k - 1` says "the window has k values". The test `i >= k` says "something must leave".

> **Note:** If the problem talks about days 1 to n, convert once. A 0-based window `a[s .. s + k - 1]` is days s + 1 to s + k.
