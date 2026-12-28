## Problem

**How many coins follow a stop at each stall, averaged over first visits and over all visits?**

```text
Input     Output
1         7.000000 6.000000 0.000000
3 1 0.5   7.500000 6.000000 0.000000
3
0 1 0
4 2 8
```

Stall 0 is seen twice, with returns 7 and 8, so its first-visit value is 7 and its every-visit value is 7.5.

## Understand The Problem

- The coins of a stop belong to the return of that same stop.
- A walk that misses a stall adds nothing to its sum and nothing to its count.
- Two stops in a row at one stall are two visits.

> **Note:** No rule of the fair is known here. The values come only from walks that were finished, which is why the end of the walk must be seen before anything is learnt.

## Coming Up With The Solution

### Example 1: two walks with gamma 0.5

Walk 1 is A, A with coins 4, 2: the returns are 5 and 2. Walk 2 is B, A with coins 0, 6: the returns are 3 and 6. First-visit A is (5 + 6) / 2 = 5.5. Every-visit A is (5 + 2 + 6) / 3 = 4.333333. B is 3 in both.

**Why this example?** Walk 1 has two visits and walk 2 has one, so an average of walk averages, 4.75, would be a different number.

### Brute force

For each stop add up all later coins again. A walk of 60,000 stops needs about 1.8 billion additions.

### Optimal

The return of a stop is its coins plus `gamma` times the return of the next stop. One pass from the end gives every return. Then each return goes into the sum and the count of its stall, and the first position of each stall in the walk is used once more for the first-visit sum.

## Writing The Solution

Read the input, call `visit_values`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total stops) and the extra space is O(S + L).

Common mistake: Reading backwards and keeping the first time a stall shows up. That is the last visit of the walk, not the first.

**Work out returns from the end, then only the counting differs.**
