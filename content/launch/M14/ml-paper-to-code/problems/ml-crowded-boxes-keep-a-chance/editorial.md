## Problem

**Clean boxes with three fading rules and compare the rules by average precision over several match limits.**

```text
Input                  Output
2                      2 1.50000000
1 1 hard 0.3 0.1 1     0.50000000
0.5                    3 2.03333333
3 2                    0.83333333
0 0 9 9 0.9
5 0 14 9 0.8
30 0 39 9 0.6
0 0 0 9 9
0 5 0 14 9
1 1 linear 0.3 0.1 1
0.5
3 2
0 0 9 9 0.9
5 0 14 9 0.8
30 0 39 9 0.6
0 0 0 9 9
0 5 0 14 9
```

The hard rule loses the second person. The linear rule keeps it with a lower score, and AP rises from 0.5 to 0.8333.

## Understand The Problem

- Both end pixels belong to a box, so widths and heights need the plus one.
- A detection keeps the score of the moment it was picked, and the AP list is sorted by it.
- An overlap equal to `value` counts as too much, and one equal to $\tau$ is a match.

> **Note:** The linear rule jumps at the limit: a box just under it keeps its whole score. The Gaussian rule has no jump, which is why the paper proposes it.

## Coming Up With The Solution

### Example 1: three detections, two true boxes

The list is hit, miss, hit. The precisions are 1, 1/2 and 2/3. The best later value is 1 at the first hit and 2/3 at the last: AP = (1 + 0.6667) / 2 = 0.8333.

**Why this example?** The miss in the middle shows that the precision is read from this place to the end, not only here.

### Brute force

Rebuild the list of waiting boxes after each pick with fresh overlaps, and search all later precisions for each hit. Fine for small images, slow for many.

### Optimal

One overlap table for an image gives one table of factors. Keep an array of current scores, take its maximum, multiply by the picked row, and mark picked and dropped boxes with -1. For the AP sort all detections of a class once with a stable sort. Take the best free truth from the overlap table and blank its column when it is used. A running maximum from the end gives the best later precision.

## Writing The Solution

Read the input, call `soft_nms`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(images · C · n^2 + q · detections · g) and the extra space is O(n^2).

Common mistake: Sorting the boxes once. A faded box can fall behind a weaker one, and then it would be picked too early and fade others wrongly.

**Do not throw a neighbour out at once: lower its score and let the ranking decide.**
