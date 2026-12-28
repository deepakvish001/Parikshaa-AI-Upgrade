## Problem

**Take a little from each seen pair and give it to the unseen words, keeping every row at 1.**

```text
Input          Output
1              0.62500000 0.83333333
3 4 5 0.5000   0.16666667 0.83333333
4 3 2 1        0.08333333 0.83333333
3 1 0 0        0.25000000 0.00000000
1 1 1 1        0.30000000 1.00000000
0 0 0 0
0 0
0 2
0 3
1 2
2 1
```

Row 0 has four pairs and two seen words, so 0.25 is taken; word 2 is twice as common as word 3 and gets twice as much.

## Understand The Problem

- A row of `C` is one earlier word, a column is the next word.
- `u` decides only how the unseen words divide what was taken.
- $\alpha$ is a factor and not a probability; it can be far above 1.

> **Note:** A common word can still be a poor guess after some words. This model helps only words that were not seen in the row.

## Coming Up With The Solution

### Example 1: one row with a hole

Shares 0.5, 0.3, 0.2 and counts `0 6 2` with $d = 0.4$. $T = 8$, two seen words. Taken away: 0.8/8 = 0.1. The only unseen word is 0 with share 0.5, so $\alpha = 0.2$. The row is 0.1, 0.7, 0.2.

**Why this example?** The one receiver gets the whole 0.1, though its plain share is only 0.5. Without dividing by $R$ it would get 0.05 and the row would miss 0.05.

### Brute force

Fill the 200,000 cells one by one. The steps are the same, but each is a Python step, so it is many times slower.

### Optimal

The mask `C == 0` marks the receivers. Its product with the shares gives $R$ for all rows at once, and counting the other cells gives $k$. From these come $\alpha$ and both kinds of cells. Rows with $T = 0$ or $R = 0$ are handled first, so nothing is divided by 0.

## Writing The Solution

Read the input, call `fall_back_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(H * V) and the extra space is O(H * V).

Common mistake: Taking the discount in a row where all words were seen. The amount goes to nobody and the row adds up to less than 1.

**What you take must equal what you give, row by row.**
