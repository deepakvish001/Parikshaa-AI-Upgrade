## Problem

**What does an `int16` array show after adding past its limit, and how do you get the true sum?**

```text
Input             Output
1                 150 30000 -30536
3                 150 30000 35000
100 20000 30000   1
50 10000 5000
```

Only the third gate goes past 32767: 30000 + 5000 is 35000, and the machine shows -30536, so `bad` is 1.

## Understand The Problem

- The inputs are `int16`, so their sum is `int16` too.
- The true sum of two counts can reach 65534, which needs a wider dtype.

> **Note:** NumPy gives no error when array addition overflows.

## Coming Up With The Solution

### Example 1: one gate over the top

Take morning 32000 and evening 1000. The true sum is 33000. As `int16` this is past the top value 32767, so it comes back from the bottom and shows 33000 - 65536 = -32536. Casting morning to `int32` first gives 33000.

**Why this example?** the same two numbers give two different answers, and only the dtype differs.

### Brute force

Add pairs as Python integers and compute the wrapped value with `(s + 32768) % 65536 - 32768`. It is correct, but it loops in Python over every gate.

### Optimal

The dtype of a result comes from the dtypes of the arrays. Two `int16` arrays give an `int16` result, and values that do not fit keep only their lowest 16 bits. That is the machine. For the truth, call `astype(np.int32)` on one input before adding; NumPy then does the whole addition in `int32`. Comparing the two arrays gives a boolean array, and its `sum` counts the bad gates.

## Writing The Solution

Read the input, call `gate_totals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: writing `(morning + evening).astype(np.int32)`. The sum has already wrapped, and the cast only copies the wrong number into a bigger box.

**Widen before you add, not after.**
