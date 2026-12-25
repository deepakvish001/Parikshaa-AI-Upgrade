## Problem

**How do you add your own context to an error at every level without losing the first reason?**

```text
Input                    Output
3                        agra > pune : ArithmeticException
3 agra 5 pune 0 kota 7   sent
2 delhi 4 surat 2        patna : NumberFormatException
1 patna lost
```

The first letter gets through agra, then pune divides by zero. Pune wraps it, agra wraps that again, so the report reads agra, pune and the arithmetic error.

## Understand The Problem

- Every office on the way adds one `DeliveryException`, also the one where the error happened.
- The path is read from the top of the chain to the bottom.

> **Note:** offices after the failing one do not appear.

## Coming Up With The Solution

### Example 1: a word at the second office

Take offices `a` with code 2 and `b` with code `q`. `a` divides and calls `b`. Parsing `q` throws `NumberFormatException`; `b` wraps it. That wrapped exception leaves the call inside `a`'s `try`, so `a` wraps it once more. Walking down gives `a`, then `b`, then the number error: `a > b : NumberFormatException`.

**Why this example?** it has two wrappers, so reading only one cause is not enough.

### Brute force

Build a path string and pass it along, then print it where the error happens. That works for printing, but the caller gets no exception object to act on, and the stack of reasons is gone.

### Optimal

`Exception` has a constructor `(String message, Throwable cause)`. Call it from your class. Each level puts its own work and the deeper call in one `try`, catches anything, and throws a new `DeliveryException` around it. To report, follow `getCause()` while the object is still a `DeliveryException`. The first object that is not one is the real reason.

## Writing The Solution

Read the input, call `deliver`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total offices) and the extra space is O(k).

Common mistake: throwing a new exception with only a message, which drops the original error for ever.

**When you wrap an error, always hand over the old one as the cause.**
