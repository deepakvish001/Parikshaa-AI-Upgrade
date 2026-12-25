## Problem

**Find the one wrong entry of a list that should follow a linear rule of order at most k.**

```text
Input                              Output
2                                  9 55
1 2 3 5 8 13 21 34 50 89 144 233
```

The first half 1, 2, 3, 5, 8, 13 gives the rule 1 1. The ninth reading should be 21 + 34 = 55.

## Understand The Problem

- Only the limit `k` is given, not the order or the weights.
- The last weight is not 0, so the list can also be read backwards.
- At most one entry is wrong, so one half is always clean.

> **Note:** Two different answers would differ in at most two places. Between them some 2k places in a row agree, and this forces the lists to be equal.

## Coming Up With The Solution

### Example 1: k = 1 and the readings 1, -2, 4, 8, 16, 32

The first three readings fit the rule "times -2". Then 4 · (-2) = -8 is not 8. After writing -8 the next one, 16, fits, but 32 does not. Two misfits: the first half is not clean. Backwards the rule is "times 1/2", and the only misfit is -2, which should be 2.

**Why this example?** A wrong entry in the first half can look like a different short rule.

### Brute force

Trying all 6k places with a linear system each costs far more than 10^12 steps for k = 1000.

### Optimal

Run Berlekamp-Massey on the first 3k readings. If the rule has at most k weights and the last one is not 0, follow it through the second half, correct the first misfit, and go on. With at most one misfit the answer is found. Otherwise the first half holds the wrong entry: reverse the list and do the same.

## Writing The Solution

Read the input, call `findMistake`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-miscopied-glow-reading-run]]

The time complexity is O(k²) and the extra space is O(k).

Common mistake: accepting a rule whose last weight is 0. A wrong entry near the start is then swallowed by the starting values.

**A rule learned on one clean side checks the other side.**
