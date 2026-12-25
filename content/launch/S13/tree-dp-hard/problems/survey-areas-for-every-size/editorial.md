## Problem

**For every K, get the most paid areas of at least K chambers and then the largest mouth area.**

```text
Input       Output
6           5 1
1 1 2 2 3   2 1
            1 3
            0 6
            0 6
            0 6
```

For K = 3 only the part 2-4-5 is large enough, so chambers 1, 3 and 6 stay in the mouth area.

## Understand The Problem

- The mouth area is never paid, even when it is large.
- The mouth area can shrink and grow again as K grows.

> **Note:** For one K, come up the tree and carry the chambers that have no area yet. Close an area as soon as K are there. Waiting never helps: an area closed later leaves no more for the chambers above.

## Coming Up With The Solution

### Example 1: a line of 7

For K = 3 areas close after 3 and 6 chambers, so 2 teams and 1 chamber is left. For K = 2 they close after 2, 4 and 6: 3 teams and again 1.

**Why this example?** K = 3 closes only 7 / 3 times.

### Brute force

One pass for each K takes n² = 3.6 · 10^9 steps.

### Optimal

Handle all K at once. At a chamber whose part has S chambers, K > S has carried S, so only K ≤ S need cells. Take over the array of the largest child. Add the other children cell by cell: O(n log n) in all. For K above a side part's size, the whole side part is added: that is one common shift. Each K closes at a known value of the shift, so put it in the list of that value. If a side part has delayed it, put it in a later list.

## Writing The Solution

Read the input, call `surveyAreas`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:survey-areas-for-every-size-run]]

The time complexity is O(n log n) and the extra space is O(n log n).

Common mistake: filling a range of K because its ends have the same number of teams. The mouth area differs inside.

**Count the events, not the steps between them.**
