## Problem

**Keep the total value of any range of trays while whole mints gain money.**

```text
Input               Output
6 6                 210
10 20 30 40 50 60   150
1 2 1 3 1 2         15
2 1 6               425
1 1 5
2 2 5
1 2 100
2 1 1
2 1 6
```

The six trays add to 210. After mint 1 gains 5, trays 2, 3, 4 and 5 hold 20, 35, 40 and 55, which is 150.

## Understand The Problem

- A change is for a mint, not for a range of trays.
- A question is for a range of trays, not for a mint.
- A mint with no coin changes nothing.

> **Note:** Totals pass the 32-bit limit, so use 64-bit numbers.

## Coming Up With The Solution

### Example 1: one common mint and one rare mint

Take 4 trays of values 1 2 3 4 with mints 1 1 1 2, in blocks of two. The block sums are 3 and 7. Mint 1 gains 10 and has two coins in the first block and one in the second, so the sums become 23 and 17.

**Why this example?** The heavy mint touches each block once, however many coins it has there.

### Brute force

Add d to each coin of the mint and add the range tray by tray. Each event costs n steps, about a billion for the largest input.

### Optimal

Never change the stored values. Keep `added[m]`, so a tray is worth `value[i] + added[mint[i]]`. Keep the sum of every block of about √n trays. A mint with at most √n coins adds d to the block of each of its trays. A mint with more coins is heavy, there are few of them, and for each we store how many of its coins lie in every block; its change is one pass over the blocks. A question reads whole blocks from the sums and the two ends tray by tray.

## Writing The Solution

Read the input, call `trayTotals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mint-premium-and-tray-totals-run]]

The time complexity is O((n + q) · √n) and the extra space is O(n).

Common mistake: updating every coin of a huge mint. A faster tree does not help, because the number of coins is the problem.

**Treat a big group by blocks and a small group by its members.**
