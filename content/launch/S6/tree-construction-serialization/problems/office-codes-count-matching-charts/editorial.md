## Problem

**Count the charts that give both lists of post codes.**

```text
Input   Output
3       2
1 1 2
1 2 1
```

Head 1 can be the first or the third entry of list two. The first gives a head with only a right side, the third a head with only a left side, and each fits once.

## Understand The Problem

- Codes are not names: many desks can share one.
- Shapes that place the same codes differently count as different charts.
- Lists from mistaken copying may fit nothing.

> **Note:** With different codes there is at most one chart. Repeats create several choices for the head.

## Coming Up With The Solution

### Example 1: two equal codes

Take 4 4 and 4 4. The head is 4. If it is the first entry of list two, the other desk is its right helper. If it is the second, the other desk is its left helper. So there are 2 charts.

**Why this example?** Even the smallest repeat already gives two answers.

### Brute force

Build every tree shape and compare. The number of shapes for 60 desks is far beyond any computer.

### Optimal

A piece is given by a start in each list and a length. Its head is the first code of list one. Every place in the second piece with that code is a possible split: the left side has that many desks. Multiply the counts of both sides and add over all places. Save every piece, so it is solved once.

## Writing The Solution

Read the input, call `countCharts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:office-codes-count-matching-ch-run]]

The time complexity is O(n^4) at worst, far less in practice and the extra space is O(n^3).

Common mistake: taking only the first matching place. That answers for different codes, not for repeated ones.

**When a choice is not fixed, try every choice and multiply the independent sides.**
