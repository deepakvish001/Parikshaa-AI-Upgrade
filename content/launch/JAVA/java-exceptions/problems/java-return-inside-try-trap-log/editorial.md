## Problem

**What does a method give back when try, catch and finally all touch the same counter?**

```text
Input            Output
3                15 115 TF
10 1 0 0 5 100   error 13 TCF
4 2 2 0 1 3      5 5 TFA
0 0 0 0 2 2
```

Visit 1 returns 15, although the counter ends at 115, because the value was copied before `finally` ran. In visit 2 the error leaves only after `finally` has added 3.

## Understand The Problem

- The returned value and the final counter can differ.
- `A` appears in the log only when the statement ends without return or exception.

> **Note:** `c` matters only when the try part throws.

## Coming Up With The Solution

### Example 1: a return in catch

Start at 3 with plan `2 1 0`, `a = 2`, `b = 10`. The try part makes 5 and throws. The catch part makes 10 and returns, so 10 is set aside. The finally part makes 20. It has no return, so 10 goes back to the caller. The log is `TCF`, and `A` is missing.

**Why this example?** the answer 10 and the counter 20 show the two are separate.

### Brute force

Simulate with two variables: a pending value and a pending error. Each part may set them, `finally` may replace them, and the end reads them. It is correct but it rebuilds what Java already does.

### Optimal

A `return` first computes its value, then runs `finally`, then leaves. A thrown exception does the same. So changing the counter in `finally` does not change a value already computed. But if `finally` itself returns, the new return wins and any pending value or exception is thrown away. Write the real statement and let the language follow these rules.

## Writing The Solution

Read the input, call `visit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: believing that `finally` changes the returned number because it changes the variable.

**finally always runs, and if it returns, it has the last word.**
