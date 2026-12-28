## Problem

**Count where a road turns from up to down, from down to up, and from cup to dome, and find its sharpest place.**

```text
Input                Output
1                    1 1 2 3 -2.000000000
7 2.0
10 14 20 20 12 8 9
```

The sharpest change is −8 at reading 3, where a level step is followed by a fall of 8. With `d` = 2 its second slope is −8/4 = −2.

## Understand The Problem

- A level part belongs to the crest or dip around it; it is one crest, however long.
- The answer's place counts along `h`, and the first inner reading is 1.
- `d` changes the size of the second slope, never the counts.

> **Note:** All signs come from whole numbers, so 0 really is 0. With float heights you would need a small limit instead.

## Coming Up With The Solution

### Example 1: a small road

Heights 3, 5, 6, 6, 4 with `d` = 1. Steps: +2, +1, 0, −2. Without the 0: up, up, down, so one crest. Second differences: −1, −1, −2. All negative, no bend, the largest at place 3.

**Why this example?** The crest has a level top, and the road is one dome from end to end.

### Brute force

Press equal neighbours into one height and compare each with both sides, then walk along and remember the last sign. It is right, one reading at a time.

### Optimal

`np.diff` gives the steps, a second `np.diff` gives their changes. Drop the zeros from each, then compare every sign with the next. The largest size comes from `argmax` of the absolute values, which returns the first one on a tie.

## Writing The Solution

Read the input, call `road_shape`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Leaving the zeros in. Then a flat top is lost, and plus, zero, minus counts as two bends. Another slip is dividing by `d` only once.

**A sign change of the slope is a top or a bottom; a sign change of the second slope is a bend.**
