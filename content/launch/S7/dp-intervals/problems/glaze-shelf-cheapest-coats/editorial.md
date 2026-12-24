## Problem

**Find the cheapest set of coats that gives every pot its wanted colour.**

```text
Input       Output
aba         7
5 2 9 9 9
```

For `aba` with prices 5 and 2, one `a` coat covers all three pots and one `b` coat fixes the middle, for 7. Painting each block alone would cost 5 + 2 + 5 = 12.

## Understand The Problem

- A coat covers one stretch of neighbouring pots with one colour.
- A later coat hides the earlier colour completely.
- Every pot must end with its own wanted colour.

> **Note:** The price of a coat does not grow with its length, so wide coats are attractive.

## Coming Up With The Solution

### Example 1: one coat serving two far pots

Take `cabac` with `c` costing 4, `a` 3 and `b` 2. Paint everything `c`, then pots 2 to 4 `a`, then pot 3 `b`: 4 + 3 + 2 = 9. Painting the five blocks one by one would cost 4 + 3 + 2 + 3 + 4 = 16.

**Why this example?** It shows that strokes should nest inside one another.

### Brute force

Treat every colouring as a state and search for the cheapest path. The number of states grows like 6 to the power n.

### Optimal

Look at the last pot `j` of a stretch starting at `i`. It can get a coat of its own, so the price is `dp(i, j-1)` plus its colour price. Or the coat that paints an earlier pot `k` of the same colour is stretched to reach `j` at no extra cost. Then the price is `dp(i, k)` plus the price of the pots between them, painted on top. Take the smallest and fill short stretches first.

## Writing The Solution

Read the input, call `glazeCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:glaze-shelf-cheapest-coats-run]]

The time complexity is O(n^3) and the extra space is O(n^2).

Common mistake: counting blocks of equal colour, which forgets that one coat can lie under several others.

**Decide how the last item of a range is covered.**
