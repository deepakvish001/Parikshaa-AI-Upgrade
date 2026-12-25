## Problem

**Which method hands back a small fare calculator that remembers one bus's two numbers?**

```text
Input   Output
10 2    35
20 5    55
2
2 3
2 7
```

All questions are about bus `2`, with base `20` and `5` a kilometre. For `3` km the fare is `35`, and for `7` km it is `55`.

## Understand The Problem

- The method does not get the distance. The distance comes later, through `apply`.
- Two rules live at the same time, so each needs its own numbers.

> **Note:** a ride of `0` km is not free; it costs `base`.

## Coming Up With The Solution

### Example 1: two rules side by side

Call `fareRule(30, 2)` and keep the result as `red`. Call `fareRule(5, 4)` and keep it as `blue`. Now `red.apply(10)` is `30 + 20 = 50`, and `blue.apply(10)` is `5 + 40 = 45`. Making `blue` did not change `red`.

**Why this example?** it shows that every call of the method creates a new function with its own numbers.

### Brute force

Keep four variables and choose with an `if` at every question. It is fast enough, but the fare formula is then tied to `main`, and nobody can pass one bus's rule to another method.

### Optimal

A lambda is a function written as a value. `km -> base + perKm * km` says: given `km`, give back this expression. The type `Function<Integer, Integer>` says it takes an `Integer` and returns an `Integer`. The lambda may use the parameters of the method around it, and it keeps them after the method has returned.

## Writing The Solution

Read the input, call `fareRule`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: storing `base` and `perKm` in static fields, so that the second bus silently changes the first one.

**A lambda is behaviour you can return, store and call later.**
