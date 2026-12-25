## Problem

**Count the diary positions whose removal leaves a diary that appears in the recording in order.**

```text
Input       Output
4 5         2
3 1 2 4
3 2 1 4 9
```

In the first sample, only the codes 1 and 2 can be struck, because they are the two that stand in the wrong order in the recording. The answer is 2.

## Understand The Problem

- The kept entries must appear in the same order, not next to each other.
- Choices are positions, so equal codes are counted separately.
- When the diary already fits, every position counts.

> **Note:** Matching as early as possible is always safe for a front part, and as late as possible for a back part.

## Coming Up With The Solution

### Example 1: one stray entry in the middle

Take the diary 1 9 2 and the recording 1 5 2. The front part 1 needs one call, and the back part after the 9 starts at the third call. They do not overlap, so striking 9 works. Striking 1 or 2 keeps the 9, so the answer is 1.

**Why this example?** It shows the two halves being placed from opposite ends.

### Brute force

Strike every entry and match the rest again. With 60000 entries and calls this is billions of steps.

### Optimal

Scan the recording once from the left and note after how many calls each prefix of the diary is complete. Scan once from the right and note where each suffix starts at the latest. Entry i can be struck exactly when the prefix before it ends before the suffix after it starts.

## Writing The Solution

Read the input, call `strikeChoices`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-wrong-entry-in-diary-run]]

The time complexity is O(n + m) and the extra space is O(m).

Common mistake: striking only the first entry at which the greedy match gets stuck. An earlier entry can also free the way.

**To delete one item, join a best prefix with a best suffix.**
