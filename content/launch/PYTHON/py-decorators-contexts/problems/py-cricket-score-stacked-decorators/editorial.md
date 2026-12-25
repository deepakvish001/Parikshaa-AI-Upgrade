## Problem

**Which two decorators give the right score and log in any stacking order?**

```text
Input   Output
2       in P, in F, bat 12, out F 7, out P 14
PF 12   in F, in P, bat 12, out P 24, out F 19
FP 12   total 33
```

In `PF`, powerplay is on top, so it is entered first. The penalty turns `12` into `7`, then powerplay doubles it to `14`. In `FP` the doubling happens first, `24`, and the penalty leaves `19`. The total is `33`.

## Understand The Problem

- The word lists the decorators from top to bottom.
- Each decorator changes the returned value, not the runs that go in.

> **Note:** the same decorator may appear several times in one word.

## Coming Up With The Solution

### Example 1: a short over

Take the word `FP` with `3` runs. The penalty wrapper logs `in F` and calls what is below it, the powerplay wrapper. That logs `in P` and calls `bat`, which returns `3`. Powerplay makes it `6` and logs `out P 6`. Back in the penalty wrapper, `6 - 5 = 1`, so it logs `out F 1`.

**Why this example?** the other order would give zero first and then double the zero.

### Brute force

Read the word and compute the score by hand, going from the last letter to the first. It works for two rules, but then the rules are tangled with the program instead of being separate decorators.

### Optimal

A stack of decorators is nested calls: `@powerplay` above `@penalty` means `powerplay(penalty(bat))`. So each decorator only needs to know its own step: log, call `fn` once, change the result, log, return. The order of entering and leaving comes out by itself. One over costs one call per letter.

## Writing The Solution

Read the input, call `powerplay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * L) and the extra space is O(L).

Common mistake: changing `runs` before the call, which turns the order around, or letting the penalty go below zero.

**Top goes in first and comes out last.**
