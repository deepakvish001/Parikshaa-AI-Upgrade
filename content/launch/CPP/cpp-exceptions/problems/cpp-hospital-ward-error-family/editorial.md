## Problem

**Which family of errors and which `admit` keep the ward's numbers right?**

```text
Input     Output
2 5 1 3   admitted 1 2 1
A 3 0     call donor 1 1 2 1
A 2 1     admitted 0 0 1
A 2 0
```

Three ordinary units admit the first patient. The second asks for 2 rare units with 1 in stock, so 1 is missing and the bed count stays 1. The third patient gets the last bed.

## Understand The Problem

- The order of the checks decides the message.
- A failed admit changes nothing.

> **Note:** the program catches `RareBlood` before `NoBlood`, the child before the parent.

## Coming Up With The Solution

### Example 1: a rare shortage

Take 1 bed, 0 ordinary and 2 rare units, and a request for 5 rare units. The bed goes to 0, the stock is short by 3, so `RareBlood(3)` is thrown. The handler for `NoBlood` matches it, because a `RareBlood` is a `NoBlood`. The bed goes back to 1 and the same object flies on. The program prints `call donor 3`.

**Why this example?** one handler serves both shortages and the type is not lost.

### Brute force

Check everything before touching the ward and throw from many places. It works for one resource, but when steps can fail inside other calls you cannot check ahead, and you must undo and rethrow.

### Optimal

Derive `WardError` from `runtime_error`, `NoBed` and `NoBlood` from it, and `RareBlood` from `NoBlood`. In `admit`, reject bad requests, then missing beds, then take the bed. Wrap the blood step in `try`. On `const NoBlood&`, return the bed and write `throw;`. The stock is only reduced after the check.

## Writing The Solution

Read the input, call `admit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: writing `throw e;`, which makes a new `NoBlood` and loses the rare one.

**Undo your own part, then `throw;` and let the caller decide.**
