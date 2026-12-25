## Problem

**How do you read the inside of a chit from right to left, jumping k characters at a time?**

```text
Input     Output
*abcde*   eca
2
```

The inside of `*abcde*` is `abcde`. With `k = 2` we take the last letter `e`, jump two places to `c`, and two more to `a`.

## Understand The Problem

- The first and last characters are never part of the message.
- Counting always begins at the rightmost inside character, not at the decoration and not at the left end.

> **Note:** when the inside length does not fit k, starting from the left gives different letters.

## Coming Up With The Solution

### Example 1: a chit with eight inside letters

Take `#abcdefgh#` with `k = 3`. The inside is `abcdefgh`. Start at `h`. Jump three places left to `e`, then three more to `b`. Another jump would leave the inside, so we stop. The message is `heb`. If we had started from the left, we would have picked `a`, `d`, `g`, which is wrong.

**Why this example?** it shows that the starting end matters.

### Brute force

Keep an index at the second last position. While it is at least 1, add that character and subtract k. This works well for these sizes, but it needs a loop and careful limits.

### Optimal

A slice `s[start:stop:step]` does this in one line. Position `-2` is the second last character. A negative step moves left. The stop value `0` is not included, so the first decoration stays out. With only two characters the slice is empty, which is what we need. The time grows with the length of the chit.

## Writing The Solution

Read the input, call `read_chit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: writing `s[::-k][1:-1]`, which counts from the decoration itself.

**In a slice, set where you start, where you stop and how you step, in that order.**
