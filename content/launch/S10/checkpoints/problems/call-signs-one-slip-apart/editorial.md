## Problem

**Count pairs of flights whose call signs are exactly one slip apart.**

```text
Input   Output
5       8
AI12
AI21
AI1
AI13
AI12
```

The two `AI12` flights each pair with `AI21`, `AI1` and `AI13`, and `AI1` pairs with `AI13` and `AI21`. That is 8 pairs.

## Understand The Problem

- Flights are counted, not different strings, so copies multiply.
- A swap changes two positions, so it never overlaps with a single change.
- A drop changes the length, so it overlaps with neither.

> **Note:** The three kinds cannot link the same two strings twice, so you may add them up.

## Coming Up With The Solution

### Example 1: four tiny call signs

Take `AB`, `BA`, `A` and `AC`. `AB` and `BA` are a swap. `A` comes from both `AB` and `AC` by a drop, and `BA` by a drop too. `AB` and `AC` are one change. That is 5 pairs.

**Why this example?** All three slips appear, and one short string is linked to three others.

### Brute force

Check every pair of flights character by character. With 100000 flights that is about 5 billion checks, too slow.

### Optimal

Count equal strings first. For a change, put a star at position i and count pairs with the same pattern, minus pairs of equal strings. For a swap, look up the swapped string only when the first letter is smaller, so each pair is seen once. For a drop, delete one character and look it up; inside a run of equal characters delete only once, since the result is the same.

## Writing The Solution

Read the input, call `closeCalls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:call-signs-one-slip-apart-run]]

The time complexity is O(n · L · log n) and the extra space is O(n · L).

Common mistake: deleting each position of `AA` and counting `A` twice.

**Generate the neighbours of a short string instead of comparing all pairs.**
