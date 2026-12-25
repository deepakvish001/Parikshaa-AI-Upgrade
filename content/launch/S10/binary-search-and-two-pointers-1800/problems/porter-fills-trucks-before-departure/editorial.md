## Problem

**Find the smallest basket with which at least k trucks can be filled before they leave.**

```text
Input   Output
4 3     3
9 2
4 3
6 6
24 16
```

With 3 sacks a trip, the trucks of 4, 6 and 24 sacks need 2, 2 and 8 minutes and finish at 2, 4 and 12, each before leaving.

## Understand The Problem

- A trip serves one truck, so truck `i` needs `w[i] / x` trips, rounded up.
- Finishing exactly at minute `d[i]` is in time.
- `-1` happens when even one trip per truck cannot fill `k` trucks.

> **Note:** A larger basket never needs more trips, so the yes sizes form one block at the top.

## Coming Up With The Solution

### Example 1: a long truck chosen first

Take trips 5, 2, 2 with leaving times 5, 6, 7 and `k = 2`. The first fits: clock 5. The second makes 7, past 6, so drop the longest, the 5: clock 2. The third makes 4, which fits. Two trucks are full.

**Why this example?** It shows why the newest truck is not always the one to drop.

### Brute force

Try each size and each set of trucks. It grows as `2^n`.

### Optimal

Binary search `x` between 1 and the largest `w`. For one `x`, fill the trucks one after another without breaks, earliest leaving first. Add the next truck to the plan. If the clock passes its leaving time, remove the chosen truck with the most trips from a max-heap. The number of trucks stays the best possible for this prefix, and the clock becomes as small as it can, which only helps later trucks. The check says yes when the heap holds at least `k`.

## Writing The Solution

Read the input, call `smallestBasket`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:porter-fills-trucks-before-dep-run]]

The time complexity is O(n log n log W) and the extra space is O(n).

Common mistake: skipping the truck that does not fit instead of the longest one.

**When time runs out, give up the job that frees the most time.**
