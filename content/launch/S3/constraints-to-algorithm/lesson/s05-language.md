The same algorithm does not run at the same speed in every language.

| Language | Speed of simple loops | Where the time goes |
|---|---|---|
| C++ with -O2 | about 10^8 per second, often more | the table is built on this |
| Java | close to C++ for loops over `int[]`, slower with objects | JIT warm-up, boxing, slow `Scanner` |
| Python | about 10 to 50 times slower than C++ | every step goes through the interpreter |

Java code is compiled to bytecode. While the program runs, the JIT compiler turns the hot parts into machine code. The first moments run slower: that is the **warm-up**. After it, a loop over `int[]` runs close to C++. The big losses come from **boxing** (an `Integer` object instead of a plain `int`), many small objects, and slow input.

**Time limits are not the same on every judge.** On our judge, Java gets about 2× the C++ time limit. Many other judges do not do this. On Codeforces and at ICPC, Java usually gets the same limit as C++. So do not plan on the extra time. Write Java that would pass at 1×: `int[]` instead of `ArrayList<Integer>`, fast input, and 1 buffered output.

Python is fine for learning and for small n. But an O(n log n) idea with n near 10^6 is often too slow in Python on a 1-second limit. In this course we write contest code in C++ and Java.
