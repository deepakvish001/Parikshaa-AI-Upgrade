## Problem

**Learn how much to trust each of three models from the words that really came.**

```text
Input                    Output
1                        0.800000 0.100000 0.100000
2 1                      16.718508 10.868022
0.4000 0.4000 0.2000
1 0.1000 0.2000 0.4000
3 0.1000 0.0000 0.0000
```

Row 0 shares its credit and row 1 gives it all to model 0 three times, so model 0 ends with 3.2 of 4 places, a weight of 0.8.

## Understand The Problem

- `P[i, j]` is a probability already looked up; you build no word counts here.
- `times[i]` says how many places a row stands for.
- The first score belongs to `start`, before any round.

> **Note:** The weights are learned on recipes kept aside. On the recipes the models were built from, the two-word model would look perfect and take all the weight.

## Coming Up With The Solution

### Example 1: two places in a recipe

Weights 0.5, 0.3, 0.2. A row with 0.1, 0.5, 0 has parts 0.05, 0.15, 0, a mix of 0.2 and credits 0.25, 0.75, 0. A row with 0.2, 0, 0.5 has parts 0.1, 0, 0.1 and credits 0.5, 0, 0.5. If each came once, the new weights are 0.375, 0.375 and 0.25.

**Why this example?** It shows that a model with probability 0 gets nothing there, but keeps what it earned elsewhere.

### Brute force

Loop over the rows in every round. With 30,000 rows and 150 rounds that is 4.5 million rows of plain Python work, too slow here.

### Optimal

Remove the rows that are all 0, once. Then `P * w` is a table of parts, and its row sums are the mix. The logs of the mix give the score. Dividing each row by its sum gives the credits, and their average, weighted by `times`, gives the new weights.

## Writing The Solution

Read the input, call `mix_weights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(M * rounds) and the extra space is O(M).

Common mistake: Counting left-out rows in $N$. The credits then add up to less than $N$, and the weights no longer add up to 1.

**A model earns weight by how much of the right answer came from it.**
