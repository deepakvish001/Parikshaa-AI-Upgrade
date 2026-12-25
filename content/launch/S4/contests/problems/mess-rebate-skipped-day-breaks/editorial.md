## Problem

**Count the skipped days that lie in a break with at least k skipped days.**

```text
Input      Output
8 3        3
SSHSESSE
```

The register splits at its E days into `SSHS` and `SS`. The first part has 3 letters S and k is 3, so 3 days are refunded. The second part has 2, which is too few.

## Understand The Problem

- Only an `E` ends a break.
- An `H` is skipped over: it is not counted toward k and is never refunded.
- A break at the end of the register has no `E` after it, but it still counts.

> **Note:** Think of the register as pieces cut at every E. Each piece is decided on its own.

## Coming Up With The Solution

### Example 1: exactly enough, and one short

Take k = 2 and the register `SHSESE`. The first break has S, H, S: two skipped days, which is exactly k, so both are refunded. The second break has one S, so it gives nothing. The answer is 2.

**Why this example?** It has a holiday inside a break and a break that is one day too short.

### Brute force

For every skipped day, look both ways up to the nearest E and count the S letters between. One long break of 100000 days makes this about 10 billion steps.

### Optimal

Walk through the days once with a counter of skipped days in the current break. An S adds 1. An H changes nothing. An E closes the break: if the counter is at least k, add it to the total, then set it to 0. After the last day close the open break the same way; adding one extra E at the end of the string does this without new code.

## Writing The Solution

Read the input, call `rebateDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mess-rebate-skipped-day-breaks-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: forgetting the last break when the register does not end with an E.

**When pieces are cut by a mark, do not forget the piece after the last mark.**
