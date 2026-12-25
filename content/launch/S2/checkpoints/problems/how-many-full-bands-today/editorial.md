## Problem

**Find how many complete sets of instruments the students form.**

```text
Input           Output
7 3             2
1 2 3 1 2 1 3
```

Instrument 1 has 3 players, instrument 2 has 2 and instrument 3 has 2. The smallest is 2, so 2 bands play.

## Understand The Problem

- `p[i]` is an instrument number, so it can be used as an index.
- Every band takes one player of each instrument.
- An instrument that nobody plays makes the answer 0.

> **Note:** Look at all numbers from 1 to `m`, not only the ones that appear in the list.

## Coming Up With The Solution

### Example 1: two instruments

Take m = 2 and players 2, 2, 1, 2. Instrument 1 has 1 player and instrument 2 has 3. Only 1 band can be complete.

**Why this example?** The counts are far apart, so dividing the students by m gives a wrong answer of 2.

### Brute force

For each instrument, count its players by reading the whole list. With m = 100 and 100000 students that is 10 million checks.

### Optimal

Keep an array of size m + 1. Add 1 at index `p[i]` for every student. Then find the smallest value at indexes 1 to m.

## Writing The Solution

Read the input, call `fullBands`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:how-many-full-bands-today-run]]

The time complexity is O(n + m) and the extra space is O(m).

Common mistake: including index 0 in the minimum. It is always 0, so the answer becomes 0 every time.

**A team needing one of each is limited by the rarest type.**
