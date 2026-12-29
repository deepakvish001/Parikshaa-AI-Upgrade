Aman and Bina each have a money box. Each test starts with `a` rupees in Aman's and `b` in Bina's, then `m` days follow:

- `S`: they exchange boxes;
- `A x`: Aman puts `x` rupees into the box he holds now;
- `B x`: Bina puts `x` rupees into the box she holds now.

**After all the days, print the money in the box Aman holds and in the box Bina holds.**

Write a helper `swapGullaks` that exchanges the two amounts and call it on every `S` day. The point is how it changes the **caller's** variables:

- C++: `void swapGullaks(long long& a, long long& b)` (references).
- C: `void swap_gullaks(long long *a, long long *b)`, called as `swap_gullaks(&a, &b)`.
- Java: a method cannot swap two `long` variables of its caller (pass by value). Use a holder `long[] g = {a, b}` and `static void swapGullaks(long[] g)`.
- Python and JavaScript: return the swapped pair: `a, b = swap_gullaks(a, b)`, `[a, b] = swapGullaks(a, b)`.

Two `S` days in a row undo each other. Amounts can reach about `5 · 10^13`: use a 64-bit number (`long long` in C++ and C, `long` in Java).
