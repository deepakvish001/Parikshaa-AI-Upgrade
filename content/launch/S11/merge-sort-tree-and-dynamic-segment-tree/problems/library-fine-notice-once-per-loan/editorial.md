## Problem

**For every event that takes days away, count the loans that become late in it.**

```text
Input       Output
5 4         1
3 7 2 9 2   1
1 1 4 2     4
1 2 5 2
2 3 4
1 1 5 5
```

Book 3 is the only loan that reaches 0 in the first event. Book 5 is the only new one in the second, because book 3 was already counted. After book 3 is issued again with 4 days, taking 5 days makes four loans late.

## Understand The Problem

- A loan is counted at the moment its days left reach 0 or less.
- A late loan stays silent until it is issued again.
- Events of type 2 print nothing.

> **Note:** The days taken away add up to far more than a 32-bit number can hold, so choose the value of a removed book with care.

## Coming Up With The Solution

### Example 1: one block of four books

Take days 6, 2, 9, 4. Taking 3 days from all gives 3, -1, 6, 1. The smallest value is -1, so we walk down and find one late book, and remove it. The smallest is now 1. Taking 1 day gives 2, late, 5, 0. Again the walk finds exactly one book.

**Why this example?** The block is changed with one lazy step, and we go down only when its minimum says there is something to report.

### Brute force

Loop over the whole range in every event. With 30000 events over 30000 books that is about 900 million steps.

### Optimal

A book crosses 0 once for every time it was issued, so there are at most n + q notices in total. That is small enough to walk to each one. Store the minimum days left in a segment tree. An event subtracts lazily on the O(log n) nodes that cover the range. In each of them, go down while the minimum is 0 or less. At a leaf, count the book and set it to a huge value so the minimum ignores it. Issuing again pushes the pending values down the path, writes the new days, and recomputes the minima.

## Writing The Solution

Read the input, call `overdueNotices`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:library-fine-notice-once-per-l-run]]

The time complexity is O((n + q) log² n) and the extra space is O(n).

Common mistake: writing the new days into a leaf without pushing the old subtractions first. They later fall on the new loan.

**If each element can be reported only a few times, walking to every report is cheap enough.**
