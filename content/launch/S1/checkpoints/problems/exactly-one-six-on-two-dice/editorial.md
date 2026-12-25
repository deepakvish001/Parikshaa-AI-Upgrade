## Problem

**Say whether a throw of two dice wins a star.**

```text
Input   Output
6 2     STAR
```

The dice show 6 and 2. Exactly one of them is 6, so the answer is STAR.

## Understand The Problem

- `a` and `b` are the two faces.
- There are two separate ways to win, and one is enough.
- Two sixes give neither way.

> **Note:** Read "exactly one" with care. It is not the same as "at least one".

## Coming Up With The Solution

### Example 1: a few throws

With 3 and 4, no die is six, but the sum is 7, so STAR. With 6 and 6 both are six and the sum is 12, so NO. With 2 and 3 there is no six and the sum is 5, so NO.

**Why this example?** The throws show one win by the sum and two ways to lose.

### Brute force

Put the two values in a list, count the sixes, and check for a count of 1 or a sum of 7. It is correct and short, but hides the logic.

### Optimal

Make two boolean values, one for each die: is it a six? They are different only when exactly one die is six. Join that with the sum test using `or`. Print STAR when the whole condition is true and NO otherwise.

## Writing The Solution

Read the input, call `isLucky`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:exactly-one-six-on-two-dice-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: writing `a == 6 or b == 6`, which also accepts two sixes.

**Exactly one means the two truth values differ.**
