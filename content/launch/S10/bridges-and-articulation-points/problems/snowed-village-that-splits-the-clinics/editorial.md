## Problem

**List the villages whose closing separates two clinics that were connected.**

```text
Input   Output
5 5     2
.C..C   3 4
1 2
2 3
3 1
3 4
4 5
```

The ring 1-2-3 keeps its villages together, but village 3 is the only door to villages 4 and 5. So with clinics at 2 and 5, closing 3 or 4 parts them.

## Understand The Problem

- `clinic` marks the villages that matter. The other villages only carry traffic.
- A closed village does not count as one of the two separated clinics.
- Clinics in different pieces of the map were never connected, so they do not count together.

> **Note:** A village can split the map and still be harmless, when all clinics stay on one side.

## Coming Up With The Solution

### Example 1: a fork where one branch has no clinic

Take the line 1-2-3 with an extra road 2-4, and clinics at 1 and 3. Closing village 2 leaves the pieces 1, 3 and 4. Two of them hold a clinic, so 2 is risky. Closing 1, 3 or 4 leaves one piece, so nothing else is listed.

**Why this example?** The branch to 4 is cut off but holds no clinic, so it must not be counted.

### Brute force

Close each village in turn and label the whole map again. With 60000 villages this is billions of steps.

### Optimal

Run a depth-first search on every piece, with visit times and low values. Count the clinics in every subtree while the search returns. When village v closes, a child subtree becomes its own piece exactly when `low[child] >= tin[v]`. All other children stay joined to the part above v. So the rest piece holds the clinics of the whole component, minus the cut-off ones, minus one if v itself has a clinic. Count the pieces with at least one clinic. The village is risky when the count is 2 or more. The same rule works for the first village of a search, whose rest piece is empty.

## Writing The Solution

Read the input, call `splittingVillages`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:snowed-village-that-splits-the-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: listing every cut village, or counting the closed village's own clinic in the rest.

**A cut vertex tells you that pieces appear; counting tells you which pieces matter.**
