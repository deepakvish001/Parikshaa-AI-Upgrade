## Problem

**Which decorator counts the calls of each function on its own, without changing what the function does?**

```text
Input   Output
3       plate for roll 12
P 12    curry 2 for roll 7
C 7 2   plate for roll 30
P 30    2 1
```

Two requests went to `plate` and one to `curry`, so the last line is `2 1`.

## Understand The Problem

- `@count_calls` above a function means `plate = count_calls(plate)`.
- A failing order is still a call, so it must be counted.
- The two functions never share their number.

> **Note:** the count can be asked before any call, so it has to exist from the start.

## Coming Up With The Solution

### Example 1: an order that fails

Decorate `curry` and call it with `0` spoons. The wrapper first adds one to `wrapper.calls`, then calls the real function, which raises. The exception passes through the wrapper to the program, and `curry.calls` is already `1`.

**Why this example?** it shows that the place of the `+= 1` matters.

### Brute force

Keep two variables in the main loop and add one at each place that calls a counter. It works for two functions, but every new function needs new variables and new lines.

### Optimal

A decorator runs once for each function it decorates. Each run makes a fresh wrapper, so an attribute set on that wrapper belongs to one function only. Set `wrapper.calls = 0` before returning the wrapper. Inside, add one first and then return `fn(*args)`, so the result and any exception go to the caller unchanged.

## Writing The Solution

Read the input, call `count_calls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: adding one after `fn` returns; a call that raises never reaches that line.

**A wrapper is a new object each time, so it is a good home for per-function state.**
