## Problem

**Which functions change the real card, and which only look at a copy?**

```text
Input    Output
2 4      2 10
1 90     0 30 0 0
0 0      1 1 1
1 1 20   1 15 1 10
2 2 30
3 1 2
2 1 5
```

90 points plus 20 make 110, so card 1 gets a second star and keeps 10. The preview of card 2 shows 30 points while the card still has none.

## Understand The Problem

- `award` receives an address, so its changes stay after it returns.
- `preview` receives a copy, so it may change that copy freely.

> **Note:** `from` and `to` can be the same card.

## Coming Up With The Solution

### Example 1: a card gives to itself

A card has 2 stars. The call `give_star` gets its address twice. Through `from` the stars go down to 1. Through `to` they go up again to 2, since both names reach the same memory. The function returns 1.

**Why this example?** the order of the two changes is harmless only when both act on the real card.

### Brute force

Add points one at a time and make a star whenever 100 is reached. It is right, but an award of 10000 takes 10000 steps.

### Optimal

In `award`, reach the members with `->`. Add the points, add `points / 100` to the stars and keep `points % 100`. In `preview`, the parameter is already a copy of the card, so call `award(&c, p)` on it and return it. In `give_star`, check `from->stars`, then decrease it and increase `to->stars` directly. Each request takes constant time.

## Writing The Solution

Read the input, call `award`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: copying both cards into local structs and writing them back; when both pointers name one card, the second write replaces the first and a star appears from nothing.

**Pass a pointer to change a struct, pass the struct to work on a copy.**
