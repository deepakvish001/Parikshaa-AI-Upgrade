## Problem

**How do you place exactly `k` evenly spaced flags, with a flag at the far end only on a straight path?**

```text
Input       Output
2           0.0000 25.0000 50.0000 75.0000 100.0000
0 100 5 0   0.0000 20.0000 40.0000 60.0000 80.0000
0 100 5 1
```

From `0` to `100` with five flags, a straight path has four gaps, so the flags are `25` apart. A ring has five gaps, so they are `20` apart and the last flag is at `80`.

## Understand The Problem

- The number of flags is given; the gap is what follows from it.
- A straight path has `k - 1` gaps and a ring has `k` gaps.

> **Note:** positions are usually fractions, so the dtype is `float64`.

## Coming Up With The Solution

### Example 1: three flags, both ways

Take `start` `2`, `end` `8` and `k` `3`. On a straight path the two gaps are `3` each: `2 5 8`. On a ring the three gaps are `2` each: `2 4 6`, and the mark `8` is the same place as `2`, so it gets no flag.

**Why this example?** the same numbers give two different rows, and the only change is the far end.

### Brute force

Work out the number of gaps, then compute each position as `start` plus `i` times the length over the gaps. It is correct, and it is what NumPy does inside.

### Optimal

`np.linspace` takes the two ends and the count, so the array always has exactly `k` values. Its argument `endpoint` says whether `end` is the last value. With `endpoint=False` the length is split into `k` parts and not `k - 1`, which matches the ring. So `endpoint=not loop` covers both paths in one line.

## Writing The Solution

Read the input, call `flag_spots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) per case and the extra space is O(k).

Common mistake: using `np.arange` with a fractional step. Its count comes from a rounded division, so for some inputs it returns one value more than you expect. Forgetting `endpoint` on a ring is the other common slip.

**Know the step, use `arange`; know the count, use `linspace`.**
