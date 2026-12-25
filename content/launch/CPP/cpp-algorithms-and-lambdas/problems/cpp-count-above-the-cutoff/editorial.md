## Problem

**How do you make a test that keeps the cutoff it was born with, and count the marks that pass it?**

```text
Input         Output
4 3 30        2
40 30 50 10
B 35
M
A 1
```

The board is changed to 35 before the checker is made. Of 40, 30, 50 and 10 only 40 and 50 are greater.

## Understand The Problem

- `B x` changes only the board.
- `M` freezes the current number into a new checker.
- `A i` counts marks strictly above the number inside checker `i`.

> **Note:** an old checker never changes.

## Coming Up With The Solution

### Example 1: the board moves after the checker

The board shows 2 and the marks are 1, 2, 9. `M` makes checker 1. Then `B 8` changes the board. `A 1` still compares with 2, so only 9 passes and the answer is 1. A checker that read the board now would compare with 8 and happen to give 1 too, but for the mark 5 it would differ.

**Why this example?** it separates the time of making from the time of asking.

### Brute force

Keep a list with the board number of every checker and loop over all marks for each question. It is correct; a lambda does the remembering for you.

### Optimal

A lambda is an object. What you write in the square brackets becomes data inside it. `[cutoff]` stores a copy of `cutoff` at the moment the lambda is created. `[&board]` stores only a way back to `board`, so it sees every later change. Copy the number into a local variable, capture that by value and return the lambda. The return type is `auto` because a lambda's type has no name. For counting, `count_if` calls your test on every mark and counts the true answers.

## Writing The Solution

Read the input, call `makeAboveTest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(q).

Common mistake: capturing by reference because it looks cheaper; all old checkers then follow the board.

**Capture by value when the lambda must remember, by reference when it must watch.**
