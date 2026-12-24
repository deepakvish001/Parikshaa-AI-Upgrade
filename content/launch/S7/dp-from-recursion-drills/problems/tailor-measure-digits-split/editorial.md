## Problem

**Count the ways to cut a digit string into numbers from lo to hi with no leading zero.**

```text
Input   Output
2535    2
3 60
```

In 2535 with range 3 to 60, the pieces 25 and 35 work, and so do 25, 3 and 5.

## Understand The Problem

- A measurement has at most 3 digits because hi is at most 999.
- A piece that starts with 0 is not a measurement.
- The count can be 0, and it can be very large.

> **Note:** State: the length of the prefix. Transition: the last piece has 1, 2 or 3 digits. Base case: the empty prefix has one way.

## Coming Up With The Solution

### Example 1: a short line with a zero

Take the line 3105 with range 1 to 20. The first digit 3 gives 1 way. For 31, only 3 and 1 works. For 310, only 3 and 10 works, because a lone 0 is not allowed. For 3105 only 3, 10, 5 works, so the answer is 1.

**Why this example?** The zero forces the digit before it to join it, which is where careless code goes wrong.

### Brute force

Try every first piece and solve the rest again each time. A line of 100000 digits has an astronomically large number of cuts.

### Optimal

Let ways[i] be the number of ways to cut the first i digits. The last piece is the final 1, 2 or 3 digits of that prefix. If the piece does not start with 0 and lies from lo to hi, add the ways of the shorter prefix before it. Set ways[0] to 1. Only the last three entries are read, so three variables can replace the array.

## Writing The Solution

Read the input, call `splitWays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tailor-measure-digits-split-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: allowing a leading zero, or forgetting the modulus until the number overflows.

**For splitting a string, ask what the last piece can be.**
