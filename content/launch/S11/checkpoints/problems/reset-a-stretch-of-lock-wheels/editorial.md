## Problem

**For each block of wheels, find the fewest ±1 block turns that make all of them 0 modulo k.**

```text
Input    Output
3 2 10   5
3 5 2    5
1 3
2 2
```

For the block 3 5 2 the differences are 3, 2, −3, −2. Their sizes add to 10, and one turn fixes 2 units, so 5 turns.

## Understand The Problem

- A turn may go forward or backward.
- Numbers wrap around, so there are several ways to reach 0.
- Questions do not change the wheels.

> **Note:** With 0 before and after the block, m wheels give m + 1 differences whose total is 0.

## Coming Up With The Solution

### Example 1: two wheels near both ends

Take k = 10 and wheels 1 9. The differences are 1, 8, −9, with remainders 1, 8, 1 and total 10, so t = 1. The largest, 8, becomes −2. The sum of the others is 2.

**Why this example?** It shows that one difference may take the long way so that the total is 0.

### Brute force

For every question try the full rounds of each wheel by a small DP. That is 2.5·10^9 wheel visits.

### Optimal

One turn adds 1 to a difference and takes 1 from another. So we pick e ≡ difference (mod k) with total 0 and least sum of sizes, halved. Start with remainders in [0, k), total t·k, and take k from the t largest. The answer is the sum of the rest. Inner differences of a block are a range of one fixed array, so a persistent segment tree over values gives the sum of the c smallest. The two end differences are added by trying 0, 1 or 2 of them.

## Writing The Solution

Read the input, call `fewestTurns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:reset-a-stretch-of-lock-wheels-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: rounding each difference to its shorter side alone, which breaks the total.

**Block operations become pairs on differences; modulo adds a choice that the total decides.**
