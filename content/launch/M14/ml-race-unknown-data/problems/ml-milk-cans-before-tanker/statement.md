**Mark every new milk can** `1` (send back) or `0` (take), from three meter readings, learning from old cans with some wrong marks.

**Write `mark_cans(old, marks, new)`.** `old` `(n, 3)` whole numbers (readings 0 to 999), `marks` 1-D of 0 and 1, `new` `(m, 3)`. Return `m` marks in the order of `new`. Cases are independent. Any method is welcome.

About the data:

- The right mark depends only on the three readings. Nobody has the rule, and "a bit more" on one meter can flip the mark, and a bit more again flip it back.
- About 15 of 100 old marks are wrong, at random. New cans are judged by their **right** marks.
- Some days a meter shows mostly small numbers, some days one is stuck at one number. Now and then all three show only multiples of 20.
- A full day has 36000 old and 36000 new cans, and the time limit is 6 seconds.

Over all new cans of all cases:

$$\text{score} = 100 \cdot \frac{\text{new cans with the right mark}}{\text{all new cans}}$$

Accepted when $\text{score} \ge \text{bar}$. The bar is in the file's first line: 92 for full days, 80 or less for files with at most 1500 old cans a case.
