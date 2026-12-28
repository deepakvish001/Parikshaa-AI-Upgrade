## Problem

**For each station, find how much is unknown about weather and static together, alone, and when the other one is known.**

```text
Input   Output
1       1.750000000 1.000000000 1.298794941 0.750000000 0.451205059
2 2 3   1.811278124 0.811278124 1.000000000 1.000000000 0.811278124
2 1 1
0 0 4
1 1 0
3 3 0
```

In station 1 rain always comes with the same static, so only the dry hours leave a question open; the weather takes the static from 1.30 bits down to 0.75.

## Understand The Problem

- The first axis is the station: every table is divided by its own total.
- Adding up a row (over the columns) gives the weather's share.
- Shares of 0 add 0 bits, so whole rows of zeros vanish.

> **Note:** $H(Y \mid X)$ is never above $H(Y)$. They are equal when weather and static have nothing to do with each other.

## Coming Up With The Solution

### Example 1: a small table

Rows 1 1 and 0 2. The shares are 1/4, 1/4, 1/2, so the joint entropy is 1.5 bits. Both rows have share 1/2: 1 bit. The static left is 0.5 bits. By rows: 0.5 x 1 + 0.5 x 0 = 0.5, the same.

**Why this example?** It shows both ways to the same number.

### Brute force

Split every table into rows and columns, and find the entropy inside each group. It is linear, but it is a Python loop over 100,000 cells and needs care with empty groups.

### Optimal

One helper gives the entropy along an axis; it puts 1 in place of a share of 0, whose logarithm is 0. Use it on the flat tables, the row sums and the column sums. To learn a cell is to learn its row and then its place in the row, so the bits add up. Subtract to get what is left.

## Writing The Solution

Read the input, call `five_entropies`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s r c) and the extra space is O(s r c).

Common mistake: Averaging the rows without weights. A kind of weather seen once would count like one seen every day.

**Bits for both = bits for the first + bits left for the second.**
