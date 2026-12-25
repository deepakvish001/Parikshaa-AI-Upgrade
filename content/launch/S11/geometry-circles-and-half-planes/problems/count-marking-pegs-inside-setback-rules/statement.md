Surveyor Meher marks a square site on her map: all points with `-W ≤ x ≤ W` and `-W ≤ y ≤ W`. A peg may be fixed only at a point of the site whose `x` and `y` are both **whole numbers**.

The town office gives her `n` setback rules. Rule `i` is three numbers `a b c` and says that a peg at `(x, y)` is allowed only if `a·x + b·y ≤ c`. A peg position is **legal** if it is on the site and obeys **all** the rules.

**Count the legal peg positions.**

Write the function `countPegs(W, rules)` (in Python and C: `count_pegs`) that returns this count. The count can be larger than a 32-bit number.
