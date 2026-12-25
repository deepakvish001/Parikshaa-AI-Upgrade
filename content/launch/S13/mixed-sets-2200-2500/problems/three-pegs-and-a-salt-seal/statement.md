Every salt trader at the market has a seal with a number. The number of trader `i` is `a_i`. Different traders can have the same number.

The market has a strange rule for shade tents. Between traders `i` and `j` there must be a rope of length `a_i xor a_j` (bitwise exclusive or). A tent for three traders is a triangle of their three ropes. The tent stands only if it is a **real triangle**: each rope is strictly shorter than the other two together. So a rope of length 0, or two ropes that together are only as long as the third, give no tent.

**Count the groups of three traders whose ropes form a real triangle.** The order inside a group does not matter. Two groups are different if some trader is in only one of them, even when the numbers are the same.

Write the function `ropeTriples(n, a)` (in Python and C: `rope_triples`) that returns this count.
