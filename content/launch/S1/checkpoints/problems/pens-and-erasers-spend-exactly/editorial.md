## Problem

**Count how many ways the whole amount can be spent on pens and erasers.**

```text
Input     Output
20 5 10   3
```

With 20 rupees, pens of 5 and erasers of 10, the pen counts 0, 2 and 4 leave 20, 10 and 0, which all divide by 10. So there are 3 ways.

## Understand The Problem

- `m` is the money that must be used up fully.
- `p` is the price of a pen and `e` the price of an eraser.
- A way is fixed once the number of pens is chosen.

> **Note:** Zero of one item is allowed.

## Coming Up With The Solution

### Example 1: fifteen rupees

Take `m = 15`, `p = 3` and `e = 6`. With 0 pens, 15 is left, which is not a multiple of 6. With 1 pen, 12 is left, which works. With 2 pens, 9 is left, which fails. With 3, 6 works. With 4, 3 fails. With 5, 0 works. So there are 3 ways.

**Why this example?** Some pen counts work and some fail, and the last one spends everything on pens.

### Brute force

Try every number of pens with every number of erasers and count the pairs that cost `m`. It is correct, but it makes about a million pairs when `m` is 1000.

### Optimal

Once the number of pens is chosen, the erasers have no choice left: they must cost exactly the money that remains. So loop over the pens from 0 to `m // p`, find `left = m - pens * p`, and count it if `left % e` is 0. One loop is enough.

## Writing The Solution

Read the input, call `countWays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pens-and-erasers-spend-exactly-run]]

The time complexity is O(m/p) and the extra space is O(1).

Common mistake: stopping the loop one step early, which misses the case where all money goes on pens. Starting at 1 pen misses the erasers only case.

**Fix one choice and check that the rest divides.**
