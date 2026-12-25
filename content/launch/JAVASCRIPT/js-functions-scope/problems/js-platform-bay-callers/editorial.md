## Problem

**Make one function per bay, each of which still knows its own bay when called much later.**

```text
Input     Output
3 3       Bay 2: route 7
12 7 40   Bay 1: route 12
2 1 3     Bay 3: route 40
```

There are routes 12, 7 and 40. The press for bay 2 gives route 7, then bay 1 gives 12 and bay 3 gives 40. The order of the presses does not matter.

## Understand The Problem

- All functions are made before any of them is called.
- Each function takes no argument, so it must remember its bay by itself.

> **Note:** a bay may be pressed many times and must answer the same each time.

## Coming Up With The Solution

### Example 1: two bays

Take routes 50 and 60. In the first turn of the loop `i` is 0, and the function made there refers to this `i`. In the second turn a fresh `i` with value 1 exists, and the second function refers to that one. The loop ends. Now the first function is called: it looks at its own `i`, still 0, and says `Bay 1: route 50`.

**Why this example?** the loop is already over when the function runs, yet it finds the right number.

### Brute force

Compute all the strings first, keep them in an array and let function number `k` return entry `k`. It works, but you still need each function to know its own `k`, which is the whole question.

### Optimal

A function keeps the variables that were visible where it was made. With `let` in the header of a `for` loop, every turn of the loop has its own block and its own `i`. So the function of each turn holds a different variable. Return `Bay i+1` with `routes[i]` from inside it. Making costs one step per bay and every press costs one step.

## Writing The Solution

Read the input, call `makeCallers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: writing `var i`: there is only one `i` for the whole function, it equals `n` after the loop, and every button talks about a bay that does not exist. A string declared outside the loop has the same problem and repeats the last bay.

**What a function must remember, declare inside the block of that turn.**
