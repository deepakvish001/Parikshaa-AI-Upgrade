## Problem

**Repair the board so that a run with a loss that is not a number is called blown, at the right step.**

```text
Input               Output
1                   ok 0
4 5 100 2 0.25      blown 3
4 3 2 1.5 1         spiky 3
4 3.5 nan nan nan   flat 0
2 1 3 0.5 0.25
4 3.75 4 3.5 3.75
```

Run 2 has the losses 4 and 3.5 and then only `nan`. Its first bad step is 3, so the answer is `blown 3`; the board as found prints `ok 0`.

## Understand The Problem

- The names are tried in order, and the first one that fits is final.
- A single `nan` is enough, also when the run seems healthy later.
- Flat and ok runs have step 0.

> **Note:** This slip lives in real tools too: an alarm that asks "is it too high?" stays silent when there is no number at all.

## Coming Up With The Solution

### Example 1: three short runs

The limit is 10. Run A has 5, 4, 12: the last loss is over the limit, so it is `blown 3`. Run B has 5, nan, 3. The maximum is nan, and `nan > 10` is false. Asking `loss <= 10` gives yes, no, yes: the first no is at step 2, so it is `blown 2`.

**Why this example?** It puts the case that works beside the case that does not.

### Brute force

Read each run step by step, once per name, and stop at the first name that fits. The work is about the same; it only gives up the speed of whole arrays.

### Optimal

Comparisons with `nan` are all false, so no test of the form "is it bad" can see it. Turn the question around: mark every loss for which `loss <= limit` is not true. The marks catch `inf`, large values and `nan` together. A run with a mark is blown, and `argmax` over its marks gives the first step.

## Writing The Solution

Read the input, call `read_board`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r · n) and the extra space is O(r · n).

Common mistake: Repairing the name only. If the step is still looked up with `loss > limit`, a run with `nan` gets step 1.

**Ask whether a value is fine, never whether it is bad.**
