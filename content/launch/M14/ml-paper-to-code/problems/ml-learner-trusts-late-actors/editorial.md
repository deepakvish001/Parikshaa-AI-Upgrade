## Problem

**From steps played by an older policy, compute the corrected value targets, the advantages and the gradient on the logits.**

```text
Input           Output
1               3.00000000
3 1 2 0.5 1 1   4.00000000
0 0             4.00000000
1.0986 0        1.00000000
0 0             0.00000000
0 0             3.00000000
0 0             -0.50000000 0.50000000
0 0             0.00000000 -0.00000000
0               -1.50000000 1.50000000
1
0
1
2
0
0
0
0
2
4
1
8
```

The middle ratio is 0.5, so that step halves its own error and lets only half of the later correction pass. The targets come out as 3, 4 and 4.

## Understand The Problem

- `done` at a step means the state after it belongs to another episode.
- The two caps do different work: the first shapes what the targets aim at, the second how far corrections travel.
- The advantage is a fixed number in the loss, so no gradient flows through the targets.

> **Note:** With equal policies and caps of 1 all weights are 1, the values inside cancel in pairs, and the target is the plain return of the steps plus the last value.

## Coming Up With The Solution

### Example 1: two steps, gamma 0.5, all ratios 1

The values are 2 and 4, the boot value 6, the rewards 1 and 1. The last delta is 1 + 3 - 4 = 0 and its target 4. The first delta is 1 + 2 - 2 = 1, the carried part 0.5 · 0 = 0, the target 3. The plain return says 1 + 0.5 · 1 + 0.25 · 6 = 3 too.

**Why this example?** It checks the recursion against a sum that everyone can do by hand.

### Brute force

For each start step add all later deltas with their products. For 1500 steps that is over a million terms an actor.

### Optimal

The sum of step s is its own delta plus the discount times c times the sum of step s + 1. One backward pass gives them all, for all actors at once. Put `done` into the discount before anything else, and the next value, the carried part and the advantage are all cut in the right place. For the gradient, the derivative of the log-probability is the one-hot action minus the probabilities; the loss turns the sign.

## Writing The Solution

Read the input, call `vtrace`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T · B · K) and the extra space is O(T · B · K).

Common mistake: Cutting only the next value at the end of an episode. The corrections of the new episode then still leak into the old one.

**Put the end of the episode into the discount, then walk backwards once.**
