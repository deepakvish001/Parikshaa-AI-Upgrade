**Count the groups of three traders whose ropes form a real triangle.** There are `n` traders, and trader `i` has the number `a_i`; numbers may repeat.

The rope between traders `i` and `j` has length `a_i xor a_j` (bitwise exclusive or). Three traders give three ropes. They form a **real triangle** only if each rope is strictly shorter than the other two together. So a rope of length 0, or two ropes that only equal the third, give none.

Order inside a group does not matter. Groups differ if some trader is in only one of them, even with equal numbers.

Write `ropeTriples(n, a)` (in Python and C: `rope_triples`) that returns this count.
