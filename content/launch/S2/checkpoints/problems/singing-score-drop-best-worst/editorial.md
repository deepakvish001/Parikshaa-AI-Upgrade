## Problem

**Add all scores except one highest and one lowest.**

```text
Input        Output
5            23
8 10 5 7 8
```

The five scores add up to 38. The highest is 10 and the lowest is 5, so 38 - 10 - 5 = 23.

## Understand The Problem

- Each judge gives one score.
- Exactly two scores are left out.
- Equal scores are still separate scores.

> **Note:** Subtracting a value once removes one copy of it, which is just what the rule asks.

## Coming Up With The Solution

### Example 1: four judges

Take scores 6, 2, 9, 6. The total is 23, the highest is 9 and the lowest is 2. The fair score is 23 - 9 - 2 = 12, the two sixes.

**Why this example?** The highest and lowest are in the middle of the list, so their places do not matter.

### Brute force

Arrange the scores from small to large by picking the smallest again and again, then add all except the ends. It works but costs O(n²).

### Optimal

Start the lowest and highest with the first score. Read each score once, add it to the total and update both. Subtract them at the end.

## Writing The Solution

Read the input, call `fairScore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:singing-score-drop-best-worst-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: starting the lowest at 0, which then stays 0 and removes nothing from the real lowest.

**You can leave values out of a sum by subtracting them.**
