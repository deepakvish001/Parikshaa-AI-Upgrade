## Problem

**Repair a search so that it sees only what is on the notice board now.**

```text
Input       Output
1           3 2 7 1
6 2 2 2     4 3 3 2
7 1 0 5 0
7 2 0 1 1
3 1 0 2 2
9 1 0 4 1
9 2 1 0 0
4 1 0 0 3
1 0
0 1
```

The broken program picks the rows with scores 5 and 4 for the first question. The first is an old text of notice 7 and the second is notice 9, which is gone. The board really gives 3 and 7.

## Understand The Problem

- The largest version decides, not the place in the log.
- A removal counts only if it is the newest row of its notice.
- With fewer than `k` notices on the board, all are returned.

> **Note:** The second question of the sample comes out right in the broken program. A fault like this hides in a quick check.

## Coming Up With The Solution

### Example 1: one notice, three rows

Rows arrive as version 3 (text, score 4), version 1 (text, score 9), version 2 (removal). The largest version is 3, so the notice is on the board with score 4. The old 9 and the removal do not matter.

**Why this example?** Each tempting short cut fails here: best score, last row, and "ever removed".

### Brute force

For every row, search the log for a newer one. With 20,000 rows that is 400 million comparisons.

### Optimal

The order of the steps is the repair. First sort by notice and then version, and keep the last row of each notice. Next drop the ones with `gone` equal to 1. Only then score, with one matrix product for all questions, and cut to `k`. The kept rows are in order of id, so a stable sort settles ties.

## Writing The Solution

Read the input, call `find_notices`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n + q · n · d) and the extra space is O(q · n).

Common mistake: Dropping the removals first. Then the newest row left is the text from before the removal, and the dead notice is back.

**Decide what is true first, then search in it.**
