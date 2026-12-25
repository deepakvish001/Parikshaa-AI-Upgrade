## Problem

**Find the fewest same-place swaps that make both rows strictly increasing, or say `-1`.**

```text
Input        Output
5            1
1 5 4 8 9
2 3 6 7 10
```

Place 3 holds 4 and 6 after 5 and 3. As it stands the front row would drop from 5 to 4, so this place is swapped. One move is enough.

## Understand The Problem

- A move changes only one place, and the two students trade rows.
- Strictly increasing means two equal neighbours are not allowed.
- Swapping a place twice does nothing, so each place is swapped or not.

> **Note:** Whether a place may stay or must swap depends only on what happened at the place just before it.

## Coming Up With The Solution

### Example 1: four places where the first choice matters

Front is 1 8 10 12 and back is 6 3 5 7. Place 2 cannot keep its cards after place 1, because the back row drops from 6 to 3. So places 1 and 2 need opposite choices. Places 3 and 4 then need the same choice as place 2. Keeping place 1 costs 3 moves, and swapping only place 1 costs 1.

**Why this example?** A rule that swaps only when forced pays 3 here, while the best is 1.

### Brute force

Try all sets of places to swap and check both rows. There are `2^n` sets, which is impossible for 50000 places.

### Optimal

For each prefix keep two numbers: the fewest moves when its last place is kept, and when it is swapped. Start with 0 and 1. At a new place, if both rows rise straight across, the same choice as before is allowed. If each new card is bigger than the other row's last card, the opposite choice is allowed. Take the smaller value where both work. If neither number is possible, the answer is `-1`. Only the previous two numbers are needed. To report the places, also remember which earlier choice gave each value.

## Writing The Solution

Read the input, call `minSwaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-swaps-to-raise-both-ro-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: treating the two checks as `if` and `else`. Both can be true at once, and then both must be tried.

**When each item has a yes or no choice and only neighbours interact, keep one best value for each choice.**
