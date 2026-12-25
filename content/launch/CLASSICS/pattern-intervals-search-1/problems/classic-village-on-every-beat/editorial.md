## Problem

**Find the smallest code that appears in every sorted list.**

```text
Input         Output
3 5           6
2 4 6 9 12
1 6 6 8 9
3 6 9 11 14
```

Code 6 is the first code of the first list that the other two lists also hold, so it is the answer.

## Understand The Problem

- Every list is sorted from small to large.
- A code repeated inside one list still counts as one list.
- If nothing is shared, the answer is `-1`.

> **Note:** Only codes of the first list can be the answer, so you never need to look at other values as candidates.

## Coming Up With The Solution

### Example 1: two short lists and a third

Take lists 1 5 7, 2 5 8 and 5 6 7. Candidate 1: the second list starts at 2, which is more than 1, so fail. Candidate 5: the second list moves to 5, and the third starts at 5. All three hold it.

**Why this example?** It shows that pointers stay where they are and are used again for the next candidate.

### Brute force

For every code of the first list, search each other list from its start. With two lists of 50000 codes this is about 2.5 billion comparisons.

### Optimal

Candidates come in increasing order, so in every other list the place to look only moves right. For candidate `x`, push the pointer past all smaller values. If a list runs out, no larger candidate can be found there, so answer `-1`. If every pointer shows `x`, return it. Each pointer moves at most `c` times, so the total is about `r · c`. A follow-up is binary search in each list, which helps when the first list is short.

## Writing The Solution

Read the input, call `commonVillage`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-village-on-every-beat-run]]

The time complexity is O(r · c) and the extra space is O(r).

Common mistake: counting the total number of copies of a code, so three copies in one list pass as three lists.

**When candidates only grow, pointers never need to go back.**
