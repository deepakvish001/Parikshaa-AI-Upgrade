## Problem

**Count the stretches of drops after which the water has no dye at all.**

```text
Input       Output
5 2         3
2 3
1 1 2 2 2
```

Drops 1 to 2 are two drops of dye 1, and its filter needs 2. Drops 3 to 5 are three drops of dye 2, and its filter needs 3. Both together also leave clean water, so the answer is 3.

## Understand The Problem

- Dye `c` leaves the water on every `m_c`-th drop of it.
- A stretch is clear when each dye appears in it a multiple of `m_c` times.
- A dye that does not appear in the stretch is fine, because 0 is a multiple.

> **Note:** The answer can reach about 5 billion, so keep it in a 64-bit integer.

## Coming Up With The Solution

### Example 1: one dye with filter 3

Take drops 1 1 1 1 with filter 3. The counts modulo 3 after 0 to 4 drops are 0 1 2 0 1. The value 0 appears twice and the value 1 appears twice, so there are 2 pairs: drops 1 to 3 and drops 2 to 4.

**Why this example?** With one dye the state is a single number, so the pairing is easy to see by eye.

### Brute force

Start at every drop and walk forward, keeping how many dyes are dirty. It costs O(n^2), about 5 billion steps for 100000 drops.

### Optimal

Let the state after a prefix be the list of counts modulo `m_c`. A stretch is clear exactly when the states before it and after it are equal. So we count pairs of equal states. A list of 1000 numbers per prefix is too heavy. Give every dye a random weight and store only the sum of weight times count. One drop adds one weight, and when a count reaches `m_c` we subtract that weight `m_c` times. Sort the sums, or use a map, and count equal pairs.

## Writing The Solution

Read the input, call `clearStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dye-filter-clear-water-stretch-run]]

The time complexity is O(n + k) and the extra space is O(n + k).

Common mistake: using weights like 1, 2, 3. Different states then give the same sum very often.

**Equal prefix states mean a clean stretch, and random weights make a big state into one number.**
