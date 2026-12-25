## Problem

**Pay as little as possible while every day gets its bottles from the vans that came so far.**

```text
Input    Output
4        140
2 5 10
4 1 30
1 3 20
2 0 5
```

In sample 1 day 1 buys 2 bottles at 10. Day 2 needs 4: the 3 left at 10 and 1 at 30. Day 3 takes 1 at 20 and day 4 takes 2 more at 20. The money is 20 + 60 + 20 + 40, which is 140.

## Understand The Problem

- A van can be used only by its own day and later days.
- Bought bottles never expire, so buying early is allowed.
- The price of today's van has no special right to be used today.

> **Note:** The total can pass 32 bits, so use a 64-bit number.

## Coming Up With The Solution

### Example 1: a dear van that is still needed

Day 1 offers 4 at 50 and day 2 offers 2 at 1, and day 3 needs 5. Take 2 bottles at 1, then 3 at 50. The money is 152.

**Why this example?** The cheapest offer is not enough, so the program must still remember the dear one.

### Brute force

Before each purchase, scan all vans seen so far for the cheapest one with bottles left. With 40000 days this is about 800 million looks.

### Optimal

Think of the buying as decided only when the bottle is used. When day i needs a bottle, any van up to day i can give it, at its own price. Take the cheapest. This never hurts later days: every offer open now is also open later, so keeping a cheap bottle and using a dear one can be swapped to cost no more. Keep the offers in a min-heap. Push today's offer, then take from the top until the need is met. If the heap empties first, print -1.

## Writing The Solution

Read the input, call `cheapestSupply`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:saline-bottles-from-the-daily-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: keeping only the best price seen and forgetting that its stock ends.

**When offers never expire, serve each demand from the cheapest one still open.**
