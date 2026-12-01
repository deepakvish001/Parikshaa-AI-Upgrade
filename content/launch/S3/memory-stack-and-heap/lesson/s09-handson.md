**Task: will the array fit?** Read 1 line: an integer n, a type `int` or `long`, and a limit L in MB. The array needs n · 4 bytes for `int` and n · 8 bytes for `long`. With **1 MB = 2^20 = 1048576 bytes, rounded up**, MB = ⌈bytes / 1048576⌉. Print the MB, a space, and `YES` if MB ≤ L, otherwise `NO`.

| Input | Bytes | Output |
|---|---|---|
| `1000000 int 256` | 4000000 | `4 YES` |
| `100000000 long 256` | 800000000 | `763 NO` |
| `262145 int 1` | 1048580 | `2 NO` |

Limits: 1 ≤ n ≤ 10^12 and 1 ≤ L ≤ 10^7.

2 traps. n · 8 can reach 8 · 10^12, far past `int`, so use `long long` / `long`. And round up with integers, (bytes + 1048575) / 1048576, not with `double` and `ceil`. Dividing by 10^6 instead gives wrong answers. Do it in C++ or Java (or both); the tests are the same.
