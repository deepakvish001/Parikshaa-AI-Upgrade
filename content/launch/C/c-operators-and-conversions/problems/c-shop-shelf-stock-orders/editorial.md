## Problem

**How do you compare and subtract an `int` and an `unsigned int` without surprises?**

```text
Input   Output
5 4     -1 OK 2
3       1 NO 2
4       -1 OK 12
-10     0 OK 0
12
```

With 5 bars the order for 3 passes and 2 remain. The order for 4 misses 2 bars. The return of 10 makes 12, and the order for 12 empties the shelf.

## Understand The Problem

- `order` can be negative, `have` never is.
- The stock can be larger than any `int`, up to `4000000000`.

> **Note:** a return always compares as smaller than the stock.

## Coming Up With The Solution

### Example 1: a return meeting a small stock

Take `have = 3` and `order = -2`. Written as `order < have`, C converts `-2` to `4294967294`, so the answer says the order is larger. With both as `long long`, `-2 < 3` is true and the result is `-1`. The subtraction `3 - (-2)` is then `5`, the new stock.

**Why this example?** the direct comparison and the true comparison disagree.

### Brute force

Split into two cases. For a return, add `0u - (unsigned)order`. For a sale, compare two unsigned values and subtract only when there is enough. It works, but it is easy to get one branch wrong.

### Optimal

A `long long` holds every value of both types. Convert first, then use `<`, `>` and `-` as in school arithmetic. Put the cast on an operand, not on the finished result: `(long long)(have - order)` is already too late, because the wrapping has happened.

## Writing The Solution

Read the input, call `after_order`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: trusting that `have - order` turns negative when the stock is short; unsigned arithmetic never gives a negative value.

**Never mix signed and unsigned by accident: convert both to a type that holds them.**
