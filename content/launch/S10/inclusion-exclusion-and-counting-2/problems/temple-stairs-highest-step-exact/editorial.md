## Problem

**Count walks from step a to step b in n minutes whose highest step is exactly h.**

```text
Input     Output
6 1 1 3   5
```

There are 13 walks that stay in 0..3 and 8 that stay in 0..2. The difference, 5, is the answer.

## Understand The Problem

- The ground is a wall below, and h is a wall above.
- "Highest step exactly h" is "at most h" minus "at most h - 1".
- A walk needs n + b - a to be even.

> **Note:** A table over minutes and steps has 10^12 cells at the limits, so we need a formula.

## Coming Up With The Solution

### Example 1: walks from the ground and back with a low roof

Take 4 minutes from 0 back to 0. With roof 1 there is one walk: up, down, up, down. With roof 2 there are two: also up, up, down, down. So exactly 2 has 2 - 1 = 1 walk.

**Why this example?** It shows the subtraction on a case you can draw.

### Brute force

Keep the number of walks on every step for every minute. That is O(n · h), about 10^12.

### Optimal

Without walls the number of walks with net change d is C(n, (n + d) / 2). A walk that touches -1 is reflected there and becomes a walk to the mirror end. The same holds for H + 1. Using both walls again and again gives images that repeat every 2(H + 2). In terms of j = number of up moves this is a step of H + 2: add all C(n, j) with j = (n + b - a) / 2 mod (H + 2) and subtract those with j = (n + a + b + 2) / 2. One row of binomials costs O(n), and each sum is n / (H + 2) terms. Do it for h and h - 1, and treat a limit below a or b as 0.

## Writing The Solution

Read the input, call `countClimbs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:temple-stairs-highest-step-exa-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: reflecting once in each wall only.

**Two walls mean a repeating set of mirror images.**
