You are given the maths mark `m[i]` and science mark `s[i]` of `n` students. **Print the number of pairs of students `(A, B)` such that `B` beats `A`.**

`B` **beats** `A` when `B` scored **strictly more** than `A` in **both** subjects: `m[B] > m[A]` and `s[B] > s[A]`. Equal marks in a subject do not count.

For example, with the marks `(50, 60)`, `(60, 80)` and `(70, 40)`: only `(60, 80)` beats `(50, 60)`. `(70, 40)` is lower in science, so it does not beat the others. The answer is 1.

Write a function `higherPairs(marks)` (in Python and C: `higher_pairs`). There can be 70000 students, so checking every pair, about 4.9 billion ordered pairs, is far too slow. The answer can be about `2.4 · 10^9`, more than `2147483647`: use a 64-bit integer (`long long` in C++ and C, `long` in Java).
