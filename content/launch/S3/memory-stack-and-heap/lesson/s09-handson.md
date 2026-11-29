**Task: will the array fit?** Read 1 line with an integer n, a type `int` or `long`, and a limit L in MB. An array of n values of that type needs n · 4 bytes for `int` and n · 8 bytes for `long`. Turn the bytes into MB with **1 MB = 10^6 bytes, rounded up**: MB = ⌈bytes / 10^6⌉. Print the MB, a space, and `YES` if MB ≤ L, otherwise `NO`.

| Input | Bytes | Output |
|---|---|---|
| `1000000 int 256` | 4000000 | `4 YES` |
| `100000000 long 256` | 800000000 | `800 NO` |
| `250001 int 1` | 1000004 | `2 NO` |

Limits: 1 ≤ n ≤ 10^12 and 1 ≤ L ≤ 10^7.

2 traps. First, n · 8 can reach 8 · 10^12, far past `int`, so keep n and the bytes in `long long` / `long`. Second, round up with integers: (bytes + 999999) / 1000000. A `double` with `ceil` is not needed and can go wrong at large values. Do the task in C++ or in Java (or both); the tests are the same.
