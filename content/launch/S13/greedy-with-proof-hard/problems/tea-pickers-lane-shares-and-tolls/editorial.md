## Problem

**Find the best total income for every number of pickers from 1 to `m`.**

```text
Input       Output
7 5         8 12 15 17 17
1 1 1 6
1 0 2 4 3
2 2 1 5
2 0 1 3
3 1 0
3 0 0
```

At the gate the gains of one more picker are 8, 4, 3, 2 and then 0 forever. Their running sums are 8, 12, 15, 17, 17.

## Understand The Problem

- A share is paid once, a toll is paid by everyone.
- Pickers may repeat the same way.
- Exactly `k` pickers walk, even when they lose money.

> **Note:** The shares of a lane never go up, and the whole solution stands on this.

## Coming Up With The Solution

### Example 1: one lane above two dead ends

Below a place there are two lanes without shares, with tolls 1 and 4. Every picker takes the cheap one, so the gains are -1, -1, -1 and so on. The lane above has the shares 9 and 6 and the toll 2. The gains become 6, 3, and then -3 forever. The answers for 1, 2 and 3 pickers are 6, 9 and 6.

**Why this example?** Here no heap entry exists below, and still the shares above need gains to land on.

### Brute force

Sharing `k` pickers among all dead ends in every way is exponential. Looking for the best way again for each picker needs `n * m` steps, 1.5 billion.

### Optimal

Let the gain be what one more picker adds below a place. At a dead end it is 0. Sharing pickers among lanes with gains that never go up means merging the sorted lists. A lane gives `c_1` to the largest gain, `c_2` to the next, and takes the toll from all, so the order stays. By induction this holds up to the gate. Use a heap with one shift for all gains, and move the smaller heap into the larger. One extra number is the gain that repeats forever.

## Writing The Solution

Read the input, call `bestHarvest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tea-pickers-lane-shares-and-to-run]]

The time complexity is O((n + T) log^2 (n + T) + m log T), T is the number of shares and the extra space is O(n + T).

Common mistake: Using 0 when the heap is empty. The next picker still pays the tolls below.

**Gains that never go up can be merged, shifted and taken greedily.**
