## Problem

**How do you follow names one by one when every answer arrives as a promise?**

```text
Input       Output
5 2         asked 2 4 3 1
0 4 1 3 0   holder 1
```

Four students are asked, in the order 2, 4, 3, 1. Each name is known only when the earlier promise fulfils, and the last one answers 0.

## Understand The Problem

- `ask` never gives the roll at once, so an ordinary `while` loop cannot read it.
- The output shows who was asked, so asking someone twice is visible.

> **Note:** a repeat must be noticed before the question, not after it.

## Coming Up With The Solution

### Example 1: a loop away from the start

Students 1 to 3 answer 2, 3 and 2, and we start at 1. We ask 1 and get 2, ask 2 and get 3, ask 3 and get 2. Roll 2 is in the set, so the callback returns -1. Student 1 was never named again, so looking only for the start would miss this.

**Why this example?** the loop can close anywhere, which is why all asked rolls are remembered.

### Brute force

Keep the asked rolls in an array and search it before each question. It is correct, but with ten thousand students the searches add up to about fifty million comparisons.

### Optimal

Write `step(roll)`: mark the roll, call `ask`, and attach `then`. In the callback, return the roll on `0`, return -1 for a marked name, and otherwise return `step(next)`. Returning a promise from `then` makes the outer promise wait for it, so the final answer travels back through the whole chain to the caller. Each student is handled once.

## Writing The Solution

Read the input, call `findKey`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: calling `step(next)` without `return`, so the outer promise fulfils with `undefined` while the search is still going on.

**Return the next promise and the chain will wait for it.**
