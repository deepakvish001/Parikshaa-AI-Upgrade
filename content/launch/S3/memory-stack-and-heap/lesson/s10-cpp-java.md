The idea is the same in both languages. Where things live is not.

| | C++ | Java |
|---|---|---|
| Local primitive (`int`, `long long` / `long`) | stack | stack |
| Local array | stack: dangerous when big | not possible; `new` puts every array on the heap |
| Objects | stack or heap, your choice | always heap, made with `new` |
| 10^6 `int` | 4 MB | 4 MB as `int[]` |
| 10^6 boxed numbers | not needed: `vector<int>` stores plain values | `Integer[]` or `ArrayList<Integer>`: about 20 MB, 4 to 5 times `int[]` |
| Freeing heap memory | `vector` frees itself; `new` needs `delete` | the garbage collector |
| Deep recursion | crash (Segmentation fault) past the stack size | `StackOverflowError`; the default thread stack is small |

**C++:** a local `int a[1000000]` puts 4 MB on the stack. On a 1 MB stack that crashes at once, and a `long long` array of the same length, 8 MB, breaks even an 8 MB stack. Make big arrays global or use a `vector`. Remember the 2 sizes: 10^6 `int` ≈ 4 MB, 10^6 `long long` ≈ 8 MB.

**Java:** every array and every object is on the heap, made with `new`. Only primitive local variables (and the references themselves) are on the stack, so a big array can never overflow the stack. `int[]` of 10^6 is about 4 MB, but `Integer[]` or `ArrayList<Integer>` costs about 4 to 5 times more, because each number becomes its own object. The default thread stack is small, so deep recursion fails sooner than in C++; stage S5 shows how to run it in a thread with a bigger stack.

> **Note:** In Java, `-Xmx` (heap size) and `-Xss` (stack size per thread) are 2 different settings, just as the memory limit and the stack size are 2 different limits in C++.
