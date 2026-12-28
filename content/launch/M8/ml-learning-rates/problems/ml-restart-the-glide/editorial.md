## Problem

**Tell for each asked step which round it is in and which rate it has, when every round is longer than the last by a whole factor.**

```text
Input            Output
1                0 10.000000000
10 2 4 2 0.5 5   0 6.000000000
0 2 4 8 12       1 6.000000000
                 1 4.000000000
                 2 4.000000000
```

Rounds of 4, 8 and 16 steps begin at 0, 4 and 12. Step 4 is already round 1, whose top is 2 + 8 · 0.5 = 6.

## Understand The Problem

- The first step of a round is at its top; the last step is a little above `low`.
- `mult` 1 means that all rounds are equally long.
- Asked steps come in any order.

> **Note:** The jump up helps training leave a poor valley, and the longer rounds give it time to settle afterwards.

## Coming Up With The Solution

### Example 1: rounds of 5, 15 and 45 steps

With `first` 5 and `mult` 3 the rounds begin at 0, 5, 20 and 65. Step 19 is the last step of round 1: place 14 of 15. Step 20 is place 0 of round 2, back at the top. One step changes everything.

**Why this example?** The two neighbours show why a rounding error at an edge is not a small error.

### Brute force

Take the lengths away one round after another. For growing rounds that is short. With rounds of one step and step 10^15 it would take 10^15 turns.

### Optimal

For `mult` of 2 or more at most 50 rounds begin before 10^15. Add the lengths in whole numbers to get the first step of each round and search every asked step in that sorted list. The place is the step minus the first step of its round. For `mult` 1 the quotient and the remainder are the round and the place.

## Writing The Solution

Read the input, call `glide_again`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log r) and the extra space is O(q + r).

Common mistake: Solving for the round with a logarithm. log(243) / log(3) comes out just under 5, so the first step of round 5 is put at the end of round 4 and gets the lowest rate, not the highest.

**Use whole numbers for where, and floats only for how much.**
