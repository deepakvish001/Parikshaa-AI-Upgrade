## Problem

**How do you do many checks at once and still write the report in the order of the train?**

```text
Input      Output
3 2        11 ok
11 100 1   12 repair
12 700 2   13 ok
13 200 3
```

Two inspectors start with coaches 11 and 12. Coach 11 ends, so coach 13 starts. Whatever ends first, the report lists 11, 12, 13.

## Understand The Problem

- `minutes` only decides which check ends first.
- A jammed coach still gets its own line.
- Two entries with one number are two coaches to report.

> **Note:** one error must not stop the other lines.

## Coming Up With The Solution

### Example 1: a slow first coach

Two inspectors, coaches A (slow), B and C (quick). B ends first and C starts. C ends next, A last. The futures were made in the order A, B, C, so reading them in that order waits for A first and then finds B and C ready.

**Why this example?** the order of reading is yours, even though the order of finishing is not.

### Brute force

Check the coaches one at a time and append each line. The order is right by itself, but only one inspector works, and here the program gets stuck because it wants `k` checks in progress.

### Optimal

`ThreadPoolExecutor(max_workers=k)` keeps at most `k` calls running. `pool.map(f, coaches)` submits all of them and yields results in the order of the arguments. An exception comes out of `map` at its position and ends the loop, so catch `ValueError` inside the function that the pool runs and return the `jammed` line from there.

## Writing The Solution

Read the input, call `inspect_all`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: collecting with `as_completed`, which passes whenever the coaches happen to finish in order.

**Results keyed by position cannot get mixed up.**
