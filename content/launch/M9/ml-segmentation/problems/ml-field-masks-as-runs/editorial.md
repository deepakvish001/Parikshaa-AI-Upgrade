## Problem

**Turn masks into runs and back, and compare two huge masks from their runs alone.**

```text
Input     Output
3         0 2 1 1 2 2
E 2 4     0 1
1 0 0 1   1 1
1 1 0 1   1 0
D 3 2 3   5 5 2 0.250000
1 4 1
C 3 4
2 5 3
0 4 5 1
```

Reading by columns gives 1 1 0 1 0 0 1 1, so the code starts with 0. The compared masks share 2 of 8 covered places.

## Understand The Problem

- The even places of the runs count 0s, the odd places count 1s.
- Runs of `0` are allowed in what you read, but only in front in what you write.
- Two empty masks are equal, so their IoU is 1.

> **Note:** Datasets such as COCO also store masks by columns. A tool that reads the same numbers by rows shows a strange striped picture, not an error.

## Coming Up With The Solution

### Example 1: two stretches of canal

Runs 1 4 3 and 3 4 1. The ends are 1, 5, 8 and 3, 7, 8, together 0, 1, 3, 5, 7, 8. Only the piece from 3 to 5 is 1 in both, so 2 pixels are shared. The areas are 4 and 4, and the IoU is 2/6.

**Why this example?** It has pieces of all four kinds in one short line.

### Brute force

Unpack both lists and compare pixel by pixel. With 10^12 pixels this needs terabytes of memory and hours of time.

### Optimal

To encode, flatten the turned mask, find where neighbours differ and take the gaps. To decode, repeat 0, 1, 0, 1 by the runs and turn back. To compare, take running sums, put all ends in one sorted list and look at the pieces between them. The number of ends of a mask at or before a piece tells its value: odd is 1. The cost depends on the runs, not on the picture.

## Writing The Solution

Read each question, call the one of the three functions it asks for, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(H * W) to encode and decode, O((n + m) log(n + m)) to compare, and the extra space is O(H * W + n + m).

Common mistake: Counting only the ends before a piece and not one exactly at its start. Then every piece gets the value of the run that has just ended.

**Work where something changes, and skip everything in between.**
