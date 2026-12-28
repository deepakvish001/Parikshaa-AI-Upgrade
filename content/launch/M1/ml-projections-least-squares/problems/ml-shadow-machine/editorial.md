## Problem

**For every wanted picture find the closest one that the inks can mix, and the sum of the diagonal of the table that does this.**

```text
Input    Output
1        2.000000
3 2 2    3.000000 4.000000 0.000000
1 1      -2.000000 0.000000 0.000000
0 1
0 0
3 4 5
-2 0 7
```

Every pair of numbers in the first two dots can be mixed, and the third dot always stays 0. So (3, 4, 5) becomes (3, 4, 0), and the diagonal 1 + 1 + 0 gives 2.

## Understand The Problem

- The amounts of ink are not asked, only the picture they make.
- The pictures stand in the rows of `wanted`, the inks in the columns of `inks`.
- Sending a shadow through $P$ again changes nothing: $P P = P$.

> **Note:** In a linear model $P$ turns the measured values into the fitted ones. The sum of its diagonal is the number of free numbers of the model.

## Coming Up With The Solution

### Example 1: one ink, two dots

Ink (1, 2), wanted (3, 1). The amount is (3 · 1 + 1 · 2) / (1 + 4) = 1, so the shadow is (1, 2). What is left, (2, -1), has the dot product 2 - 2 = 0 with the ink. The table is [0.2, 0.4; 0.4, 0.8], and its diagonal adds up to 1.

**Why this example?** One ink already shows the right angle and the diagonal.

### Brute force

Build the whole table and multiply. For 12,000 dots it holds 144 million numbers, more than 1 GB.

### Optimal

What is left over stands at a right angle to every ink. If the inks are replaced by columns Q of length 1 at right angles, every amount is one dot product, and the shadow is Q(Qᵀp). Qᵀp has only k numbers. The diagonal of QQᵀ adds up to the sum of all squares in Q, one for each column: k.

## Writing The Solution

Read the input, call `closest_pictures`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · k^2 + m · k · count) and the extra space is O(m · (k + count)).

Common mistake: Adding the shadows on each ink alone. Inks that lean towards each other then count their common part twice.

**Make the columns square to each other, then multiply the small way round.**
