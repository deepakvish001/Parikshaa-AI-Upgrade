## Problem

**Count the orders in which the pattern appears exactly k times.**

```text
Input   Output
4 1     5
LL
```

With 4 places and pattern LL, the five orders LLRL, LLRR, RLLR, LRLL and RRLL have exactly one LL.

## Understand The Problem

- Each place is `L` or `R`.
- Appearances are counted by their starting place, so they may overlap.
- The count is taken modulo 1000000007.

> **Note:** The order so far matters only through how much of the pattern its ending already spells.

## Coming Up With The Solution

### Example 1: keeping part of a match

Take pattern LLR. After writing LL the matched length is 2. Another L does not reset it: the last two letters are still LL, so the length stays 2. An R then completes the pattern.

**Why this example?** It shows that a wrong letter need not throw the match away.

### Brute force

Write all 2 to the power n orders and search each. With 1000 places this is impossible.

### Optimal

A state is the matched length `s`, from 0 to m-1, and the times found. For each `s` and letter, form `p[:s]` plus the letter. It is an appearance if it equals `p`. The new length is the longest ending, shorter than m, that is a start of `p`. Then move the counts from place to place, dropping those above `k`. Add the values with exactly `k`.

## Writing The Solution

Read the input, call `countOrders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:batting-order-pattern-exactly-run]]

The time complexity is O(n · m · k) and the extra space is O(m · k).

Common mistake: going back to length 0 after a full match, which loses overlapping appearances.

**Turn a pattern into a machine, and count walks on the machine.**
