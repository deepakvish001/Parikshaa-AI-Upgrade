## Problem

**How do you write one search for any item type and any condition, which can continue after a hit?**

```text
Input       Output
5 3 3       3 1 4 8
4 7 4 4 9   2 1 3 4
pune 10     0
agra 3
pune 8
T 4
W 8
S goa
```

Sample 1 asks for token 4, which appears three times, so the positions add to 8. The weight question finds parcels 1 and 3, and the town goa finds nothing.

## Understand The Problem

- `size` differs between the two racks, so the steps must use it.
- `from` counts from 0, while the output counts from 1.
- `main` calls your function once more than the number of hits.

> **Note:** the function never looks inside an item itself; `fits` does that.

## Coming Up With The Solution

### Example 1: hunting for even numbers

Take 3 8 5 6 and a `fits` that says yes to even numbers. Call with `from` 0: the loop tries 3, then 8, and returns the address of 8. The caller turns that address into position 1 and calls with `from` 2: the loop tries 5, then 6. The next call has `from` 4, which equals `n`, so the loop does not run and `NULL` comes back.

**Why this example?** across three calls every item was looked at only once.

### Brute force

Scan from the first item on every call and accept a hit only if it lies at `from` or later. The answers are right, but with 50000 equal tokens the calls of one question look at more than a billion items.

### Optimal

Cast `base` to `const unsigned char *`. Start the loop at `from`, give `fits` the address `p + i * size`, and return that address at the first yes. After the loop return `NULL`. One question then costs one walk over its rack.

## Writing The Solution

Read the input, call `findFrom`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * (n + m)) and the extra space is O(1).

Common mistake: starting at `from + 1` because it feels like the next item; the caller has already added one.

**Let the caller say where to begin, and never walk the same ground twice.**
