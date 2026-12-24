## Problem

**Rent one item from every counter, within the budget, with the most comfort.**

```text
Input       Output
4 9         23
2 2 6 4 9
2 1 4 3 7
2 2 3 3 8
2 1 2 2 5
```

Every counter gives one item, the rents stay within 9, and the best total comfort that fits is 23.

## Understand The Problem

- Every counter must give exactly one item.
- Only the total rent is limited.
- `-1` means no full choice fits.

> **Note:** A counter cannot be skipped, so the impossible amounts must stay marked.

## Coming Up With The Solution

### Example 1: a costly first pick

Take budget 6 and two counters: jackets (5 rupees, 9) or (2, 4), and shoes (5, 8) or (4, 7). The good jacket leaves only 1 rupee, too little. The cheap jacket with the second shoes costs 6 and gives 11.

**Why this example?** The most comfortable first item can spoil everything after it.

### Brute force

Try each combination. With 50 counters of 10 items there are 10^50 of them.

### Optimal

Let `best[s]` be the largest comfort for a total rent of exactly s after the counters done so far. At first only s = 0 is possible. For the next counter, make a new table that starts as impossible. For each item with rent p and comfort h, try `best[s - p] + h` wherever `best[s - p]` is possible. Replace the table. The answer is its largest entry. The cost is the budget times the number of items.

## Writing The Solution

Read the input, call `chooseKit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:trek-kit-one-per-counter-run]]

The time complexity is O(B · K), K is the total number of items and the extra space is O(B).

Common mistake: starting the new table as a copy of the old one, which skips a counter.

**When a choice is compulsory, build a new table from the old one only.**
