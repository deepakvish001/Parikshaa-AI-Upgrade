## Problem

**Find the code of each asked shelf in a sequence built from the two codes before, modulo `m`.**

```text
Input       Output
3 1 1 1 1   1 0 0
3
1 4 100
```

With `m = 3` and both first codes 1, the codes run 1, 1, 2, 0, 2, 2, 1, 0 and begin again. So shelf 100 is the same as shelf 4, which has code 0.

## Understand The Problem

- Shelves are numbered from 1.
- The codes may start repeating late: the first few pairs can be unique.
- `q = 0` is allowed, then a code depends on one code only.

> **Note:** A period is the length of the block that repeats. The part before it is called the tail.

## Coming Up With The Solution

### Example 1: a tail of one code

Take `m = 8`, `p = 2`, `q = 0`, codes 1 and 2. They run 1, 2, 4, 0, 0, 0. The pair (0, 0) repeats with period 1, and the three codes before it never come back.

**Why this example?** A solution that takes `n mod period` here would answer 0 for shelf 1.

### Brute force

Build the codes up to shelf `n` for each question. `n` goes up to 10^15.

### Optimal

The next code is fixed by the pair of the last two codes, so equal pairs have equal futures. There are only `m²` pairs, at most one million, so one must repeat. Build codes until the pair was seen before at index `start`; the period is the number built minus `start`. A question for index `i` at or beyond the built part maps to `start + (i - start) mod period`.

## Writing The Solution

Read the input, call `shelfCodes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-library-shelf-code-recur-run]]

The time complexity is O(m² + t) and the extra space is O(m²).

Common mistake: expecting the cycle to begin at shelf 1. That is true when `q` has an inverse mod `m`, not in general.

**A finite state must repeat; find where it starts and how long it is.**
