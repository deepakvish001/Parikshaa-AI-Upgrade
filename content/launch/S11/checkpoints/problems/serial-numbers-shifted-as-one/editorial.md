## Problem

**Count the blocks of the log that equal the roster, in any order, after adding one common number.**

```text
Input           Output
3 7             3 1
4 4 6
7 9 7 7 5 3 3
```

Starts 1 and 2 give the roster plus 3, and start 5 gives the roster minus 1. The other two blocks match for no `d`.

## Understand The Problem

- The order inside a block does not matter, but how often each value appears does.
- One `d` is used for the whole block, and it can be negative.
- Blocks may overlap.

> **Note:** Equal sums, or even equal sums of squares, do not prove that two groups are the same.

## Coming Up With The Solution

### Example 1: a shift downward

Take the roster `6 8 8` and the block `3 5 5`. The roster sum is 22 and the block sum is 13. The difference is -9, so `d = -3`. Adding -3 to the roster gives `3 5 5`, which matches. A block `4 4 5` has the same sum but is not a match.

**Why this example?** The sum only fixes `d`; it cannot decide the match by itself.

### Brute force

Sort each block and compare it with the sorted roster. With about 30000 blocks of 30000 entries this is over 10^10 steps.

### Optimal

If a block matches, its sum is the roster sum plus `m·d`, so `d` is known, and must be a whole number. Pick a random `z` and a large prime, and give every multiset the fingerprint `z^v` summed over its values. The fingerprint of the roster plus `d` is the roster's fingerprint times `z^d`. For a negative `d`, multiply the block's side by `z^-d` instead. The block fingerprint and sum change by one entry in and one out. Two different multisets rarely share the value for a random `z`; use two values of `z` to make that negligible.

## Writing The Solution

Read the input, call `hiddenRoster`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:serial-numbers-shifted-as-one-run]]

The time complexity is O(n + V), V is the largest value and the extra space is O(n + V).

Common mistake: Comparing only sums, sums of squares, or smallest and largest values, all of which other multisets can copy.

**A random fingerprint compares multisets in one step, and a shift becomes a multiplication.**
