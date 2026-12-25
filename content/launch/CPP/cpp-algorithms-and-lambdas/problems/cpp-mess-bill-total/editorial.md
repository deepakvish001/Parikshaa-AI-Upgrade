## Problem

**How do you add up plates times price over all entries without the total overflowing?**

```text
Input   Output
3       105
2 40
1 25
0 90
```

The entries cost 80, 25 and 0 paise, so the bill is 105.

## Understand The Problem

- Every entry adds `plates × price`; a cancelled one adds zero.
- With no entries at all the answer is `0`.

> **Note:** one entry fits in an int, the month's total does not.

## Coming Up With The Solution

### Example 1: a short month

Take entries `(3, 10)` and `(2, 7)`. The running total starts at 0, becomes 0 + 30 = 30 after the first entry and 30 + 14 = 44 after the second. That last value is the result.

**Why this example?** it shows the single value that travels from entry to entry.

### Brute force

Declare a `long long`, loop over the entries and add each cost. This is correct and costs one step per entry.

### Optimal

`std::accumulate(first, last, start, rule)` does the same loop for you. It keeps a running value, and for each entry replaces it with `rule(running, entry)`. The rule here is a lambda that returns the old sum plus the cost of the entry. The trap is the type: the running value has the type of `start`, not the type of the elements and not the return type of your function. A plain `0` is an `int`, so every new sum is squeezed back into an int. Write `0LL`, and give the lambda's first parameter the type `long long` too. Multiply inside as `long long` so the habit holds for larger limits.

## Writing The Solution

Read the input, call `billTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: starting with `0` because the result is later stored in a long long; the damage is done before that.

**The starting value chooses the type of the whole sum.**
