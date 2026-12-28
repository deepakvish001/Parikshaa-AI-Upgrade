## Problem

**Repair the stopping test so that the returned scores are really as close to the true ones as promised.**

```text
Input      Output
1          4.000000 8.000000
2 2 0.50   1 0
100 0
0 100
0 100
100 0
1 0
4 5
```

Peg 1 earns 4 for ever, worth 8, and peg 0 does best by jumping there, worth 0.5 * 8 = 4.

## Understand The Problem

- The last change and the remaining error are two different numbers.
- Scores can fall as well as rise, so the change needs its absolute value.
- The levers are read from the final scores, with a small margin for ties.

> **Note:** The starter has two faults in one line of thought. Repairing only one of them still leaves wrong scores.

## Coming Up With The Solution

### Example 1: one peg, one point

Take one peg, 1 point a pull and gamma 0.9. The truth is 1 / 0.1 = 10. After 22 sweeps the score is about 9.015, and the last change was about 0.109. The later changes add 0.098, 0.089 and so on: together 0.9 / 0.1 * 0.109 = 0.985, exactly what is missing.

**Why this example?** With one peg the formula is not only a limit but the error itself.

### Brute force

Fix the levers, solve the linear equations exactly and improve the levers until they stay. It needs no stopping rule, but plain loops for 60 pegs take hundreds of thousands of steps a round.

### Optimal

One sweep shrinks the distance between two score tables at least by the factor gamma. So after a largest absolute change d, the next is at most gamma d, then gamma squared d; all of them together are at most d * gamma / (1 - gamma). Stop when this is at most `close`.

## Writing The Solution

Read the input, call `settle_scores`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(sweeps * S^2 A) and the extra space is O(S^2 A).

Common mistake: Making the test only ten or a hundred times stricter. That works until somebody plays with a gamma still closer to 1.

**Do not ask how much the last sweep moved, ask how much all the later ones still could.**
