## Problem

**Count the ways to cut the digits into numbers that all lie from lo to hi.**

```text
Input   Output
1 30    5
1213
```

From 1 to 30 the slip 1213 can be cut in five ways. 1|2|1|3 uses single digits, and 12, 21 and 13 may each be one piece. 121 and 213 are too big.

## Understand The Problem

- `s` is the slip and cannot be reordered.
- A piece may not start with `0`.
- The count is taken modulo `1000000007`.

> **Note:** A piece can be at most 10 digits long, because hi is at most 10^9.

## Coming Up With The Solution

### Example 1: a slip with a zero in the middle

Take s = 1203 and the range 1 to 30. ways[0] = 1. After `1` there is 1 way. After `12` there are 2 ways: 1|2 and 12. After `120`, only the piece 20 ends here, so ways is ways[1] = 1. After `1203`, the piece 3 adds 1, and 03 is refused. The answer is 1.

**Why this example?** The zero shows that a piece cannot start with it, yet it can end a number like 20.

### Brute force

Try every possible first piece and count the rest. A slip of ones has about 2^n cuts, so 100000 digits are impossible.

### Optimal

Only the last piece matters. If it is `s[j..i-1]`, the digits before it can be cut in `ways[j]` ways. So `ways[i]` is the sum over the good `j`. Walk back from `i` at most 10 digits, adding each digit times its power of ten. Start with `ways[0] = 1`.

## Writing The Solution

Read the input, call `countReadings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:measurement-slip-digits-back-run]]

The time complexity is O(10 n) and the extra space is O(n).

Common mistake: checking only the value and not the first digit, so that 07 counts as 7.

**To count splits, ask what the last piece was.**
