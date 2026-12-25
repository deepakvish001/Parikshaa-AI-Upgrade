## Problem

**Choose the start of a fixed swing so that the total score inside it is largest.**

```text
Input     Output
3 0 1     9
2 0 4
0 3 5
-1 0 -2
```

The quarter turn from east to north holds loads of score 4 and 5, both ends included. The load in the west is outside, so the answer is 9.

## Understand The Problem

- `(a, b)` only gives the size of the swing; its length means nothing.
- A swing takes every load inside it, wrong ones too.
- Not swinging gives 0.

> **Note:** With negative scores the best swing need not start on a load. It may start just after a wrong one.

## Coming Up With The Solution

### Example 1: entries and exits

Let T be 90 degrees with loads at 10, 100 and 200 degrees. The load at 100 enters when the start reaches 10 and leaves just after 100. So at start 10 both first loads are inside, and at start 11 only the second one.

**Why this example?** It shows the two events of one load and the closed ends.

### Brute force

Try every start where an end of the swing touches a load, and also just after it, and add all n loads each time. That is O(n²), about two billion steps.

### Optimal

The lifted set changes only when the far edge reaches a load (entry) or the near edge passes it (exit). The entry direction is the load turned back by T: the integer vector `(x*a + y*b, y*a - x*b)`. Sort both kinds of events by angle. Compare the half plane first and then `-x/y`; for numbers this small two different directions never round to the same value. At one direction apply entries, record, apply exits, record. The first total holds the loads with directions from 0 up to but not including T.

## Writing The Solution

Read the input, call `bestSwing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crane-slew-arc-best-load-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using `atan2`. The end of the sweep is then off by a rounding error exactly when a load sits on it.

**In angle sweeps, rotate with integer multiplication and compare exactly.**
