## Problem

**Which open record and which closed book keep a score that only valid slips can change?**

```text
Input   Output
2 4     1 4 1 4 0
4 0     1 6 1 1 1
1 1     0 6 1 1 1
9 0     1 12 2 6 0
6 0
```

The first slip adds 4. The wide adds its 1 run plus 1 and no ball. The slip with 9 is refused. The six fills the second legal ball.

## Understand The Problem

- `Ball` is plain data that the program edits freely.
- `ScoreBook` stores its own values, so later scribbles on a slip do not reach it.

> **Note:** once `limit` legal balls are in, even a wide is refused.

## Coming Up With The Solution

### Example 1: a refused slip in the middle

A book with limit 3 takes `2 0`: runs 2, balls 1. Then `0 1`: runs 3, balls still 1. Then `-4 0`: refused, so runs 3, balls 1 and `last()` is still `0 1`.

**Why this example?** it shows that a refusal leaves all three values as they were.

### Brute force

Store every accepted slip in a vector and recount the totals after each one. With 1000 slips that is about half a million steps: it works but does needless work.

### Optimal

Declare `struct Ball` with two members and nothing else, so braces can fill it. In `class ScoreBook` keep the limit, the totals and `last_` private. `record` tests all conditions before changing anything, and assigns `last_ = b`, which copies the values. `last()` returns by value, so the caller gets a copy.

## Writing The Solution

Make one `ScoreBook`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: saving the slip as the last one before checking it.

**Use an open struct for plain data and a class for data with rules.**
