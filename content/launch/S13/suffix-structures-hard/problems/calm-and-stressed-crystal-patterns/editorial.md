## Problem

**Count the patterns that are calm in one place and stressed in another.**

```text
Input       Output
5 3         2
ababa
1 1 2 3 1
```

`ab` has strains 2 and 5, and `ba` has 3 and 4, so with limit 3 both have both verdicts. No other pattern does.

## Understand The Problem

- The verdict belongs to an occurrence, not to a pattern.
- Strains are never negative, so making an occurrence longer never makes it calm again.
- A pattern that occurs once can never count.

> **Note:** The answer can be near `n * n / 2`, so it needs 64 bits, and so does the running strain.

## Coming Up With The Solution

### Example 1: one stressed layer in the middle

Take `xxx` with strains 1, 9, 1 and limit 2. The longest calm lengths at the three ends are 1, 0, 1. For `x` the smallest is 0 and the largest is 1. Length 1 is above 0 and not above 1, so `x` counts. For `xx` the ends give 0 and 1, and length 2 is above both: always stressed.

**Why this example?** The first and the last place of `x` are both calm. Only the middle place shows the other verdict.

### Brute force

Take each substring and check all its places. There are about 5 billion substrings for 100000 layers.

### Optimal

Fix an end. Occurrences ending there are calm up to one length, `calm[end]`, found with two pointers. A pattern of length `l` has both verdicts when `l` is above the smallest `calm` over its ends and not above the largest. All patterns of one automaton state share their ends, so each state needs just these two values. They come up the link tree. Then count the lengths of the state in that range.

## Writing The Solution

Read the input, call `twoFaced`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:calm-and-stressed-crystal-patt-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: testing only the longest pattern of a state. Shorter patterns of the same state can be calm where the longest is stressed.

**Turn a verdict into a length bound per end, and the link tree does the rest.**
