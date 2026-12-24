## Problem

**From the reports of the servers, find the longest online run of the whole log.**

```text
Input     Output
4         6
5 2 1 2
3 3 3 3
4 2 0 2
6 0 4 4
```

Server 1 ends with 1 online minute, server 2 is fully online with 3, and server 3 starts with 2. Together they make 6.

## Understand The Problem

- The blocks are in order and have no gap between them.
- `best` already covers every run inside one block.
- A run that crosses a border uses the end of one block, full blocks, and the start of another.

> **Note:** This is the follow-up "what if the data does not fit on one machine". Four numbers per machine are enough.

## Coming Up With The Solution

### Example 1: a run through a full block

Take reports `(5, 0, 3, 3)`, `(2, 2, 2, 2)` and `(4, 1, 0, 1)`. The carried run is 3, then the full block makes it 5. The last block adds its start 1, so the answer is 6.

**Why this example?** It shows the one case where the carried run keeps growing: a block with no offline minute.

### Brute force

Rebuild the minutes and scan them. The blocks can hold thousands of billions of minutes, so this cannot work.

### Optimal

Read the reports in order with `run`, the online run that ends at the current border. A candidate is `run + start`, and another is `best`. Then, if the block is fully online (`start` equals `len`), `run` grows by `len`; otherwise it becomes `end`. Each report is used once, and nothing else is stored.

## Writing The Solution

Read the input, call `longestStretch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-online-stretch-server-run]]

The time complexity is O(m) and the extra space is O(1).

Common mistake: setting `run = end` for every block. A full block then forgets the minutes before it. Also use 64 bits.

**For split data, send a small summary that can be joined with its neighbour.**
