## Problem

**Give the last station of every row of the map.**

```text
Input               Output
8                   1 3 4 6
1 2 3 5 4 -1 -1 6
```

Row 0 is 1. Row 1 is 2 and 3, so 3 is seen. Row 2 is 5 and 4, so 4. Row 3 has only 6.

## Understand The Problem

- Each number is a station, and `-1` means no line on that side.
- A row is all stations at the same number of stops.
- The answer has as many numbers as there are rows.

> **Note:** The station seen in a lower row may belong to the left half of the map, when the right half is shorter.

## Coming Up With The Solution

### Example 1: a long left side and a short right side

Take `3 6 9 2`. The rows are 3, then 6 9, then 2. The painter sees 3, then 9, then 2. Station 2 is under the left branch, yet nothing stands to its east.

**Why this example?** It shows that following only right lines gives the wrong answer.

### Brute force

Record for every station its row and its path of left and right turns. Sort each row by the path and take the last one. This works, but the paths get long on a deep map.

### Optimal

Keep the current row as a list, in west to east order. Its last item is what the painter sees. Build the next row by adding, for each station, the left child and then the right child. The order stays west to east. Stop when the next row is empty.

## Writing The Solution

Read the input, call `eastView`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:photo-from-east-of-station-map-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: walking only the right child from the junction. It stops early when the right side is short.

**A side view is one node per level: the first or the last of the level.**
