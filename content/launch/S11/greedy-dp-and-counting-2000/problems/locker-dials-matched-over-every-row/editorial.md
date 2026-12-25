## Problem

**Add up, over all blocks, the fewest turns that make the dials of the block equal.**

```text
Input   Output
3       5
2 4 3
```

Only blocks of two or more lockers cost something: `2 4` costs 2, `4 3` costs 1 and `2 4 3` costs 2, so the sum is 5.

## Understand The Problem

- `a[i]` is the number shown by dial `i`, from 1 to 30.
- A turn changes one dial by 1.
- The cost of a block uses the best common number for that block.

> **Note:** The best common number is the median of the block. Moving away from it helps fewer dials than it hurts.

## Coming Up With The Solution

### Example 1: one high dial among low ones

Take `1 1 5`. The median is 1, so only the last dial turns, 4 times. Cut it at thresholds 1, 2, 3 and 4: each time one dial is above and two are not, so each threshold pays 1, and the total is 4.

**Why this example?** It shows that the cost splits into one small piece for each threshold.

### Brute force

Sort every block and add the distances to its median. For 100000 lockers there are 5 billion blocks, so even reading them all is far too slow.

### Optimal

The cost of a block is the sum, over each threshold `t`, of min(dials above `t`, dials not above `t`). Mark a dial `+1` or `-1` and take prefix sums `P`. For a block the smaller count is `(length − |P[r] − P[l−1]|) / 2`. The lengths of all blocks add up to a formula. For the distances, walk along `P` and keep how many earlier prefixes are below, at and above the current value. A step of 1 changes the total distance in O(1). Halve only the exact total, then take the modulus.

## Writing The Solution

Read the input, call `totalTurns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:locker-dials-matched-over-ever-run]]

The time complexity is O(30 · n) and the extra space is O(n).

Common mistake: taking the modulus before the division by 2.

**A median cost is a sum of yes/no questions, one for each threshold.**
