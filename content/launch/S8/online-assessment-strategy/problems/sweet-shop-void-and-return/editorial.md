## Problem

**Follow the cashier's keys and print the bill total after each one.**

```text
Input   Output
7       40
S 40    65
S 25    40
V       0
V       40
B       50
S 10    50
B
```

After two scans the total is 65. Two voids make it 40 and then 0. B returns 40. A new scan of 10 gives 50, and the last B has nothing to return.

## Understand The Problem

- `V` removes from the bill, `B` adds back to it.
- A scan destroys the memory of voided items.
- Useless keys still print a line.

> **Note:** Read a line by its first letter. Only `S` carries a number.

## Coming Up With The Solution

### Example 1: two items, one void, one return

`S 6`, `S 2`, `V`, `B`, `V` give totals 6, 8, 6, 8, 6.

**Why this example?** The same item moves out, in and out again, so the two piles are both used.

### Brute force

Keep the items in a list and add all of them after each key. With 80000 scans that is over 3 billion additions. It is a fair first submit for the small tests.

### Optimal

`bill` and `gone` are stacks, because the newest item is always the one that moves. `S` pushes on `bill` and empties `gone`. `V` moves one item to `gone`, `B` moves one back. Change `total` by that price only.

## Writing The Solution

Read the input, call `billTotals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sweet-shop-void-and-return-run]]

The time complexity is O(q) and the extra space is O(q).

Common mistake: forgetting to empty `gone` on a scan. The sample test still looks right until a `B` follows a scan.

**Undo and redo are two stacks, and a new action clears the redo one.**
