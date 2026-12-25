## Problem

**Choose a price in each range so that the gaps around the ring add up to as little as possible.**

```text
Input   Output
5       6
2 4
7 9
3 8
5 6
1 9
```

Stall 2 must be at least 7, so it takes 7. Stall 3 keeps 7, stall 4 drops to 6, stall 5 keeps 6, stall 1 drops to 4, and returning to 7 costs 3. The sum is 6.

## Understand The Problem

- The ring closes: the last stall is compared with the first.
- Only the sum is asked, not the prices.
- One stall gives 0.

> **Note:** In a ring the value you start with must also be the value you return to.

## Coming Up With The Solution

### Example 1: one common price is missing

Ranges 1 to 2, 5 to 6 and 1 to 2. The largest low end is 5. From price 5 we go to 2, stay at 2, and return to 5. The gaps are 3, 0 and 3, so 6.

**Why this example?** The walk starts in the middle of the list, not at stall 1.

### Brute force

Try every first price and keep the best sum for every price of each stall. Prices go up to a billion, so this cannot run.

### Optimal

Let L be the largest low end. Lowering every price above L down to L breaks no range and never makes a gap larger. So some best answer has all prices at most L, and the stall with low end L has exactly L. Now both ends of the walk are fixed at L. Going forward, keeping the price is free and any change can be delayed until a range forces it, so clamp the price into the next range. Add the last gap back to L.

## Writing The Solution

Read the input, call `leastGaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:price-boards-around-mandi-tank-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: starting at stall 1 with any price of its range. The answer then depends on that guess.

**In a ring, first find one place whose value you can fix for free.**
