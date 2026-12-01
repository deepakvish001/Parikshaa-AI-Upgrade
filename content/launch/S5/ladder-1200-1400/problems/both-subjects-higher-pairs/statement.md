At the end of the term, Mrs. Fernandes, the class teacher of a big coaching batch in Kota, has the maths and science marks of `n` students. Student `i` scored `m[i]` in maths and `s[i]` in science.

She says that student `B` **beats** student `A` when `B` scored **strictly more** than `A` in **both** subjects: `m[B] > m[A]` and `s[B] > s[A]`. Equal marks in a subject do not count as beating in that subject.

**Print the number of pairs of students `(A, B)` such that `B` beats `A`.**

For example, with the marks `(50, 60)`, `(60, 80)` and `(70, 40)`: `(60, 80)` beats `(50, 60)`; nobody beats `(60, 80)`, because `(70, 40)` is lower in science; `(70, 40)` beats nobody. The answer is 1.

Write a function `higherPairs(marks)` (in Python and C: `higher_pairs`). There can be 70000 students, so checking every pair, about 4.9 billion ordered pairs, is far too slow. The answer can be about `2.4 · 10^9`, more than `2147483647`: use a 64-bit integer for it (`long long` in C++ and C, `long` in Java).
