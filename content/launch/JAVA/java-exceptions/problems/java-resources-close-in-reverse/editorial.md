## Problem

**How do you switch off a changing number of machines in reverse order, however the work ends?**

```text
Input                 Output
2                     +bed +lamp work -lamp -bed
2 0 0 bed lamp        +pump +fan -fan -pump error broken scan
3 3 0 pump fan scan
```

In the first treatment both machines open and close. In the second, the third machine is broken: it was never on, so only the two before it are closed, newest first.

## Understand The Problem

- A broken machine writes nothing to the log, so it has no `-name` either.
- The `error` entry comes after all the closing.

> **Note:** two machines with the same name are still two machines.

## Coming Up With The Solution

### Example 1: a broken third machine

Take `x`, `y`, `z` with `z` broken. The call for index 0 opens `x`, the next call opens `y`, the third tries `z` and the constructor throws. Leaving the call for index 1 closes `y`, leaving the call for index 0 closes `x`, and then the exception reaches the program. The log is `+x +y -y -x error broken z`.

**Why this example?** it shows that only fully built objects are closed.

### Brute force

Keep the opened devices in a stack and pop them in a `finally` block. It is correct when the opening is inside the `try`, and it is easy to get one of those two details wrong: close in list order, or open before the `try`.

### Optimal

A class that implements `AutoCloseable` can stand in the brackets of `try`. Java calls `close()` when the block ends, by any way. If several are nested, the inner one closes first. Because the number of machines is not fixed, a method opens one machine and calls itself inside the `try` for the rest. At the end of the names it does the work. Java then unwinds the calls, closing from the last machine to the first.

## Writing The Solution

Read the input, call `operate`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total machines) and the extra space is O(k).

Common mistake: opening all machines before the `try`, so a broken one leaves the earlier ones switched on.

**What is opened last is closed first, and what never opened is never closed.**
