## Problem

**How does a chain of threads carry both the result and any failure to the last one?**

```text
Input          Output
2              total 125 2
100 2          out 2 2
0 20 0 5
100 3
0 20 1 2 0 5
```

In sample 1 the second bill stops at desk 2: its `OutOfStock` goes through desk 3, which does not call `work`.

## Understand The Problem

- Each desk has one future to wait on and one promise to keep.
- After the first failure no more work is done, but the failure still has to arrive.

> **Note:** an exception that leaves a thread function ends the whole program.

## Coming Up With The Solution

### Example 1: a failure in the middle

Three desks, start 50. Desk 1 adds 10 and sends 60. Desk 2 throws `runtime_error("E3")` and stores it in its promise. Desk 3 calls `get`, which throws that error, so it never calls `work`; its `catch` stores the same error. The reader gets `runtime E3` with two calls.

**Why this example?** desk 3 needs no special code for an earlier failure.

### Brute force

A single loop with one `try` gives the same answers, but the desks are threads here and an exception cannot jump between threads by itself.

### Optimal

`get` returns the stored value or rethrows the stored exception. Put `get`, `work` and `set_value` inside one `try`. In `catch (...)` take `std::current_exception()`, a handle to the very object being handled, and store it with `set_exception`. The type and its fields stay, for classes and for plain numbers.

## Writing The Solution

Read the input, call `desk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * k) and the extra space is O(k).

Common mistake: writing `make_exception_ptr(e)` with `e` a `const std::exception&`, which copies only the base part.

**Catch everything and pass the current exception, not a copy you made.**
