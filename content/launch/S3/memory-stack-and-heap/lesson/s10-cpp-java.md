| | C++ | Java |
|---|---|---|
| Local primitive | stack | stack |
| Local array | stack: dangerous when big | not possible; every array is on the heap |
| Objects | stack or heap, your choice | always heap, made with `new` |
| 10^6 numbers | `vector<int>`: 4 MB | `int[]`: 4 MB; `Integer[]`: about 20 MB |
| Freeing | `vector` frees itself; `new` needs `delete` | the garbage collector |
| Too deep recursion | Segmentation fault | `StackOverflowError`, and the default thread stack is small |

**C++:** a local `int a[1000000]` puts 4 MB on the stack. That crashes a 1 MB stack, and the `long long` version, 8 MB, breaks even an 8 MB stack. Make big arrays global or use a `vector`. 10^6 `int` ≈ 4 MB, 10^6 `long long` ≈ 8 MB.

**Java:** every array and object is on the heap, made with `new`; only primitive locals and references are on the stack. So a big array never overflows the stack. `int[]` of 10^6 is about 4 MB, but `Integer[]` costs about 4 to 5 times more, because each number is its own object. The default thread stack is small, so deep recursion fails sooner than in C++; stage S5 shows the fix.

> **Note:** In Java, `-Xmx` (heap) and `-Xss` (stack per thread) are 2 different settings, just as the memory limit and the stack size are 2 different limits in C++.
