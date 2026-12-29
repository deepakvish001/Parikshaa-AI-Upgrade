Return the chance that two dice with `a` and `b` faces sum to `s` or more.

The first die shows 1 to `a`, the second 1 to `b`, all faces equally likely and independent. An **outcome** is a pair; there are $a \cdot b$, equally likely, so

$$P(E) = \frac{\text{number of outcomes in } E}{\text{number of all outcomes}}$$

**Write `reach_chance(a, b, s)`.** Three whole numbers.

**Return the chance, from 0 to 1, that the sum is `s` or more.**

Pairs count by place: (2, 5) and (5, 2) are different outcomes. If `s` is so small every pair reaches it, the answer is 1; if no pair does, 0. The surrounding program reads the cases and prints the results.
