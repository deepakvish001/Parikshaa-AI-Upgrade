## Problem

**Among villages with a plot, find the one where all viewers together travel the least.**

```text
Input       Output
5           2 70
1 2 9 3 4
0 1 0 1 1
1 1 2 2
2 3 1 5
```

Village 1 has the smallest cost, 68, but no plot. Village 2 costs 70, which is the best one allowed.

## Understand The Problem

- Every viewer counts, so a village with 9 viewers pulls nine times as hard as one viewer.
- Roads have different lengths, and distance is measured in km.
- The cinema needs a plot, but the viewers may live anywhere.

> **Note:** The costs can be large, so keep them in 64-bit numbers.

## Coming Up With The Solution

### Example 1: moving along one road

Take villages with 2 and 6 viewers and one road of 4 km. At village 1 the cost is 6 times 4, which is 24. Move to village 2: 6 viewers come 4 km closer and 2 go 4 km farther. The change is 4 times (8 - 12) = -16, so the cost is 8.

**Why this example?** We did not add the distances again. One formula moved the cinema across the road.

### Brute force

Search the tree from every village with a plot. With 100000 plots this is about 10 billion steps.

### Optimal

First find size[v], the viewers in the subtree of v, from village n down to 2. The cost of village 1 is the sum of size[v] * length[v], because those viewers cross that road. Then go forward: cost[v] = cost[parent] + length[v] * (T - 2 * size[v]). The parent's cost is ready since its number is smaller. Finally scan the villages with a plot.

## Writing The Solution

Read the input, call `cinemaSpot`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cinema-plot-least-viewer-trave-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: looking for the cheapest village overall, or walking downhill and stopping there, without checking where plots are.

**Rerooting computes one root fully, then moves the root across one edge at a time.**
