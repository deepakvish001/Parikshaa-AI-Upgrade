## Problem

**Find the smallest fee per flight that leaves no round trip below zero.**

```text
Input     Output
3 3       20
1 2 -40
2 3 10
3 1 -30
```

The only loop has 3 flights and totals -60. Each unit of fee adds 3, so 20 units are needed.

## Understand The Problem

- The fee is added once for every flight taken, so it counts more on long loops.
- What matters is total divided by number of flights, not the total alone.
- Flights that lie on no loop never matter.

> **Note:** We need not find the worst loop. We only need to answer yes or no for a given fee.

## Coming Up With The Solution

### Example 1: two loops of different lengths

Take a loop of 2 flights totalling -6 and a loop of 6 flights totalling -12. The first needs a fee of 3 and the second only 2, so the answer is 3 although the second total is lower.

**Why this example?** It shows why sorting loops by total is wrong.

### Brute force

List all loops, find for each the fee it needs, and keep the largest. The number of loops explodes, so it only checks tiny networks.

### Optimal

Raising the fee never creates a paying loop, so the answer splits "too small" from "enough". Binary search between 0 and the largest cashback, which surely works. To test a fee, give every airport 0 and relax all flights with the fee added, n passes. If the n-th pass still changes something, a paying loop remains. That is about 14 tests of at most 200 passes over 1000 flights.

## Writing The Solution

Read the input, call `smallestFee`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smallest-fee-stops-money-loops-run]]

The time complexity is O(n · m · log W) and the extra space is O(n + m).

Common mistake: trying fees one by one from 0, or setting only airport 1 to zero and missing loops elsewhere.

**When a yes or no check is monotone, search for the boundary instead of computing it directly.**
