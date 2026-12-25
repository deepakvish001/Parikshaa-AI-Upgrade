## Problem

**Make the line as large as possible while still smaller than now, using at most one swap.**

```text
Input       Output
5           1 7 4 6 9
1 9 4 6 7
```

Behind 9 stand 4, 6 and 7, all smaller. Taking 7 keeps the second place as large as it can be, and nothing before it changes.

## Understand The Problem

- A smaller line is decided by the first place that differs.
- One swap is optional: an increasing line stays as it is.
- Equal numbers can stand in several places, and then the choice of copy matters.

> **Note:** The values go up to a million, so they cannot be treated as single digits.

## Coming Up With The Solution

### Example 1: a repeated smaller number

Take 5 2 2 3. The last drop is at the 5. Behind it the largest smaller number is 3, so swap them: 3 2 2 5. For 4 1 1 the largest smaller number is 1, and we take its first copy: 1 4 1, which is larger than 1 1 4.

**Why this example?** It shows that with copies the leftmost one gives the larger line, a case many solutions miss.

### Brute force

Swap every pair, compare each new line with the start and keep the best. With 100000 players this is billions of pairs.

### Optimal

The changed place should be as far back as possible. Behind the last drop the numbers never decrease from left to right, so no swap inside that part makes it smaller. So `i` is the last index with `a[i] > a[i+1]`. Put there the largest smaller value from behind. Among equal copies take the leftmost, because the bigger number `a[i]` then moves as far forward as it can.

## Writing The Solution

Read the input, call `oneSwapDown`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-larger-jersey-line-one-run]]

The time complexity is O(n) and the extra space is O(1) besides the line.

Common mistake: taking the rightmost copy of the chosen value, which sends the large number to the back and makes the line smaller than needed.

**Change the latest possible place, by the smallest possible amount.**
