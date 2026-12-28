## Problem

**Mark every found box as right, wrong or skipped, build the precision and recall curve of each class and line, and average it.**

```text
Input               Output
1                   0.83333333
3 4 2 1 area        -1.00000000
0.5                 0.83333333
0 0 0 0 0 4 4
1 0 0 0 0 4 4
1 0 1 10 0 14 4
0 0 0 0 4 4 0.9
0 0 0 0 4 4 0.8
1 0 10 0 14 4 0.7
1 0 0 0 4 4 0.6
```

The skipped box changes neither count. The last box is right, so precision goes from 1/2 to 2/3 at full recall, and the area is 1/2 times 1 plus 1/2 times 2/3.

## Understand The Problem

- Boxes of all photos of a class are in one list; only the matching looks at a photo.
- A second box on the same car is wrong.
- A class without a vehicle that counts is left out of the mean.

> **Note:** The score's size never matters, only the order it gives. A detector that halves all its scores keeps its AP.

## Coming Up With The Solution

### Example 1: four vehicles, a wrong box first

Marks: wrong, right, right, right. Precision is 0, 1/2, 2/3, 3/4 at recall 0, 1/4, 1/2, 3/4. From the back the best is 3/4 everywhere, so the area is 3 times 1/4 times 3/4, about 0.56.

**Why this example?** The curve climbs, and the raised curve lifts every earlier step.

### Brute force

For each class and line scan all vehicles for each box, and all steps for each reading. With 8,000 boxes, 6,000 vehicles and 10 lines that is hundreds of millions of steps.

### Optimal

Group the vehicles by class and photo, so that a box meets only a few. Keep one row of "taken" flags for each line and mark all lines in the same pass. Then cumulative sums give the counts, a running maximum from the back gives the raised precision, and the area is the sum of it at right boxes over G. For the grid, a binary search finds the first step that reaches each recall.

## Writing The Solution

Read the input, call `camera_map`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(D log D + L (pairs in one photo + D)) and the extra space is O(L T + D).

Common mistake: Comparing recall with 0.01, 0.02 and so on as decimals. Some equal values then differ in the last digit, and one reading of 101 is lost.

**Mark first, sweep once, look back from the end.**
