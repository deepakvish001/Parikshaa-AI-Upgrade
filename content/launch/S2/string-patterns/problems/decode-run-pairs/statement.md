At a fabric mill in Surat, a machine prints very long rolls of cloth with stripes of colour. Each colour has a letter. The order for a roll is written as a **code**: a letter, then how many threads of that colour come next. `r3g2b1` means 3 threads of `r`, then 2 of `g`, then 1 of `b`: `rrrggb`.

The numbers can be huge. A single pair like `a1000000000` stands for one billion threads, and a roll can have many such pairs.

Ramesh, the quality checker, picks one thread number `k` on each roll and asks: **what colour is thread `k`?** Threads are counted from 1.

You get `t` questions. Each has a code and a number `k`. **For each question, print the letter of thread `k`.**

Write the function `kthChar(s, k)`. It gets the code and `k` and returns the letter. The program around it reads the questions and prints what your function returns.

The long word can have up to `10^14` letters, so it can never be written out: find the letter **without expanding** the code. `k` and the running totals do not fit in a 32-bit `int`; use `long long` in C++ and `long` in Java. `k` is always between 1 and the total number of threads, so there is always an answer.
