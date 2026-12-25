## Problem

**How can a function refuse a bad request, say why, and let the caller go on?**

```text
Input   Output
10 3    left 6
1 4     refused: only 6 left
1 7     left 0
1 6
```

The first request leaves 6 blankets. The second asks for 7, so `giveBlankets` throws before anything is stored, and the stock is still 6 for the third request.

## Understand The Problem

- A request of 0 or less is invalid, whatever the stock is.
- A request equal to the stock is fine and leaves 0.

> **Note:** a `throw` leaves the function at once, so the lines after it do not run.

## Coming Up With The Solution

### Example 1: a refused request

Take a stock of 3 and a request of 8. `ask` is positive, so the first test passes. It is more than 3, so `out_of_range` is built with the text `only 3 left` and thrown. The assignment `stock = giveBlankets(...)` never happens. Control jumps to the `catch` in `serve`, which puts `refused: ` before the message.

**Why this example?** the stock is safe without any extra line that restores it.

### Brute force

Use -1 and -2 as error codes. It works, but every caller has to remember the codes, a forgotten test treats -1 as a stock, and the message has to be rebuilt somewhere else.

### Optimal

Throw an object of a standard class that fits the fault: `invalid_argument` for a value that makes no sense, `out_of_range` for one that is too large here. Both derive from `std::exception`, so one `catch (const std::exception& e)` handles both, and `e.what()` returns the stored message. Catching by const reference makes no copy and cannot cut the object down to its base.

## Writing The Solution

Read the input, call `giveBlankets`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: writing `ask >= stock`, which refuses the request that takes the last blanket.

**Throw by value, catch by const reference.**
