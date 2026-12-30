## Problem

**Give each booking to one server so that the shares follow the weights and no server gets its share in one lump.**

```text
Input               Output
3                   big mid big old big
big 3 mid 1 old 1   big mid
book 5
book 2
```

The sum is 5. `big` wins at 3, then `mid` wins the tie at 2, then `big`, `old` and `big` follow. `big` has 3 of 5 bookings, and another server stands between them.

## Understand The Problem

- The score says how much a server is owed: it earns a little at every booking and pays when it is chosen.
- What is earned in all equals what is paid, so the scores always add up to 0 after a booking.
- A change of weight starts afresh, so no old debt is carried on.

> **Note:** A server of weight 0 needs no rule of its own. Its score stays 0, and somebody else's is above 0 whenever there is any weight.

## Coming Up With The Solution

### Example 1: weights 2 and 1

Take `x` with 2 and `y` with 1; the sum is 3. Scores 2 and 1: `x` wins and falls to -1. Then 1 and 2: `y` wins and falls to -1. Then 3 and 0: `x` wins, and both are at 0. The order is `x y x`.

**Why this example?** After 3 bookings, the sum of the weights, all scores are 0 again. So the order repeats, and the shares are exact in every round.

### Brute force

Count the bookings since the last change and work each score out from the counts. It gives the same answers and shows what a score means, but needs a formula where an addition is enough.

### Optimal

Keep a list of scores. In one walk add each weight and remember the first highest score; then take the sum from the winner. `change` writes the weight and fills the scores with 0.

## Writing The Solution

Make one `Weighted`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per booking and the extra space is O(n).

Common mistake: Writing each server into a list as often as its weight says, and walking along it. The shares are right, but the strong server gets its whole load in a burst, and a burst is what makes a server slow.

**Good shares are only half of the job; the other half is when each booking comes.**
