## Problem

**Turn the old name into the new one at the smallest cost.**

```text
Input   Output
5       6
ZEBRA
ABRA
```

Removing `E` costs 5 and turning `Z` to `A` costs 1, so the total is 6.

## Understand The Problem

- A turn costs the shorter way round the circle.
- Hanging and taking down both cost `K`.
- The order of tiles that stay does not change.

> **Note:** A turn may cost more than removing and hanging, and the table picks the cheaper one by itself.

## Coming Up With The Solution

### Example 1: a wheel that wraps

Take K = 4 and change `AY` into `BA`. Turning A to B costs 1 and Y to A costs 2, so 3. No mix of removing and hanging is cheaper than 3.

**Why this example?** Y to A goes through Z, so it shows why the circle matters.

### Brute force

Recursion that tries all three moves at every pair of positions repeats the same work and grows exponentially.

### Optimal

Let `row[j]` be the cheapest cost to make the first j letters of `b` from the letters of `a` read so far. With none read it is j times K. For a new letter x of `a`, the new row starts with i times K. For each letter y of `b`: turn the tile (diagonal value plus the wheel distance), or remove x (value above plus K), or hang y (value on the left plus K). Take the smallest. The last cell is the answer.

## Writing The Solution

Read the input, call `cheapestBoard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:theatre-marquee-letter-wheel-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: using the plain difference of letters and forgetting the circle.

**Weighted edits keep the same table; only the prices change.**
