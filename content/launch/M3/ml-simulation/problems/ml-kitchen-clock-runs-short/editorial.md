## Problem

**Repair a random walk so that it visits waiting times in proportion to a given weight.**

```text
Input              Output
1                  4 3.88597540 7.38905610 2.71828183
4 1 1 1 1
1 1 -1 0.5
0.5 0.05 0.4 0.9
```

The second proposal 7.389 has chance (7.389 / 2.718)² · e^(-4.671) = 0.069. The coin 0.05 is below it, so the walker moves there.

## Understand The Problem

- The list has one entry for every step, also for a refused one.
- The move chance is 1 whenever the ratio is 1 or more.
- `z` may be negative; then the proposal is shorter than the present wait.

> **Note:** Each fault alone already gives a wrong average, so repairing one of them is not enough.

## Coming Up With The Solution

### Example 1: one step up

Take a = 0, b = 0.5, x = 1 and y = 2. The weights alone give e^(-0.5) = 0.607. The return trip adds the factor y / x = 2, so the ratio is 1.213 and the walker surely moves. A coin of 0.7 would have been refused by the broken program.

**Why this example?** The two rules give different answers on the same coin.

### Brute force

Compute both jump densities in full at every step. It is as fast in order, and useful for checking the short formula, but it does a lot of work that cancels.

### Optimal

The log of `y` is normal around the log of `x`, so the density of landing on `y` is a bell value divided by `y`. The bell values there and back are equal, and only y / x stays. The log of the ratio is therefore (a + 1) · s · z - b · (y - x). Compare it with the log of the coin, move or stay, and write down the place either way.

## Writing The Solution

Read the input, call `walk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Dropping refused steps. A walker refuses mostly where the weight is high, so exactly the good places go missing.

**Check the way back, and count the time spent standing still.**
