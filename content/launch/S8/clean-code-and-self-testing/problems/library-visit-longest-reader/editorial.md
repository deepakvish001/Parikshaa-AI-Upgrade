## Problem

**Find the member with the most minutes inside the library.**

```text
Input    Output
4 60     3 40
I 10 5
I 20 3
I 30 5
O 40 5
```

Member 5 is inside from 10 to 40, which is 30 minutes. Member 3 enters at 20 and never leaves, so 60 minus 20 is 40. Member 3 wins.

## Understand The Problem

- A second `I` while inside does not move the entry time.
- An `O` while outside does nothing.
- Open visits end at `close`.

> **Note:** A member can visit many times, so you add the times, not keep only one.

## Coming Up With The Solution

### Example 1: two visits and a mistake

Let closing be 50. Member 1 enters at 0, leaves at 10, enters again at 20, and another `I` at 25 is ignored. No exit follows, so the second visit is 50 minus 20, that is 30. The total is 40.

**Why this example?** It uses a repeated entry and an open visit together.

### Brute force

For each id, read the whole register again. With 100000 different ids this is 10^10 steps.

### Optimal

Keep a map of entry times for members inside and a map of totals. On `I`, store the time only if the member is not inside. On `O`, skip if not inside; otherwise add the difference and remove the entry. At the end add `close - entry` for those left, and compare by larger total, then smaller id. Start the best as `0 0`, so members with 0 minutes never replace it.

## Writing The Solution

Read the input, call `longestReader`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:library-visit-longest-reader-run]]

The time complexity is O(n) on average and the extra space is O(n).

Common mistake: forgetting the members who never left.

**Handle the bad lines first and return to the main path early.**
