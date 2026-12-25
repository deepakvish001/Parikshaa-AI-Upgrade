## Problem

**Find the first register entry that a diagonal walker cannot reach in time.**

```text
Input    Output
4        4
2 2 0
5 1 1
7 1 -1
8 4 -1
```

Entries 1 to 3 pass. Entry 4 wants `x` to move 3 in one minute, so the answer is 4.

## Understand The Problem

- He moves in every minute, so waiting is not possible.
- Only two neighbouring entries matter at a time.
- The start `(0, 0)` at minute 0 acts as entry number zero.

> **Note:** The first broken pair gives the answer, because all pairs before it can be walked one after another.

## Coming Up With The Solution

### Example 1: a square of the right colour that is still wrong

Take one entry: minute 3, square (2, 2). Each diagonal step keeps x + y even, and 4 is even, so the colour looks fine. But x changes by 1 each minute, so after 3 minutes x is odd. So x = 2 is impossible.

**Why this example?** It shows that one colour of the board is not enough here; each coordinate has its own parity.

### Brute force

Keep the set of all possible squares and move it minute by minute. With minutes up to a billion this never finishes.

### Optimal

After `d` minutes each coordinate has changed by a sum of `d` values, each +1 or -1. Such a sum lies between -d and d and has the parity of `d`. Every such value can be made, and x and y are chosen separately. So compare each entry with the one before it.

## Writing The Solution

Read the input, call `firstWrong`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-night-watch-diagonal-ste-run]]

The time complexity is O(n) and the extra space is O(1) besides the input.

Common mistake: checking only the colour x + y, or comparing each entry with the start. Also remember to move to the new entry before checking the next one.

**An invariant tells what is impossible; a walk you can build tells that the rest is possible.**
