## Problem

**Settle the boxes of each class one by one, strongest first, and drop or fade the boxes that overlap the one just settled.**

```text
Input                Output
2                    0.000000 0.900000 0.700000 0.600000
4 hard 0.5 0.5 0.3   0.900000 0.000000 0.560516
0 0 4 2 0.8000 1
1 0 5 2 0.9000 1
1 0 5 2 0.7000 2
3 0 7 2 0.6000 1
3 soft 0.5 0.5 0.2
0 0 4 2 0.9000 0
0 0 4 2 0.8000 0
2 0 6 2 0.7000 0
```

The 0.9 box covers 6 of 10 units with the first box, so IoU is 0.6 and the first box goes. With the last box it is 4 of 12, under the line.

## Understand The Problem

- The answer keeps the input order, with 0 for a dropped box.
- A dropped box never drops another one.
- The classes do not see each other.

> **Note:** In a crowded lot two real cars can overlap by half in the picture. A hard line then loses one of them; fading only lowers its score.

## Coming Up With The Solution

### Example 1: three boxes in a row

Scores 0.9, 0.8 and 0.5, sigma 0.5. The first is settled. The second overlaps it by 0.7 and falls to 0.8 times exp(-0.98), about 0.30. The third overlaps it by 0.1 and stays near 0.49, so it is settled second.

**Why this example?** The order changes after a round, which a single sort at the start would miss.

### Brute force

Python loops work out one overlap at a time. With 4,000 boxes of one class that is about 8 million overlaps, several seconds.

### Optimal

Take one class. Find the highest score with an argmax, which returns the first one on a tie. Work out its overlap with all waiting boxes in one step, then either mask or multiply. Shrink all the arrays with the same mask. When the highest score is under the cut, stop: scores never rise, and such a box can only touch boxes that are weaker still.

## Writing The Solution

Read the input, call `thin_boxes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2) and the extra space is O(n).

Common mistake: Sorting once and walking down the list. That is right for hard mode only.

**Pick, compare with everyone at once, shrink, and look for the highest again.**
