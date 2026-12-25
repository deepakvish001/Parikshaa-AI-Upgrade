## Problem

**After changes of case numbers, add up, over all cases, last place minus first place inside l..r.**

```text
Input       Output
5 5         6
7 4 7 4 7   6
2 1 5       2
1 3 4
2 1 5
1 5 4
2 3 5
```

In the first question case 7 reaches from 1 to 5 and case 4 from 2 to 4, which gives 4 + 2 = 6.

## Understand The Problem

- Only places inside the stretch count.
- A change alters one place; every file stays where it is.
- Case numbers are large, so keep them in a map or compress them.

> **Note:** The first and last place of a case are hard to keep under changes. The gaps between neighbours are easy.

## Coming Up With The Solution

### Example 1: one case with three files

A case at places 2, 5 and 9 has gaps 3 and 4. For the stretch 1 to 9 the sum is 7. For 3 to 9 only the gap from 5 to 9 is inside, so 4, which is 9 minus 5.

**Why this example?** The stretch cuts the case in the middle, and the gaps still give exactly last minus first.

### Brute force

Walk over the stretch for every question. With 30000 places and entries this is hundreds of millions of steps with a hash map, too slow.

### Optimal

The spread is the sum of the gaps between neighbouring files of the case, so the total is the sum of `v − u` over all neighbour pairs with `l ≤ u` and `v ≤ r`. Keep the places of each case sorted. A change removes up to three gaps and adds up to three. Treat them as points with positive or negative weight on a timeline with the questions. Divide and conquer over the timeline: for gaps in the left half and questions in the right half, go through them from large `u` to small and use a Fenwick tree over `v`. Sort by `u` only once and keep that order while splitting by time.

## Writing The Solution

Read the input, call `spreadTotals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:court-scattered-case-files-spr-run]]

The time complexity is O((n + q) log (n + q) log n) and the extra space is O(n + q).

Common mistake: forgetting the gap that joins the two neighbours when a file leaves a case, or the gap that is split when one arrives.

**When last minus first is hard to maintain, sum the neighbour gaps instead.**
