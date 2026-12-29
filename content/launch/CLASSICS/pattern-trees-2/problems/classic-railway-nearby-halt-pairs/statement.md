Count the pairs of end stations that are at most `d` sections apart in a binary tree. It starts at junction `1`. Every station has at most two lines going further out, a **left** one and a **right** one, and exactly one route joins junction `1` to any station. A line between two neighbouring stations is one **section**.

A **halt** is a station with no line going further out. Junction `1` is a halt only when `n = 1`. Two different halts are **close** when the route between them has at most `d` sections.

**Count the pairs of close halts.** Each pair is counted once.

Write the function `leafPairs(n, d, left, right)` (in Python and C: `leaf_pairs`). The arrays use indices `1..n`, and `0` means no line. Return the number of pairs.
