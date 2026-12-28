## Problem

**Find the one exchange of a depot for a stall that lowers the total bill the most.**

```text
Input   Output
2       0 4 4
6 2     -1 -1 4
0 0
1 0
2 0
10 0
11 0
12 0
0 1
6 2
0 0
1 0
2 0
10 0
11 0
12 0
1 4
```

Both depots stand on the left side, so the right group pays 9, 10 and 11 until one depot moves into it.

## Understand The Problem

- The first number of the answer is a position in the depot list, the second a stall index.
- After a swap all stalls choose again, also those whose depot stays open.
- "Strictly smaller" decides between a swap and `-1 -1`.

> **Note:** A depot here is always a real stall, unlike a mean. So any distance works, and one far stall pulls it much less.

## Coming Up With The Solution

### Example 1: three stalls on a line

Stalls at 0, 5 and 6, depots at 0 and 5, bill 1. For the stall at 5 the first distance is 0 and the second 5. Close 5 and open 6: that stall pays min(1, 5) = 1, the others pay 0. The bill is again 1, so the answer is `-1 -1 1`.

**Why this example?** It uses both remembered distances and ends in a tie with the present bill.

### Brute force

For each pair, add up the whole bill. With 3,000 stalls and 1,000 depots there are 2 million pairs, each with 3 million distances.

### Optimal

Let `first` and `second` be a stall's two smallest depot distances. Column sums of min(new, `first`) serve all closing depots at once. For the closed depot add min(new, `second`) - min(new, `first`), summed over its own stalls. Each stall belongs to one depot, so this is a single pass over the table.

## Writing The Solution

Read the input, call `best_swap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 + n k) and the extra space is O(n^2).

Common mistake: Choosing the best stall to open first and the depot to close afterwards. The best pair may hold neither single best choice.

**Remember the second choice, and closing the first one costs nothing to work out.**
