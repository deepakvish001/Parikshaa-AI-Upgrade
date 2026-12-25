## Problem

**How many scores of a high-to-low list are inside a range, and where does that block start?**

```text
Input            Output
5 3              3 2
90 80 80 70 60   1 1
70 80            0 0
85 100
61 69
```

The range 70 to 80 covers the two 80s and the 70, in seats 2, 3 and 4, so the answer is 3 students starting at seat 2.

## Understand The Problem

- The list goes from high to low, not the usual way round.
- Both ends of the range are included.
- An empty block is written as `0 0`, not as the place where it would be.

> **Note:** the searches must use the same order as the list.

## Coming Up With The Solution

### Example 1: repeats at both ends

Take the list 9 7 7 5 5 and the range 5 to 7. The first seat of the block holds the first score that is not greater than 7: seat 2. The block ends before the first score that is smaller than 5: there is none, so it ends after seat 5. That gives 4 students from seat 2.

**Why this example?** both limits are repeated in the list, so a search that stops one step early or late is seen at once.

### Brute force

Visit every seat for every mentor and count. With 60000 seats and 40000 mentors that is over two thousand million checks, far too many.

### Optimal

Binary search needs the list and the comparator to agree. With `greater<int>()`, `lower_bound(hi)` returns the first score that is not above `hi`. `upper_bound(lo)` returns the first score that is below `lo`. The distance between the two iterators is the count, and the distance from `begin()` plus one is the seat. Each mentor costs about 16 steps at each end. If both iterators are equal, nobody is in the range.

## Writing The Solution

Read the input, call `seatRange`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log n) and the extra space is O(1).

Common mistake: using `lower_bound` or `upper_bound` for both ends the wrong way round, so students with exactly `lo` or `hi` are lost.

**On a list in descending order, pass `greater<int>()` and let the upper value come first.**
