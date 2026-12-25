## Problem

**Count the ordered pairs `(a, b)` for which the pressure never goes below 0.**

```text
Input    Output
4 2      7
1 2 -2
2 3 3
3 4 -4
```

From junction 4 the first pipe leaves 2 - 4 = -2, so nothing from 4 works. Junction 1 cannot reach 4 either. The other 7 ordered pairs work.

## Understand The Problem

- The pressure starts at `s` and changes pipe by pipe.
- One negative moment is enough to fail, even if later pipes repair it.
- Direction matters for the answer, not for a pipe's `w`.

> **Note:** A junction whose route to the middle fails may have a farther junction whose route works, because a booster comes first from that side.

## Coming Up With The Solution

### Example 1: a booster and a long loss

Take a line `a`, `c`, `b` with `s = 1`, pipe `a-c` of `+3` and pipe `c-b` of `-4`. From `a`: 4, then 0, so it works. From `b`: 1 - 4 is negative at once. So the pair works in one direction only.

**Why this example?** The same two pipes pass in one order and fail in the other.

### Brute force

Walk from every junction, carrying the pressure and stopping when it would turn negative. That is 1.6 billion steps when boosters keep the water going.

### Optimal

Cut each route at the centroid `c`. Way out, `c` to `b`: keep the sum and the lowest prefix; it needs pressure `-lowest` at `c`. Way in, `a` to `c`: grow it from `c`, adding the new pipe in front: `low = min(0, w + low)`. It works if `s + low ≥ 0` and arrives with `s + sum`. Count arrivals that meet each need with a sorted list, subtract pairs from one branch, remove 1 for `c` with itself, and recurse.

## Writing The Solution

Read the input, call `count_pairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pressure-never-runs-out-pairs-run]]

The time complexity is O(n log² n) and the extra space is O(n).

Common mistake: using one lowest prefix for both directions, or giving up on a branch after the first junction whose way in fails.

**A route with a floor becomes two numbers per arm: what arrives, and what is needed.**
