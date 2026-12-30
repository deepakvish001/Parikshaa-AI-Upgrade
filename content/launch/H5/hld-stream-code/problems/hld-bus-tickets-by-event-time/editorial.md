## Problem

**Count sales in the window in which they happened, and decide when a count may be given out for good.**

```text
Input         Output
9             5 final 0 5 1
2 10 3        5 final 0 7 1
sale 0 5 4    6 late
sale 1 5 12   8 final 10 5 3
sale 0 5 13
sale 1 7 8
sale 1 5 15
sale 0 5 9
close 0
close 1
```

Depot 1 had only reached 12 after line 3, so the mark was 9 and window 0 waited. That is how the sale at 8 still got in.

## Understand The Problem

- The time of sale puts a sale into its window. The moment of arrival plays no part.
- The mark is a promise about the past: we no longer wait for anything before it.
- A larger `late` catches more late sales, but every result comes later. No value does both.

> **Note:** One slow feed holds back all results. That is the price for not losing its sales, and the reason why a feed that has ended must be closed.

## Coming Up With The Solution

### Example 1: a fast and a slow depot

Windows of 10, `late` 2. Depot 0 is at 50, depot 1 at 6: the mark is 4, nothing is final. Depot 1 sends 13: the mark is 11, and window 0 to 10 is final. Now a sale at 9 is late, one at 10 is not.

**Why this example?** With the newest sale of all depots, the mark would have been 48 and nearly all sales of depot 1 would have been refused.

### Brute force

Keep all sales and work out everything again after each line. With 2000 lines that is up to 2000 steps a line, and the memory never shrinks.

### Optimal

Keep the largest time of each open feed and the counts of open windows. `add` compares the end of the sale's window with the mark. `final` takes every window whose end is at or below the mark out of the memory and returns it. The mark never goes back, because largest times only grow and closing a feed only takes a value away. So a window that is gone can never open again, and no list of old windows is needed.

## Writing The Solution

Make one `Tickets`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(feeds + open windows) per line and the extra space is O(feeds + open windows).

Common mistake: Comparing the sale's own time with the mark. It throws away sales for windows that nobody has given out yet, and the counts are too small for no gain.

**Count by the time it happened, and give out only what the slowest input can no longer change.**
