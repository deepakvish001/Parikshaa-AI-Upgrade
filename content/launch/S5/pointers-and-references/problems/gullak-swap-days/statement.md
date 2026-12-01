Twins Aman and Bina each keep a gullak (a clay money box). Their grandmother has a funny rule: on some days the twins must **exchange gullaks**, so each one looks after the other's savings for a while.

Each test starts with the money in Aman's gullak, `a`, and in Bina's gullak, `b`. Then `m` days follow. Each day is one of:

- `S`: the twins exchange gullaks;
- `A x`: Aman puts `x` rupees into the gullak he holds now;
- `B x`: Bina puts `x` rupees into the gullak she holds now.

**After all the days, print the money in the gullak Aman holds and the money in the gullak Bina holds.**

Write a helper `swapGullaks` that exchanges the two amounts, and call it on every `S` day. The point of this problem is how such a helper changes the **caller's** variables:

- C++: take references, `void swapGullaks(long long& a, long long& b)`.
- C: take addresses, `void swap_gullaks(long long *a, long long *b)`, and call `swap_gullaks(&a, &b)`.
- Java: a method cannot swap two `long` variables of its caller, because Java passes arguments by value. Keep the two amounts in one holder, `long[] g = {a, b}`, and write `static void swapGullaks(long[] g)`.
- Python and JavaScript: return the swapped pair. Write `a, b = swap_gullaks(a, b)` in Python and `[a, b] = swapGullaks(a, b)` in JavaScript.

Some facts to keep in mind:

- Two `S` days in a row put the gullaks back where they started.
- Amounts can grow to about `5 · 10^13` rupees: use a 64-bit number (`long long` in C++ and C, `long` in Java).
