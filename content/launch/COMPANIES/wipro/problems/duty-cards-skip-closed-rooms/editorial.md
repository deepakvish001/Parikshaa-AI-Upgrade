## Problem

**Find the card on every door after k Sundays, when closed rooms do not take part.**

```text
Input               Output
6 1                 60 20 10 30 50 40
10 20 30 40 50 60
0 1 0 0 1 0
```

The open rooms are 1, 3, 4 and 6, holding 10, 30, 40 and 60. One Sunday moves each card to the next of them, so room 1 gets 60. Rooms 2 and 5 keep 20 and 50.

## Understand The Problem

- A closed room keeps its own card for ever.
- The open rooms form a circle among themselves.
- `k` can be far bigger than any array.

> **Note:** There may be no open room, or only one. Then nothing changes.

## Coming Up With The Solution

### Example 1: three open rooms and a huge wait

Take cards `7 8 9 5`, with only room 3 closed, and `k = 7`. The open rooms hold 7, 8 and 5. Every 3 Sundays they are back where they began, so 7 Sundays act like 1. One move gives 5, 7 and 8. The doors show `5 7 9 8`.

**Why this example?** The circle has 3 rooms although the hostel has 4, which is what a careless solution gets wrong.

### Brute force

Move all cards once for every Sunday. With `k` near `10^15` this never finishes. Cutting `k` down to `k % m` first still means up to `m` moves of `m` cards each, about `4 · 10^10` steps.

### Optimal

Put the positions of the open rooms in a list of length `m`. On this list, a Sunday is a rotation by one. After `k` Sundays, the card at list place `i` is at place `(i + k) % m`. Copy the cards, then write each open card to its new place. This takes one pass.

## Writing The Solution

Read the input, call `cardsAfter`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:duty-cards-skip-closed-rooms-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using `k % n` instead of the number of open rooms, or dividing by `m` when it is 0.

**Skipped positions do not exist for the circle: work on the list of the others.**
