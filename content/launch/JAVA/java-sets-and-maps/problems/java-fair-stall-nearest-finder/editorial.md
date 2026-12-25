## Problem

**How do we keep a changing set of stalls so the closest one to any point is found quickly?**

```text
Input           Output
5               chaat
open 10 chaat   kulfi
open 20 kulfi   none
find 15 9
find 20 0
find 40 5
```

At metre 15 the stalls at 10 and 20 are both 5 away, and the rule picks the smaller position, so `chaat` is printed. At 20 the distance is 0. At 40 the nearest stall is 20 metres away, more than 5.

## Understand The Problem

- `open` on a used position replaces the name; `close` on a free position does nothing.
- The distance limit `r` is checked after the closest stall is chosen.

> **Note:** if the closest stall is too far, every other stall is too.

## Coming Up With The Solution

### Example 1: one stall on each side

Stalls stand at 4 and 11, and a visitor at 9 walks at most 3. `floorEntry(9)` gives 4, at distance 5. `ceilingEntry(9)` gives 11, at distance 2. The right one is strictly closer, so it is chosen, and 2 is within 3.

**Why this example?** both sides had a stall, so both had to be compared.

### Brute force

Walk over all open stalls on every `find` and keep the best. With `60000` events that is about `900` million steps.

### Optimal

Among all stalls left of `x`, only the last one can win; among those right of it, only the first. A `TreeMap` keeps positions sorted, so `floorEntry(x)` and `ceilingEntry(x)` fetch exactly these two in `O(log n)`. Start with the left one. Move to the right one only if the left is missing or the right is **strictly** closer, which settles ties in favour of the smaller position. Then check `r`.

## Writing The Solution

Make one `StallLane`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log n) and the extra space is O(n).

Common mistake: using `lowerEntry` and `higherEntry`, which never return a stall standing exactly at `x`.

**floor and ceiling include the key itself; lower and higher do not.**
