## Problem

**Order the files, and maybe send one away, to make the total cost smallest.**

```text
Input    Output
4        27
4 2 12
2 3 20
1 1 9
3 1 4
```

In the best order the second file comes first. Sending the first file saves its own 14 rupees and 4 rupees on the file behind it, for a fee of 12.

## Understand The Problem

- File `i` costs `c[i]` times the minute at which it is finished.
- Sending a file costs only its fee `h[i]`, and at most one can be sent.
- The total can pass 2^31, so use 64 bits.

> **Note:** The order and the choice of the sent file can be solved one after the other.

## Coming Up With The Solution

### Example 1: two files

Take files with `t = 1, c = 1` and `t = 2, c = 4`, with large fees. The second has the smaller `t / c`, so do it first: it costs 8, then the other costs 3. The total is 11. In the other order it is 1 + 12 = 13.

**Why this example?** The shorter file should not go first here, because the longer one is much more costly to leave open.

### Brute force

Try every order and every file to send. That is more than n factorial tries, so it works only for about 8 files.

### Optimal

Swap two neighbours `a` and `b`: only their own two costs change. Putting `a` first is better when `t[a] × c[b] < t[b] × c[a]`, so sort by `t / c`. Removing one file does not change which of two other files should come first. So the same sorted order is best for the rest. Sending file `i` saves `c[i] × F[i]`, plus `t[i]` times the sum of `c` of all files after it. Walk the sorted list once, keep the finish time and the remaining sum, and take the largest saving minus the fee, or zero.

## Writing The Solution

Read the input, call `leastLoss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:panchayat-files-one-sent-away-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting the files that stand behind the sent one. They all finish `t[i]` minutes earlier.

**Find the order with a swap of neighbours, then ask what one removal changes.**
