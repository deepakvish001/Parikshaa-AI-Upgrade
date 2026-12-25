## Problem

**How do you lend the books of a slip one by one and stop at the first error that is thrown?**

```text
Input     Output
3 3 2     lent 2 | left 5
2 0 5     stopped after 1: no copy of 2 | left 4
0 0 0     fine
2 2 1 3
2 2 3 2
1 1 1
```

The first slip gives two of the seven copies, so five are left. The second slip gives book 3, then book 2 has no copy, so the loop ends after one book and four copies are left.

## Understand The Problem

- `throw` ends the function at once and carries an `Error` object to the nearest `catch`.
- The text of the error is in `e.message`.
- A book lent before the error is not taken back.

> **Note:** the slip check can throw as well, so it belongs inside the same `try`.

## Coming Up With The Solution

### Example 1: a slip that breaks halfway

Take a slip with books 4, 6 and 4, where book 6 has no copy. The counter starts at 0. Book 4 is lent and the counter becomes 1. The call for book 6 throws, so the line that adds to the counter is skipped and the rest of the loop is skipped too. The `catch` returns `stopped after 1: no copy of 6`.

**Why this example?** the second copy of book 4 is never asked for, although it was on the slip.

### Brute force

Wrap every single call in its own `try`, remember the first message in a variable and `break` out of the loop. It does the same work, but the flag and the `break` are two more things to get wrong, and a forgotten `break` keeps lending.

### Optimal

A thrown error already leaves the loop by itself. So place one `try` around the check and the loop, and count after each successful call. Declare the counter outside the block, because a `let` made inside `try` cannot be seen in `catch`. Return the failure text from `catch` and the success text after it.

## Writing The Solution

Read the input, call `lendSlip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * k) and the extra space is O(1).

Common mistake: putting the `try` inside the loop, which catches the error and then happily lends the next book.

**One `try` around a loop means the first throw ends the loop.**
