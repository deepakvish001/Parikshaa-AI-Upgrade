## Problem

**Hand out lamps from several counts at once, take back holds that run out, and never have more held and paid lamps than there are.**

```text
Input      Output
11         4 held
5 2 10 2   6 held
hold 0 4   8 busy
hold 0 6   8 held
hold 0 8   2 held
hold 1 8   4 paid
hold 1 2   free 0 1
pay 3 4    free 1 1
free 9     6 no hold
free 10    free 3 1
pay 10 6
free 11
```

Buyers 4, 6 and 8 share bucket 0. With a pace of 2, `8` has to come back a second later. Then the bucket is empty, so for `2` it fetches a lamp from bucket 1.

## Understand The Problem

- Free, held and paid lamps together are always `total`.
- `busy` means the row is tired, `wait` means every lamp is taken for now, `sold out` is final.
- A lamp comes back to the buyer's bucket, wherever it was before.

> **Note:** Nothing happens by itself when a hold runs out. The next call finds it and gives the lamp back first.

## Coming Up With The Solution

### Example 1: a cancelled hold that still has a clock

Take `keep` 6. Buyer 3 holds at 0, hold number 1, cancels at 2 and holds again at 4, number 2. At 6 the clock of number 1 ends, but the buyer's hold is now number 2, so nothing comes back. Number 2 ends at 10.

**Why this example?** Without the numbers the lamp would be free at 6 while its buyer is still paying, and two people would pay for one lamp.

### Brute force

Look at every lamp at every call. With 2000 lamps and 3000 calls that is 6,000,000 steps; a real sale has far more of both.

### Optimal

Keep a count for each bucket, a map from buyer to hold number, and a line of holds. All holds last equally long, so the line is already in order of time and only its front must be looked at. Moving lamps changes two counts. In a real database both changes belong in one transaction, otherwise a crash between them loses lamps or makes some.

## Writing The Solution

Make one `Stock`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per call, O(k) when lamps are moved and the extra space is O(k + holds).

Common mistake: Letting the payment and the clock work without knowing of each other. The clock then puts a paid lamp back on sale, and the mistake shows only minutes later.

**Split the count to be fast, but let every lamp have exactly one place.**
