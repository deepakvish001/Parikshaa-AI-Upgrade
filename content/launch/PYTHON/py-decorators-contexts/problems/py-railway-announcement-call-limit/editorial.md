## Problem

**How do you let each decorated function run only `k` times?**

```text
Input     Output
1 2 4     platform for 12001 (1)
P 12001   silent
P 12002   gate for 12003 (1)
G 12003   12004 late by 5 (1)
L 12004   runs 1 1 1
```

With `a = 1` the second platform request is silent, but the gate has a counter of its own and speaks once. The late function has quota `2` and is asked once. So each of the three really ran once.

## Understand The Problem

- A silent call must not run the function, so its run count stays the same.
- Named arguments such as `minutes` must reach the function.

> **Note:** `quota` is one decorator object used twice, yet the two counts stay apart.

## Coming Up With The Solution

### Example 1: one quota, two functions

Let `two = limit(2)`, used on `bell` and on `horn`. Each use calls `decorate`, which makes its own `used = 0`. Ring the bell three times: it runs twice, and the third call returns `None`. Now sound the horn: its `used` is still `0`, so it runs.

**Why this example?** a counter placed one level higher would already be full when the horn is asked.

### Brute force

Keep a separate counter variable for every announcement and write the comparison before every call. It is correct, but each new announcement needs a new counter and a new `if`.

### Optimal

`@limit(3)` first calls `limit(3)`, and what that returns is applied to the function. So there are three layers. `limit` remembers `k`. `decorate` receives `fn` and creates the counter. `wrapper` receives the arguments, returns `None` if the counter has reached `k`, and otherwise adds one and returns `fn(*args, **kwargs)`. The wrapper changes a variable of the outer function, so it needs `nonlocal`.

## Writing The Solution

Read the input, call `limit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: creating the counter in `limit`, so that two functions share one quota, or testing `used > k`, which lets one extra call through.

**Argument outside, function in the middle, call inside, and each state at its own level.**
