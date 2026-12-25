## Problem

**Find the expected time until a beaker is empty or has at least `N` drops, when it loses one drop or gains up to `k`.**

```text
Input   Output
4 1 2   3
1 1     4
1 2
```

The three equations give 3, 4 and 3 for 1, 2 and 3 drops.

## Understand The Problem

- A pour may go past `N`; that also ends the experiment.
- `N` is up to 10^18, but there are only `k + 1` weights.
- All answers are fractions modulo the prime.

> **Note:** Let f(y) be the answer with N - y drops. Then f(y) = 0 for y ≤ 0 and also f(N) = 0.

## Coming Up With The Solution

### Example 1: N = 3, weights 1 and 2

Here f(1) = c. The equation for 2 drops is 3c = 3 + 1·f(2) + 2·0, so f(2) = 3c - 3. The equation for 1 drop gives f(3) = 3f(2) - 3 - 2c = 7c - 12. It must be 0, so c = 12/7 and f(2) = 15/7.

**Why this example?** One unknown is enough, although there are two ends.

### Brute force

One equation for each number of drops. Even the step-by-step pass needs 10^18 steps.

### Optimal

The equation for x drops has one term below x. So it gives f(y+1) from f(y), f(y-1), ..., f(y-k), always as A + B·c. Subtract two neighbouring equations to remove the constant: now f follows one linear rule of order k + 2. The power x^y modulo the polynomial of this rule tells how f(y) is made of the first terms. Compute it for y = N, set the value to 0, and get c. Then do the same for y = N - s.

## Writing The Solution

Read the input, call `expectedMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:beaker-dries-or-overflows-run]]

The time complexity is O(q · k² · log N) and the extra space is O(k).

Common mistake: starting from the empty end. There k values are unknown, not one.

**Start a recurrence at the end where only one value is unknown.**
