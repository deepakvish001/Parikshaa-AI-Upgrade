## Problem

**Join cards into patients along the matches, but never against a known fact.**

```text
Input
1
{"cards": [{"id": 1, "born": 1950}, {"id": 2, "born": 1950}, {"id": 3, "born": null}, {"id": 4, "born": 2012}, {"id": 5, "born": null}], "matches": [[1, 2, 95], [2, 3, 80], [1, 4, 60], [3, 1, 50]], "apart": [[4, 5]]}

Output
{"groups": [[1, 2, 3], [4], [5]], "refused": [[1, 4]]}
```

The first two matches build the group of 1, 2 and 3. The third would put 1950 and 2012 together.

## Understand The Problem

- A match speaks about two cards but decides about all cards of both groups.
- `None` contradicts nothing, but its group may know the year.
- The order matters: a strong match should be there before a weak one can get in its way.

> **Note:** Show the refused list to the front desk. A refused match with a high score usually means a birth year typed wrongly, and that can be mended.

## Coming Up With The Solution

### Example 1: the camp's helper between two families

Card 2 has no year. It joins 1950 with score 90. Card 3 joins 2012 with score 85. The match of 2 and 3 with score 55 looks harmless, since both cards have no year. Their groups have, so it is refused.

**Why this example?** This one weak match would have joined two families.

### Brute force

Keep the accepted matches and walk along them from both cards each time. With 3,000 matches every one can cost a walk through all cards.

### Optimal

Keep for each card its group, a shared list, and under the group's first card its year. A match compares the two years and looks whether a card of the smaller group has an apart partner in the larger one. Then the smaller list goes into the larger, so a card moves only a few times.

## Writing The Solution

Read the input, call `join_matches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m log m + (n + a) log n), plus the checks of refused matches and the extra space is O(n + m + a).

Common mistake: Joining everything first and looking for contradictions afterwards. Then you see a group with two years, but no longer which match was the wrong one.

**Before two groups become one, ask both groups and not only the two cards.**
