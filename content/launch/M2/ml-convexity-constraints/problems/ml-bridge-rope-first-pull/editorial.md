## Problem

**Find the first measured place where the slope of the rope falls, and by how much.**

```text
Input       Output
2           -1 0.000000000
4           1 1.000000000
0 2 3 7
9 5 4 2
4
0 1 5 6
0 3 11 15
```

In case 1 the slopes -2, -1 and -0.5 never fall. In case 2 the slope goes from 3 to 2 at place 1, so the drop is 1.

## Understand The Problem

- The slope of a stretch is its rise divided by its own gap.
- Equal slopes are fine: a straight line is convex too.
- The answer is the place between the two slopes, so its index is one more than the index of the slope before it.

> **Note:** Readings can only show that a curve is not convex. Between two places the rope could still do anything.

## Coming Up With The Solution

### Example 1: four posts of a fence rope

Places 0, 4, 5, 7 with the heights 8, 4, 2, 4. The slopes are -4/4 = -1, -2/1 = -2 and 2/2 = 1. The slope falls from -1 to -2 at place 1, so the answer is 1 with the drop 1.

**Why this example?** The rises are -4, -2 and 2. They only climb, so someone who forgets the gaps sees nothing wrong.

### Brute force

Visit every middle place and compare the pieces on its two sides. This takes one pass and is already fast enough; whole numbers even avoid the division.

### Optimal

`np.diff` gives all rises and all gaps, and one division gives the slopes. Subtract each slope from the one before it. The first result above the margin is at the wanted place, and a row without such a result means the shape is convex.

## Writing The Solution

Read the input, call `first_pull`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Taking the second difference of the heights. That test is made for equal gaps and gives false alarms, and misses, when the gaps differ.

**Convex means the slopes never fall, and a slope needs its own gap.**
