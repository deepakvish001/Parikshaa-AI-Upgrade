## Problem

**Keep a pool where players join, leave and are picked by place.**

```text
Input   Output
6       1
J 10    1
J 20    1
J 30    1
L 10    30
P 0     20
P 5
```

The row 10, 20, 30 loses 10, and 30 moves to place 0. Then r = 0 gives 30 and r = 5 gives place 5 % 2 = 1, which holds 20.

## Understand The Problem

- `pick` does not remove anyone.
- The place after `leave` is fixed by the rule: the end player fills the hole.
- `r` replaces a random number generator, so tests can check exact answers.

> **Note:** In a real app `r` would be random. Passing it in makes a random choice testable.

## Coming Up With The Solution

### Example 1: removing from the middle

Join 4, 5, 6 and 7. The row is 4, 5, 6, 7. Player 5 leaves: 7 moves to place 1, so the row is 4, 7, 6. A pick with r = 4 reads place 4 % 3 = 1, which is 7.

**Why this example?** It shows that only one player moves and the rest stay.

### Brute force

Keep the row only and search it for the player. Each join or leave can cost the whole pool, about a billion steps in all for 80000 calls.

### Optimal

Picking by place needs an array. Finding a player needs a map from id to place. The only problem is the hole left in the middle of the array. Fill it with the last player, change that player's place in the map, pop the array and delete the leaver from the map. All steps cost O(1) on average. Delete the leaver last, so it also works when the leaver is the last player.

## Writing The Solution

Make one `CheckPool`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:league-fitness-check-pick-run]]

The time complexity is O(1) average per call and the extra space is O(q).

Common mistake: forgetting to update the moved player's place. The next `leave` for him then removes the wrong place.

**Array for picking, map for finding, last element to fill the hole.**
