## Problem

**How can a child class change a score that outside code may only read?**

```text
Input    Output
90 5 4   100
1 1 25   0
2 2 9    70
1 2 30   100
1 1 40   25 0
```

Red starts at 90, so an award of 25 adds 10 and loses 15. Blue falls from 5 to 0. Red drops to 70, then 40 more gives 100 and loses another 10, so red has lost 25 in all.

## Understand The Problem

- `award` and `fine` are new in the child; the base class can only read.
- `lost()` counts only points cut at the top, never points cut at zero.

> **Note:** each board has its own counter.

## Coming Up With The Solution

### Example 1: an award that does not fit

Take a board at 80. `award(50)` asks for 130. The score is set to 100 and the counter grows by 30. Then `fine(100)` gives 0. Then `award(10)` gives 10 and the counter stays at 30, because nothing was cut.

**Why this example?** the counter only grows when the upper limit is hit.

### Brute force

The child could keep its own copy of the score and ignore `points`. But `show` reads `total()` of the base, so the printed number would never change. There must be one score, the one in the base.

### Optimal

Because `points` is protected, the code of `PrefectBoard` may read and write it directly. `award` adds, and when the result passes 100 it adds the extra to `cut` and sets 100. `fine` subtracts and lifts a negative score to 0. `cut` is a private member of the child.

## Writing The Solution

Make one `PrefectBoard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: making the counter `static`, which shares one counter between the red and blue boards.

**Protected means closed to strangers and open to the family.**
