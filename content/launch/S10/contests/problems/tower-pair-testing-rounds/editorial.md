## Problem

**Find the fewest rounds that test every pair of towers once.**

```text
Input   Output
3       3
4 2     15
6 1     0
1 3
```

4 towers give 6 pairs and 2 tests fit, so 3 rounds. 6 towers give 15 pairs and only 1 kit, so 15 rounds. 1 tower has no pair, so 0.

## Understand The Problem

- There are `n * (n - 1) / 2` tests in all.
- One round holds at most `c` tests.
- One round also holds at most `n / 2` tests, rounded down, because every test uses two different towers.

> **Note:** The answer can be near 5 * 10^17, so use a 64-bit number.

## Coming Up With The Solution

### Example 1: many kits and an odd number of towers

Take 3 towers and 10 kits. There are 3 pairs. Only 1 test fits in a round, because two tests would need 4 towers. So the answer is 3 rounds.

**Why this example?** The kits look like plenty, but the towers are the real limit.

### Brute force

Keep the set of tested pairs and search all possible rounds until every pair is done. The number of sets doubles with each new pair, so it works only for about 6 towers.

### Optimal

Let `p = min(c, n / 2)`. No plan can do more than `p` tests in a round, so it needs at least `pairs / p` rounds, rounded up. This many is also enough. All pairs can be split into groups with no shared tower, in the way round-robin games are scheduled, and tests can be moved between rounds until the rounds are nearly equal in size.

## Writing The Solution

Read the input, call `testRounds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tower-pair-testing-rounds-run]]

The time complexity is O(1) per case and the extra space is O(1).

Common mistake: dividing by `c` alone, or forgetting to round up.

**Count the work, find how much fits in one round, and check that the bound can be reached.**
