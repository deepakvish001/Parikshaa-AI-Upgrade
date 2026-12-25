## Problem

**How do you collect one reading per visit, following the order of the visits?**

```text
Input               Output
1                   986 1002 1010
4 3
986 1002 975 1010
1 2 4
```

The visits are 1, 2 and 4, which are positions 0, 1 and 3 of `temps`, so the values there are printed.

## Understand The Problem

- The order of `beds` is the order of the answer.
- A bed that appears twice in `beds` gives two values.

> **Note:** bed numbers start at `1`, array positions at `0`.

## Coming Up With The Solution

### Example 1: a round that comes back

Let `temps` be `[960, 1010, 990]` and `beds` be `[2, 3, 2]`. Then `beds - 1` is `[1, 2, 1]`. Position 1 holds 1010, position 2 holds 990, and position 1 is asked again, so the result is `[1010, 990, 1010]`.

**Why this example?** it shows a repeated position and an order that is not the order of the beds.

### Brute force

Loop over the visits and append `temps[b - 1]` to a list. It is correct and takes one step per visit, but the steps run in Python, which is much slower than NumPy's own loop.

### Optimal

An array of integers can be used as an index. `temps[beds - 1]`, or `np.take(temps, beds - 1)`, builds a new array with the same length as `beds`, where entry `i` is `temps[beds[i] - 1]`. The subtraction makes a new array, so `beds` itself stays as it was. The result is a copy: changing it later would not change `temps`. A boolean mask cannot do this job, because a mask only says yes or no for each position and keeps the original order.

## Writing The Solution

Read the input, call `round_readings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) and the extra space is O(k).

Common mistake: using a mask such as `np.isin`, which drops repeated visits and forgets the order.

**An integer index array answers in its own order, once for every entry.**
