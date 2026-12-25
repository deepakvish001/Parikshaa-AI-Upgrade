## Problem

**For every start square, find the fewest chips with which Asha surely brings the pawn to square `n`.**

```text
Input    Output
5 6 15   12 12 -1 8 0
1 2
2 4
2 3
4 3
4 2
4 5
```

Square 4 leads to the goal (need 0) and to a dead end (need 16), so it needs 8. Square 2 leads to needs 8 and 16, so it needs 12. Square 1 only leads to square 2, so it needs 12 too.

## Understand The Problem

- The chips only change hands: Bunty always holds `t` minus Asha's chips.
- Asha speaks first, and Bunty must say strictly more to take the move.
- A pawn that walks forever is a loss for Asha.

> **Note:** The answer `t` is still possible: with all chips she can always make the move herself.

## Coming Up With The Solution

### Example 1: a half that is not whole

Let `t` be 10. A square leads to needs 0 and 11. The sum is 11, and half of it rounded down is 5. With 5 chips Asha bids 5. Bunty has only 5 chips, so he cannot say 6.

**Why this example?** It shows why we round down: Bunty must pay one chip more than her bid.

### Brute force

Mark every winning pair of square and chips by trying all bids and replies, again and again. With 2000 squares and 200 chips one round alone is billions of steps.

### Optimal

Let `low` and `high` be the smallest and largest need one arrow ahead. An accepted bid `b` leaves her `chips - b`, which must be at least `low`. An outbid gives her at least `chips + b + 1`, which must be at least `high`. Add the two: `chips` must be at least `(low + high) / 2`, rounded down. The need `t + 1` for hopeless squares also covers a Bunty who is too poor to outbid. On circles, start from `t + 1` and lower the needs with a queue. A square falls at most `t + 1` times, so all work is about `(n + m) · t`.

## Writing The Solution

Read the input, call `fewestChips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pawn-walk-open-chip-bids-run]]

The time complexity is O((n + m) · t) and the extra space is O(n + m).

Common mistake: starting all needs at 0. Then an endless walk supports itself and counts as a win.

**Turn "who wins with how much" into one number per square, and find it from the hopeless side.**
