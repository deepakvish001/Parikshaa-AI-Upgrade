2 more programs, each in C++ and Java. Run them and check the numbers against the rules above.

**Worked example 3: a big array, the safe way.** 10^6 `int` values in a global array (C++) or a `static` array made with `new` (Java), and 10^6 `long long` / `long` values in a `vector` or a `new long[]`. Nothing big is on the stack, so it runs on any judge. The program fills both arrays, prints 2 sums, and prints their sizes: 4 MB and 8 MB.

**Worked example 4: does the plan fit in 256 MB?** Before you write a solution, write down its arrays and add them up. The program does it for 7 plans, rounding up to whole MB. Look at 3 lines:

- the `long long` grid of 5000 × 5000 is 200 MB. It fits, but with little room for anything else;
- 10^7 boxed `Integer` values cost about 20 bytes each in Java (an object of about 16 bytes plus a 4-byte reference), so 200 MB, 5 times the 40 MB of an `int` array;
- 3 `long long` arrays of 10^7 make 240 MB. On paper that fits; in practice, with the program and the input on top, it is too close. 4 of them clearly do not fit.
