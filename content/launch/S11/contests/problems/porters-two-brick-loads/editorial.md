## Problem

**Count the pairings of the bricks whose heaviest pair is as light as possible.**

```text
Input              Output
8                  3
10 1 2 9 3 6 4 5
```

Sorted, the weights are 1 2 3 4 5 6 9 10, and the limit is 11. Only 1 fits with 10, and then only 2 fits with 9. Brick 6 has three partners, so there are 3 ways.

## Understand The Problem

- The limit is the smallest possible heaviest load, not a number in the input.
- Bricks are different even when their weights are equal.
- A pair has no order, and neither do the porters.

> **Note:** Pairing the lightest with the heaviest gives the limit, but it is only one of the ways that reach it.

## Coming Up With The Solution

### Example 1: four equal bricks and two light ones

Take weights 1 1 5 5 5 5. The limit is 10. No brick is above half of it, so all six fit each other. The first brick has 5 partners, then 3, then 1: 15 ways.

**Why this example?** It shows that bricks of exactly half the limit belong with the light ones.

### Brute force

List every way of pairing and keep the ones with the smallest heaviest load. With 100000 bricks the number of ways is far beyond any computer.

### Optimal

Sort and take the limit `T`. A brick above `T / 2` needs a partner of weight at most `T` minus its own. Handle these from the heaviest down. The next one is lighter, so it accepts every partner the earlier ones could. So it has `c - k` choices, where `c` counts the fitting bricks and `k` are taken. The bricks left are at most `T / 2`, so any two fit: with `r` of them there are `(r-1)(r-3)...1` ways.

## Writing The Solution

Read the input, call `countSplits`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:porters-two-brick-loads-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: multiplying factorials of equal weights, as if only swapping equal bricks gave a new way.

**When the sets of allowed partners sit inside each other, serve the pickiest first and multiply.**
