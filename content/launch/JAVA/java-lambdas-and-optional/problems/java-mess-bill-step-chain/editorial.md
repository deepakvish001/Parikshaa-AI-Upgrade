## Problem

**How can a list of small bill changes become one function, in either order?**

```text
Input         Output
3             115 115
push add 10   steps 2
push add 5
bill 100
```

Both steps add money, so the order does not matter and both numbers are `115`.

## Understand The Problem

- The same list is used twice, once from each end.
- A list with no steps must act like "do nothing".

> **Note:** `off` stops at `0`, and `half` drops the fraction.

## Coming Up With The Solution

### Example 1: order changes the bill

Take the steps `off 20` then `add 5`, and a bill of `8`. First to last: `8` becomes `0`, then `5`. Last to first: `8` becomes `13`, then `13 - 20` stops at `0`. The answers are `5` and `0`.

**Why this example?** the same two steps give different bills when their order flips.

### Brute force

Store each step as a word and a number and write the `if` chain inside a loop, once forwards and once backwards. It works, but the whole step logic lives in the loop.

### Optimal

Make each step a lambda. `Function.identity()` returns its input, so it is the right start and also the answer for an empty list. In a loop over the list, `all.andThen(s)` puts `s` after everything so far, and `all.compose(s)` puts `s` before it. So the same loop gives both orders.

## Writing The Solution

Read the input, call `inOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * s) and the extra space is O(s).

Common mistake: mixing up `andThen` and `compose`, or testing only with additions, where both orders agree.

**`andThen` means "after me", `compose` means "before me".**
