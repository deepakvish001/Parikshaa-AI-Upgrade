## Problem

**Link the boxes of each photo to the living tracks by overlap, and report a track number for each box.**

```text
Input       Output
1           0 0
4 0.3 1 2   2 1
2           1
0 0 4 2     2 0
10 0 14 2
2
11 0 15 2
1 0 5 2
1
2 0 6 2
2
12 0 16 2
20 0 24 2
```

Both boxes of photo 2 move by one unit, so they share 6 of 10 units with their old places. The box order changed, but the numbers follow the cars.

## Understand The Problem

- Numbers are given even to tracks that are not sure yet, so a reported number can jump.
- A waiting track still has its old box and all its hits.
- A box is linked to one track at most.

> **Note:** The line is a promise about speed. When a car moves further between two photos than the line allows, it gets a new number.

## Coming Up With The Solution

### Example 1: two tracks, one box

Track 1 has overlap 0.33 with the box, track 2 has 0.82. The best pair is track 2, so track 1 misses this photo. Letting track 1 choose first would swap the two cars.

**Why this example?** It shows why the largest overlap of the whole table comes first, not the best of the first row.

### Brute force

Write down every pair, sort by overlap and by the tie rule, and walk down the list. It is right; the Python loops cost most in a crowded photo.

### Optimal

Keep the tracks as arrays in the order of their numbers; new tracks go at the end, so the order holds by itself. Build the table of overlaps with broadcasting. An argmax reads row by row, so on a tie it gives the smaller track number and then the smaller box index. Blank the row and the column, and repeat until the best is under the line. Then age, end, start, report.

## Writing The Solution

Read the input, call `follow_cars`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(sum over photos of tracks times boxes times links) and the extra space is O(tracks times boxes).

Common mistake: Ending a track when `missed` reaches `max_age`. It ends only when it goes past it.

**The best pair first, patience for the hidden, and a new number for the rest.**
