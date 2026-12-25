## Problem

**Count the codes `x` below `2^30` with `sum of (a[i] ^ x) = S`, and find the smallest.**

```text
Input   Output
3 6     1 0
1 2 3
```

In sample 1 only `x = 0` gives 6.

## Understand The Problem

- `x` is the same for every packet.
- Each bit of the sum comes from a column of bits of the numbers.
- The count can be as large as `2^30`.

> **Note:** The sum of the new numbers can be far above 32 bits.

## Coming Up With The Solution

### Example 1: one column at a time

Take the numbers 1, 1, 3. Column 0 has three ones, so it adds 3 if `x` keeps it and 0 if `x` flips it. Column 1 has one 1, so it adds `1·2` or `2·2`. With `x = 1` the sum is 0 + 2 = 2.

**Why this example?** It shows that the columns add independently.

### Brute force

Try all `2^30` codes and add `n` numbers for each. That is far too slow.

### Optimal

Let column `b` hold `c` ones. It adds `c·2^b` when bit `b` of `x` is 0 and `(n - c)·2^b` when it is 1. So the sum is 30 such weights, one of two for each bit. Match it with `S` from the lowest bit. At position `b` the value is the carry plus the chosen column count. Its parity must equal bit `b` of `S`, and half of it becomes the next carry, which is at most `n`. For each carry keep the number of ways and the smallest `x`. After 30 bits the carry must equal `S` divided by `2^30`.

## Writing The Solution

Read the input, call `secretCodes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rakhi-gift-packets-secret-code-run]]

The time complexity is O(30·n) and the extra space is O(n).

Common mistake: choosing bits greedily from the top. A sum inside the range need not be reachable.

**When columns carry into each other, keep the carry as the state.**
