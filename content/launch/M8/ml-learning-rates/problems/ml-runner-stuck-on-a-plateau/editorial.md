## Problem

**Cut the learning rate when the validation loss has been stuck for more than `patience` checks, then rest before counting again.**

```text
Input                                              Output
1                                                  0.800000000000 0.800000000000 0.800000000000 0.400000000000 0.400000000000 0.400000000000 0.200000000000
7 0.8000 0.50 1 0.1000 1 0.100000                  2 4 7
1.0000 0.7000 0.6800 0.6600 0.9000 0.9000 0.9000
```

The best is 0.7, so a real improvement must be under 0.63. Two checks miss it, which is more than the patience 1, and the rate falls to 0.4 at check 4.

## Understand The Problem

- The order of the three steps matters: improve, rest, cut.
- A cut at `smallest` still starts a rest, but it is not in the list.
- `best` stays when a loss is only slightly lower.

> **Note:** The rest is there because a smaller rate needs a few checks to show its effect. Without it one plateau could bring cut after cut.

## Coming Up With The Solution

### Example 1: five laps

Rate 1, factor 0.5, patience 1, gain 0, rest 0. Losses 4, 3, 3, 3, 2. Check 3 makes `wait` 1. Check 4 makes it 2, which is more than 1: the rate is 0.5. Check 5 improves, and the rate stays 0.5.

**Why this example?** It shows that patience 1 forgives one flat check and acts at the second.

### Brute force

Remember the check where the waiting began and the check where the rest ends, and subtract. It is as fast, and a good second opinion.

### Optimal

Carry the rate, `best`, `wait` and `resting` through one pass. Each check applies the three steps in order. This is a chain, where each check needs the state left by the one before, so a plain loop is the right tool.

## Writing The Solution

Read the input, call `easier_pace`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Setting `best` to every lower loss. Then a steady fall of 4 percent a check never passes a gain of 10 percent, and the rate is cut while the model still learns.

**Compare with the last real improvement, not with yesterday.**
