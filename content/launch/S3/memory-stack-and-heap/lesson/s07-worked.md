2 more programs, each in C++ and Java.

**Worked example 3: a big array, the safe way.** 10^6 `int` values in a global array (C++) or a `static` array made with `new` (Java), and 10^6 `long long` / `long` values in a `vector` or a `new long[]`. Nothing big is on the stack. It prints 2 sums and the sizes, rounded up: 4 MB and 8 MB.

**Worked example 4: does the plan fit in 256 MB?** Before you code, add up the arrays. The program does it for 7 plans, with 1 MB = 1048576 bytes. Note 3 lines:

- a 5000 × 5000 `long long` grid is 191 MB: it fits, with little room;
- 10^7 boxed `Integer` values in Java take about 20 bytes each (a 16-byte object plus a 4-byte reference): 191 MB, 5 times the 39 MB `int` array;
- 3 `long long` arrays of 10^7 are 229 MB: fine on paper, too close in practice. 4 do not fit.
