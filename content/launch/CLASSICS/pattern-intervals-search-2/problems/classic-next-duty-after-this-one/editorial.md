## Problem

**For every duty, find the earliest starting duty that begins at or after its end.**

```text
Input   Output
4       -1 3 4 4
50 60
10 30
30 45
46 46
```

The starts in order are 10, 30, 46, 50, belonging to duties 2, 3, 4, 1. Duty 1 ends at 60, after all starts, so -1. Duty 2 ends at 30, which is the start of duty 3. Duty 3 ends at 45 and the first start not smaller is 46. Duty 4 ends at 46, its own start.

## Understand The Problem

- Duty numbers follow the book, not the time.
- Starting exactly at the end is allowed.
- Starts are all different, so there is only one best duty.

> **Note:** Only the starts are searched. The ends are just the values we look for.

## Coming Up With The Solution

### Example 1: a book in mixed order

Take duties (8, 9), (2, 3), (3, 8). Put the starts in order: 2, 3, 8 with numbers 2, 3, 1. For end 9, no start is large enough, so -1. For end 3, the first start at least 3 is 3, duty 3. For end 8, it is 8, duty 1. The answer is -1 3 1.

**Why this example?** The book order differs from time order, two ends match a start exactly, and one duty has no next.

### Brute force

For each duty, scan all duties and remember the smallest start that fits. That is 1.6 billion checks for 40000 duties.

### Optimal

Make pairs of start and duty number and sort them by start. For an end `x`, keep a range `low` to `high`. If the start in the middle is smaller than `x`, everything up to the middle is too early, so move `low` past it. Otherwise move `high` to the middle. When they meet, `low` is the first start not smaller than `x`. If it is past the last pair, answer `-1`, else the number stored there.

## Writing The Solution

Read the input, call `nextDuty`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-next-duty-after-this-o-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: answering with the position in the sorted list. The question asks for the number in the duty book.

**Sort once with the original numbers, then answer each question by halving.**
