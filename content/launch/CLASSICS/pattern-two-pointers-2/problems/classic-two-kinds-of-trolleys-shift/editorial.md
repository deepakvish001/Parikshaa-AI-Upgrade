## Problem

**Decide whether the trolleys in `before` can be pushed into the places shown in `after`.**

```text
Input      Output
1          YES
R__LR__L
_RL__RL_
```

The letters in both rows read R, L, R, L. The first R goes from spot 0 to 1, the first L from 3 to 2, the second R from 4 to 5 and the second L from 7 to 6. Every move goes the allowed way.

## Understand The Problem

- `_` is an empty spot, so only letters are trolleys.
- A trolley moves one spot at a time and never jumps over another.
- Zero moves are allowed.

> **Note:** No trolley can pass another, so the order of the letters is fixed for ever.

## Coming Up With The Solution

### Example 1: one row where a letter goes the wrong way

Take `before = _R_L` and `after = R__L`. Without blanks both read R L. The R is at spot 1 before and spot 0 after. An R cannot go left, so the answer is NO.

**Why this example?** The letters agree, yet the answer is NO. It shows that the order alone is not enough.

### Brute force

Try every possible push from every row you reach. A track with many blanks has a huge number of rows, so this works only for tiny tracks.

### Optimal

Trolleys keep their order, so the first trolley of `before` is the first trolley of `after`, and so on. Use one index in each row. Skip blanks, then compare the two trolleys. The letters must be the same. An `L` needs its old spot to be at or right of its new spot, and an `R` the opposite. Both rows must run out together. When these hold, the trolleys can always be moved one after another, so the answer is YES.

## Writing The Solution

Read the input, call `canShift`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-two-kinds-of-trolleys-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: checking only that the letters match in order. The direction rule is just as important, for both kinds of trolley.

**When pieces cannot cross, match them in order and check each one alone.**
