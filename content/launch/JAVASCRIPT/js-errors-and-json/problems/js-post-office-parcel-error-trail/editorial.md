## Problem

**How do you add the place of failure to an expected error, let bugs pass untouched, and read the whole trail afterwards?**

```text
Input                              Output
3                                  ok done
2 2 ok done - sort ship            lost sort failed <- load failed <- flood
3 2 route flood - sort load ship   bug oops
1 1 bug oops - scan
```

In sample 1 the second parcel fails at counter 2. Counter 2 throws a new error with the route error as cause, and counter 1 wraps that one again, so the chain has three messages.

## Understand The Problem

- `handOver` must treat two kinds of error differently.
- The `cause` option stores the old error object inside the new one.
- A cause can be any value, also `0` or an empty string.

> **Note:** a `catch` catches everything, so you decide what to do by looking at the error.

## Coming Up With The Solution

### Example 1: a flood at the second counter

Take counters `x` and `y` with a route error `rain` at counter 2. The inner `handOver` catches it and throws `y failed` with cause `rain`. The outer one catches that and throws `x failed`. Walking `cause` gives `x failed`, `y failed`, `rain`.

**Why this example?** it shows that wrapping twice keeps both places and the first reason.

### Brute force

Pass a list of strings along and push a name at each counter. It works, but the original error object is lost, with its type and its stack, and every caller must know about the list.

### Optimal

In `handOver`, catch the error. If it is a `TypeError`, write `throw e` so the same object goes up. Otherwise throw a new `Error` with `{ cause: e }`. For the chain, loop while the value is an `Error`, take its message and move to its cause. When the loop ends, a value other than `undefined` is a last, plain reason.

## Writing The Solution

Read the input, call `handOver`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * k) and the extra space is O(k).

Common mistake: testing `if (e)` at the end of the walk, which drops the causes `0` and empty string.

**Wrap what you understand, rethrow what you do not, and never throw the original away.**
