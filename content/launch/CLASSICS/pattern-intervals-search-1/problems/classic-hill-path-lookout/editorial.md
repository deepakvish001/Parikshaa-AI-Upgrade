## Problem

**Find any one stone that is higher than its neighbours, reading only a few heights.**

```text
Input                        Output
12                           6
2 5 3 4 7 9 6 1 8 10 12 11
```

Stone 6 has height 9 with 7 before it and 6 after it, so it qualifies. Stones 2 and 11 would also be accepted.

## Understand The Problem

- Heights of neighbours are never equal, so every step is a rise or a fall.
- Outside the path counts as lower than anything.
- Any one lookout stone is a right answer.

> **Note:** The path need not be sorted. Halving still works, because we only need one stone, not a given value.

## Coming Up With The Solution

### Example 1: seven stones

Take 1, 3, 6, 4, 2, 5, 8. The middle stone is 4 high and the next one is 2: it falls, so keep the left part 1, 3, 6, 4. Its middle 3 rises to 6, so keep 6, 4. Now 6 falls to 4, so only 6 is left.

**Why this example?** The path has two peaks, 6 and 8, and the search settles on one of them without seeing the other.

### Brute force

Walk from the start until a stone beats both neighbours. It is correct but may read all `n` heights.

### Optimal

Keep a range that surely has a lookout stone. Look at the middle stone and the next one. If the path rises, climbing right must reach a top, because at the end the land drops: keep `mid + 1` to `high`. If it falls, keep `low` to `mid` for the same reason. One stone remains after about 17 steps. Interviewers often ask next for a peak in a grid.

## Writing The Solution

Read the input, call `peakStone`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-hill-path-lookout-run]]

The time complexity is O(log n) and the extra space is O(1).

Common mistake: looking for the highest stone, or forgetting that the first and last stones can be the answer.

**Follow the slope upward; a rise always leads to a peak.**
