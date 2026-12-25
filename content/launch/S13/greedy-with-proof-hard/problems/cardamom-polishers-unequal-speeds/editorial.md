## Problem

**Share `T` hours of machines with different speeds among lots, and earn the most.**

```text
Input   Output
4 2 2   34
1 3
4 4
3 5
3 1
2 3
```

One lot can get at most 3 * 2 = 6 kg, and all lots 8 kg. The lots of 5 and 4 rupees get 3 and 4 kg. One kilogram is left for the lot of 3 rupees: 15 + 16 + 3 = 34.

## Understand The Problem

- A lot cannot be on two machines at the same moment.
- Moving a lot is free, also in the middle of an hour.
- A lot may stay unfinished.

> **Note:** The answer needs only the amounts, not the plan of the machines.

## Coming Up With The Solution

### Example 1: the dear lot on the slow machine

Speeds 2 and 1, `T = 1`. Lot A has 1 kg at 3 rupees, lot B has 2 kg at 2 rupees. One lot can get 2 kg and two lots 3 kg. So A gets 1 and B gets 2, and the earning is 3 + 4 = 7. In the plan, B is on the fast machine all the time, and A on the slow one.

**Why this example?** With the dearest lot on the fastest machine, B gets only 1.5 kg, and the earning is 6.

### Brute force

A linear program for the hours of each lot on each machine is right, but it has 3 million unknowns.

### Optimal

Any `k` lots use at most `k` machines at a time, so together they get at most `T` times the `k` largest speeds. The other way round, if all these limits hold, a plan exists: always give the fastest machines to the lots with the most work left, and let equal lots share. Limits of this form are a polymatroid, and there the greedy from the dearest lot down is best. A new lot can get the smallest value of `limit[k]` minus the `k - 1` largest amounts so far. For `k` above `m` only the total matters.

## Writing The Solution

Read the input, call `bestValue`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cardamom-polishers-unequal-spe-run]]

The time complexity is O(n log n + n · m) and the extra space is O(n + m).

Common mistake: Checking only one lot alone and all lots together.

**Find which amounts are possible, and forget the clock.**
