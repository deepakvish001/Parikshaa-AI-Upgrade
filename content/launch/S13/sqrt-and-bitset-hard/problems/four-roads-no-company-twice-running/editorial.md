## Problem

**Count the loops of four roads in which no two neighbouring roads belong to the same company.**

```text
Input   Output
4 6 3   2
1 2 1
2 3 2
3 4 1
1 4 2
1 3 3
2 4 2
```

With all six roads between four junctions there are three loops. The loop 1-3-2-4 pays company 2 three times in a row, so 2 remain.

## Understand The Problem

- Opposite roads may share a company; only neighbouring roads may not.
- The last road and the first road are neighbours too.
- A loop is one drive, whatever its start and direction.

> **Note:** `m` is at most 40000, but one junction can have all these roads.

## Coming Up With The Solution

### Example 1: two trips between the same ends

Take trips A-x-B with companies 1, 2, then A-y-B with 2, 1, and A-z-B with 1, 3. There are 3 pairs. Trips x and z clash at A. No pair clashes at B. So 2 loops are good.

**Why this example?** The rule inside a trip and the rule between two trips are separate.

### Brute force

Trying every pair of roads at every junction costs about 800 million trips when one junction has 40000 roads.

### Optimal

Cut each loop at its highest corner `u` in degree order and the corner `w` opposite to it. A good trip `u-v-w` has two different companies. For each `w` count the pairs of good trips, minus pairs with the same first company, minus pairs with the same last company, plus pairs with both the same. The middle `v` has no more roads than `u`, so there are about `m · √(2m)` trips, near 11 million.

## Writing The Solution

Read the input, call `tollLoops`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:four-roads-no-company-twice-ru-run]]

The time complexity is O(m · √m) and the extra space is O(m + n · k²).

Common mistake: forgetting to add back the pairs that clash at both ends.

**Let the busiest corner do the counting, and no junction is the middle too often.**
