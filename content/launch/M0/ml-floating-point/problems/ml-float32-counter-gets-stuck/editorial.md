## Problem

**Follow a float32 reading through `k` small additions and say how far it ends from the truth.**

```text
Input                Output
2                    2.000000000000 20000000.000000000000 5.000000000000
20000000.00 1.00 5   0.000061035156 1001.000000000000 0.000000000000
1000.00 0.25 4
```

At 20000000 the gap is 2. Adding 1 falls back to 20000000 all five times, so 5 litres are missing.

## Understand The Problem

- The gap depends on the start as it is stored in float32.
- Each addition is rounded, so the order and the number of additions matter.
- `missing` can be negative: rounding can also go up.

> **Note:** Machine learning uses float32, and even 16-bit floats, to save memory. A sum of a million small losses can get stuck in just this way.

## Coming Up With The Solution

### Example 1: a meter at 33554432

The gap there is 4. Add 3: the true sum 33554435 is 1 from the mark 33554436 and 3 from 33554432, so the meter jumps by 4. Two glasses add 6 litres, but the meter shows 8 more: `missing` is -2.

**Why this example?** It shows that rounding can also make the meter run ahead.

### Brute force

Add in float64 and squeeze the result into 32 bits after each step. Python then does up to 200000 steps by hand.

### Optimal

Store the start with `np.float32` and ask `np.spacing` for the gap at that number. Put the start and `k` copies of the step in one float32 array. `np.cumsum` adds from left to right and rounds each time, just like the meter. The last value is the reading. Turn it into a float64 before you compare it with the true total.

## Writing The Solution

Read the input, call `read_meter`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) and the extra space is O(k).

Common mistake: Adding `k * step` in one go. One large step does not vanish, so the result looks nearly right and hides the problem.

**A float32 is a ruler whose marks get wider: watch out when you add something small to something large.**
