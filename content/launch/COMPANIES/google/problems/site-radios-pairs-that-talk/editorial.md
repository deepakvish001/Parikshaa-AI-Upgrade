## Problem

**Count the pairs of radios that reach each other and are at least `d` apart.**

```text
Input   Output
5 2     3
7 5
1 6
3 2
4 9
7 0
```

Sorted positions are 1, 3, 4, 7, 7 with reaches 6, 2, 9, 5, 0. The pairs 1 with 3, 1 with 4 and 4 with 7 (reach 5) pass all three checks. The radio with reach 0 never counts, so the answer is 3.

## Understand The Problem

- Both reaches must cover the gap, so the smaller reach decides.
- A gap below `d` never counts, even when both reaches are large.
- Radios may share a position and come in any order.

> **Note:** With 150000 radios there can be more than 11 billion pairs, so they cannot be visited one by one.

## Coming Up With The Solution

### Example 1: one short reach in the middle

Take d = 3 and radios at 0, 5 and 8 with reaches 8, 4 and 9. The pair 0 and 5 has gap 5, but reach 4 is too short. The pair 0 and 8 has gap 8, within 8 and 9, so it counts. The pair 5 and 8 has gap 3, within 4 and 9, and not below d, so it counts. The answer is 2.

**Why this example?** It shows that a far pair can talk while a nearer one cannot, so no simple window of neighbours is enough.

### Brute force

Check all pairs. That is more than 11 billion checks, too slow even for a very tight loop.

### Optimal

Sort by position and count each pair at its right radio `j`. The left partner `i` must satisfy three things: its position is at least `x[j] − r[j]`, at most `x[j] − d`, and `x[i] + r[i]` is at least `x[j]`. The last two depend on time in a sweep from left to right. A radio is switched on once it is `d` behind, and off once the sweep passes `x[i] + r[i]`. Radios with reach below `d` are never switched on. A Fenwick tree over the sorted places holds the switched-on radios, and one range count gives the partners of `j`. Each radio is added and removed once.

## Writing The Solution

Read the input, call `countPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:site-radios-pairs-that-talk-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Checking only one reach, or using `<` where the reach or the gap is exactly reached.

**A condition that ends at some point of a sweep is an add and a later remove.**
