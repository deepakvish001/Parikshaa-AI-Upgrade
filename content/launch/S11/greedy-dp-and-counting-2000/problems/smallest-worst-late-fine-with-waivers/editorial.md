## Problem

**Waive at most `k` files so that the largest fine is as small as possible.**

```text
Input   Output
3 1     3
4 4 2
3 3 5
3 5 3
```

With the first file waived only the third file is late, by one minute at rate 3.

## Understand The Problem

- The answer is the biggest single fine, not the sum.
- A waived file takes no desk time.
- A file finished exactly at its due minute has no fine.

> **Note:** Choosing the files to waive and choosing the order are hard together. A limit on the fine separates them.

## Coming Up With The Solution

### Example 1: a limit of 4

Take files `(3, 3, 1)`, `(5, 4, 1)` and `(2, 6, 2)` and the limit `X = 2`. The last minutes are 5, 6 and 7. The first file brings the work to 3, fine. The second brings it to 8, past 6, so the longest, the second, is waived and the work is 3 again. The third brings it to 5, fine. So limit 2 needs one waiver.

**Why this example?** The file that breaks a limit is not always the newest one, so the longest must be found.

### Brute force

Try every set of waived files. With 20000 files that is far too many sets.

### Optimal

With fine limit `X`, file `i` must end by `d[i] + floor(X / w[i])`. So each limit is a plain deadline problem, and a larger limit never needs more waivers: binary search on `X`. For one limit, take files by their last minute and add each to a max-heap. When the total work passes the current last minute, remove the longest file. That removes one file, as few as possible, and frees the most time for the rest.

## Writing The Solution

Read the input, call `smallestWorstFine`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smallest-worst-late-fine-with-run]]

The time complexity is O(n log n · log A), A is the largest possible fine and the extra space is O(n).

Common mistake: waiving the files with the highest rates first. A short urgent file with a high rate costs little to keep.

**When the largest penalty must be small, fix the penalty and turn it into deadlines.**
