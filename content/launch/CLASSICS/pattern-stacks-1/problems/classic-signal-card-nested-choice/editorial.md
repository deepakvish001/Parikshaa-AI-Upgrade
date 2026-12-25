## Problem

**Find the character that a rule of nested choices gives.**

```text
Input       Output
F?1:T?4:5   4
```

The first sensor is false, so the rule is worth its part after `:`. That part is `T?4:5`, a true choice, so the answer is 4.

## Understand The Problem

- A letter is a sensor only when `?` comes right after it. Otherwise it is an answer.
- Each `:` belongs to the nearest `?` before it that has no `:` yet.
- The value is always one character.

> **Note:** Grouping from right to left means that the choice written last is complete first.

## Coming Up With The Solution

### Example 1: a nested true branch

Take `F?T?1:2:7`. From the end we read 7, `:`, 2, `:`, 1, `?`. Then `T` finds `?` on top and picks 1. Next comes `?`, and then `F` picks the other side, 7.

**Why this example?** The first `:` after the outer `?` belongs to the inner choice, so jumping to it gives a wrong answer.

### Brute force

Find the last `?`. Its two branches are single characters, so replace the five characters by the answer. Each step rebuilds the string, so this is quadratic.

### Optimal

Read the string from the end and push characters on a stack. When the top is `?`, the current letter is a sensor. Pop `?`, the true value, `:` and the false value, and push the chosen one. The last item left is the answer.

## Writing The Solution

Read the input, call `readCard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-signal-card-nested-cho-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: cutting the branches at the first `:` instead of the matching one.

**Right-grouped expressions are easy to solve from the right end.**
