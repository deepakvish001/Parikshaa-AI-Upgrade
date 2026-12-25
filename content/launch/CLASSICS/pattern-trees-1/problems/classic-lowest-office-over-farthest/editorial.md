## Problem

**Find the lowest office that covers all the farthest offices, and their depth.**

```text
Input   Output
5       2 2
2 3
4 5
0 0
0 0
0 0
```

Offices 4 and 5 are two hand-overs from office 1 and no office is farther. Both hang under office 2, so the answer is office 2 and depth 2.

## Understand The Problem

- `left[i]` and `right[i]` are the offices directly below `i`; 0 means none.
- Depth counts hand-overs, so office 1 has depth 0.
- With one farthest office the answer is that office.

> **Note:** The numbers of the offices say nothing about their place, so a child may have a smaller number than its parent.

## Coming Up With The Solution

### Example 1: two arms of equal length under one stem

Take a head office 1 with only a right office 2, and office 2 with offices 3 and 4. Offices 3 and 4 have height 1 each. Office 2 sees equal sides, so it chooses itself and has height 2. Office 1 sees height 0 on the left and 2 on the right, so it takes office 2.

**Why this example?** The head office covers everything, but it is not the lowest one that does. The walk shows how the choice travels up unchanged.

### Brute force

For each office, list everything below it and check whether all farthest offices are in the list. This is correct, but on a chain of 60000 offices it costs more than a billion steps.

### Optimal

Look at one office. If its left side is taller, every farthest office under it is on the left, so the answer for it is the answer of the left side. The same holds for the right. If both sides have the same height, farthest offices lie on both sides, so only this office covers them. Handle offices after their children, using a list built from the top, and keep the height and the choice together. One visit per office gives O(n), and no deep recursion is needed.

## Writing The Solution

Read the input, call `lowestOffice`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-lowest-office-over-far-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: computing the height again for every office on the way down. It looks short, but a chain makes it quadratic.

**Return two facts from each subtree at once and you never walk it twice.**
