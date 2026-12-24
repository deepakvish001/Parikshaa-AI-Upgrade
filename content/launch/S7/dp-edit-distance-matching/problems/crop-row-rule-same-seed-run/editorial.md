## Problem

**Decide whether the plan covers the whole row when each star takes only one kind of crop.**

```text
Input     Output
a*b?*     YES
aaabcdd
```

The plan takes `a`, then the star takes the next `aa`, then `b`, any one plant `c`, and the last star takes `dd`. So the answer is `YES`.

## Understand The Problem

- A star can be empty.
- Inside one star, all plants are equal.
- Two stars side by side may use two crops.

> **Note:** The ordinary rule, where a star takes anything, gives wrong answers here.

## Coming Up With The Solution

### Example 1: two stars for two crops

Take plan `**x` and row `ppqx`. The first star takes `pp`, the second takes `q`, and then `x` matches. With only `*x` the single star would need `p` and `q` together, so the answer would be `NO`.

**Why this example?** It shows that the number of stars limits the number of crops they can cover.

### Brute force

For each star try every length of equal plants, then solve the rest. With several stars and 1000 equal plants this explodes.

### Optimal

Go through the plan one mark at a time and keep which beginnings of the row are covered. A letter or `?` moves forward by one. A star keeps every covered place, and also runs forward: a run starts after a covered place and grows only while the next plant equals the one before.

## Writing The Solution

Read the input, call `followsPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crop-row-rule-same-seed-run-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: letting the run continue across a change of crop.

**If a star has a condition on what it eats, the table needs to know that it is eating.**
