## Problem

**Simulate cranes that push each other and report how far a given crane has travelled.**

```text
Input      Output
3 5 2 20   3
0 5 10     12
1 1 6      6
2 2
1 3 4
2 1
2 3
```

Crane 1 drives to 6 and moves crane 2 to 8. Later crane 3 comes to 4 and pushes everything left, so crane 1 has gone 12 and crane 3 has gone 6.

## Understand The Problem

- A push moves a crane only as far as the gap needs.
- The target of crane i can never leave `(i-1)g` to `L - (n-i)g`.
- The odometer adds every trip, in both directions.

> **Note:** With `b[i] = p[i] - (i-1)g` the rule becomes `b[i] ≤ b[i+1]`, with all values from 0 to `L - (n-1)g`.

## Coming Up With The Solution

### Example 1: one push in shifted values

Take gap 3 and positions 0, 3, 10. The shifted values are 0, 0, 4. Driving crane 1 to 6 sets the first two values to 6, and the third too, because 4 is smaller than 6. But if the rail limit is 5, all three become 5.

**Why this example?** The clamp and the run that is swallowed both show up.

### Brute force

For each command push the cranes one by one. With 30000 cranes and 30000 commands that is about 900 million steps.

### Optimal

After the shift, a move of crane i to value y sets a run of neighbours to y: to the right all values below y, to the left all values above y. Keep the cranes as runs of equal value in an ordered structure. A move splits at most one run and then removes every run it swallows, so over all commands the work is linear in n + q. While removing a run, its distance to y is the same for all its cranes, so add it to that index range in a Fenwick tree. A query reads one point.

## Writing The Solution

Read the input, call `railCranes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:gantry-cranes-on-one-rail-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: clamping x only to the rail, or storing the odometer in 32 bits.

**Remove fixed gaps first; then pushing becomes merging of equal values.**
