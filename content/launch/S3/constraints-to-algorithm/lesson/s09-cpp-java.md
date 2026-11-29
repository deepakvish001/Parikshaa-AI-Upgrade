The algorithm is the same in both languages. The speed and the limits are not.

| | C++ | Java |
|---|---|---|
| Simple loops | about 10^8 simple operations per second with -O2 | close to C++ after JIT warm-up, slower with objects |
| Time limit on our judge | 1× | about 2× |
| Time limit on Codeforces and at ICPC | 1× | usually the same 1× |
| Fast input | `ios::sync_with_stdio(false); cin.tie(nullptr);` | `BufferedReader` with `StringTokenizer` |
| Fast output | `'\n'`, not `endl` | 1 `StringBuilder` or `PrintWriter`, printed at the end |
| A list of numbers | `vector<int>`: plain values | `ArrayList<Integer>`: 1 object per number; prefer `int[]` |
| 64-bit integer | `long long` | `long` |

**C++:** C++ with -O2 does about 10^8 simple operations per second, which is why the constraint table is built on it. The cost to watch is output: `endl` flushes every time, and 10^6 lines with `endl` can take longer than the algorithm.

**Java:** the costs are JIT warm-up and boxing. Every `Integer` in an `ArrayList<Integer>` or a `HashMap<Integer, Integer>` is a separate object. Reading it means following a pointer, and making it means work for the garbage collector. A loop over 10^6 boxed numbers can be several times slower than over an `int[]`. On our judge Java gets about 2× the time limit, but on Codeforces and at ICPC it often gets the same limit as C++. So stay away from `Integer` lists in hot code, keep fast I/O, and do not count on the 2×.

> **Note:** `Scanner` is the most common reason a correct Java solution gets TLE. With 10^4 numbers it is fine; with 10^6 it often is not. Use `BufferedReader` from the first problem on.
