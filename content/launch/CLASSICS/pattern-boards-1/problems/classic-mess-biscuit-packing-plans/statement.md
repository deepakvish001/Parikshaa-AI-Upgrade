The hostel mess has exactly `n` biscuits. The cook packs them in layers: packets into boxes, boxes into crates, and so on. A **packing plan** is a list of **two or more** whole numbers, each at least `2`, whose product is `n`. The order of the numbers does not matter, so every plan is written from small to large.

**List every packing plan of `n`, each exactly once.** For `n = 8` the plans are `2 2 2` and `2 4`.

Plans come in dictionary order of numbers: compare the first numbers, if they are equal compare the second numbers, and so on. The smaller number comes first.

Write the function `factorWays(n)` (in Python and C: `factor_ways`). If there is no plan, the answer is empty.
