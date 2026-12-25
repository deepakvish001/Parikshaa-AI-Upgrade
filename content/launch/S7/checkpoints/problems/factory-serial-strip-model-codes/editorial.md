## Problem

**Count the ways to cut the strip into codes from 1 to top.**

```text
Input   Output
25      8
12125
```

With top 25, the strip 12125 can be cut in 8 ways, because 12, 21 and 25 are all valid codes.

## Understand The Problem

- Every digit belongs to exactly one code.
- A code never starts with 0.
- A code is at most `top`.

> **Note:** A 0 can only be the second or third digit of a code, never its first.

## Coming Up With The Solution

### Example 1: a short strip with a zero

Take top 30 and the strip 2103. The reading 2, 10, 3 works and so does 21 followed by 03, but 03 starts with zero and is refused. The reading 2, 1, 03 is refused too. So only 2, 10, 3 remains, which gives 1.

**Why this example?** The zero removes most cuts and shows the leading zero rule.

### Brute force

Recurse from the start: try a first code of 1, 2 or 3 digits and count the rest. It repeats the same suffixes and grows exponentially.

### Optimal

Remember the answer for each position, which turns the recursion into a table. Let ways(i) count readings of the first i digits. The last code has length 1, 2 or 3; if it is allowed, add ways(i - length). ways(0) is 1. Since only three earlier values are read, keep three variables instead of the array.

## Writing The Solution

Read the input, call `countReadings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:factory-serial-strip-model-cod-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: treating a piece such as 05 as the code 5.

**Recursion, then memo, then table, then only the values you still need.**
