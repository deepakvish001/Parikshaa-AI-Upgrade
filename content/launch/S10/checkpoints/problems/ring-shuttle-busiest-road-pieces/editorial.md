## Problem

**Find the largest load on the ring and how many pieces have it.**

```text
Input   Output
8 3     2 2
1 3
8 2
2 6
```

The first ride covers pieces 1 and 2, the second 8 and 1, the third 2 to 5. Pieces 1 and 2 are each used twice.

## Understand The Problem

- A ride is one arc of the ring, and you must first decide its direction.
- An arc may pass from piece n to piece 1.
- The ring can have a billion pieces, so you cannot keep one counter for each.

> **Note:** With equal lengths the clockwise way from a to b is taken.

## Coming Up With The Solution

### Example 1: one ride that crosses the start

Take a ring of 12 stops and rides 11 to 2 and 1 to 4. The first covers pieces 11, 12 and 1, the second pieces 1, 2 and 3. Only piece 1 has load 2.

**Why this example?** It shows the arc that must be cut at the start of the ring.

### Brute force

Test every piece against every guest. With a billion pieces and 50000 guests this can never finish.

### Optimal

Count clockwise from a to b. If that is at most half the ring, the arc starts at a, else it starts at b and uses the other length. Put +1 where an arc starts and -1 where it ends, cutting an arc at piece n. Sort the marks. Between two neighbouring marks the load is fixed, so add the whole width to the count.

## Writing The Solution

Read the input, call `busiestPieces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ring-shuttle-busiest-road-piec-run]]

The time complexity is O(m log m) and the extra space is O(m).

Common mistake: counting stretches between marks instead of the road pieces inside them.

**When the line is long but changes are few, store only the changes.**
