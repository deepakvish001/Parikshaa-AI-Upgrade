## Problem

**Daksha makes kites in Vadodara. She draws the outline of a diamond kite with stars. For a size `n` (1 ≤ n ≤ 100), print the `2n − 1` rows of a diamond, but only its 2 edge stars in each row. The top row and the bottom row have just 1 star.**

```text
Input:  3
Output:   *
         * *
        *   *
         * *
          *
```

You know the solid diamond: a pyramid with an upside-down pyramid under it. Here the inside is empty. So every row asks 2 questions: where is the left edge, and where is the right edge?

## Understand The Problem

**Input.** One whole number `n`. It is already read for you.

- How many rows? `2n − 1`. The widest row, row `n`, is printed once.
- How wide is the widest row? `2n − 1` characters, with a star at each end.
- How many stars in a row? 2, except the top row and the bottom row, which have 1.
- What does `n = 1` give? A single star `*`.
- Are there spaces after the right star? No. Stop the row at its right edge.

**Output.** The `2n − 1` rows, from top to bottom.

> **Note:** The spaces **before** the left star and **between** the 2 stars are the picture. Only the spaces after the right star would be trailing, and you never print those.

## Coming Up With The Solution

Fill a table for `n = 4`. Number the rows `r = 1` to `7`, and let `i` be the row's "pyramid row": it goes 1, 2, 3, 4 and then back 3, 2, 1.

| row r | i | spaces before | inner spaces | stars |
|---|---|---|---|---|
| 1 | 1 | 3 | none | 1 |
| 2 | 2 | 2 | 1 | 2 |
| 3 | 3 | 1 | 3 | 2 |
| 4 | 4 | 0 | 5 | 2 |
| 5 | 3 | 1 | 3 | 2 |
| 6 | 2 | 2 | 1 | 2 |
| 7 | 1 | 3 | none | 1 |

**The left edge.** The spaces before it are `n − i`, the same as in a pyramid. Row `n` has 0.

**The inner gap.** A solid diamond row has `2i − 1` stars. Keep only the 2 ends, and `2i − 1 − 2 = 2i − 3` spaces are left between them. Check: `i = 2` gives 1, `i = 4` gives 5.

**The tip.** At `i = 1` the formula gives `2 × 1 − 3 = −1`. A width of −1 makes no sense: the left and right edge are the same cell. So the tip is a special case: print the one star and stop.

**The mirror.** On top `i = r`. Below, row `r = n + 1` must give `i = n − 1`, and row `r = 2n − 1` must give `i = 1`. The formula `i = 2n − r` does both.

**Example 1:** `n = 3` gives the 5 rows above

Why this example? It is the first sample. It has a tip, 2 rows with a gap of 1, and a middle row with a gap of 3.

**Example 2:** `n = 5` gives 9 rows, the middle one `*       *` with 7 spaces inside

Why this example? It is the second sample. It checks `2i − 3` at `i = 5`, and that the middle row is printed only once.

**Example 3:** `n = 1` gives one star

Why this example? Here the tip is the whole diamond. Code without the special case prints `**`.

**Example 4:** `n = 2` gives ` *`, `* *`, ` *`

Why this example? It is the smallest diamond with a real gap. A program that fills the inside prints `***` in the middle, so the outline is lost.

**Observations.**

- Rows `r` and `2n − r` are the same, so the picture is symmetric top to bottom.
- Each row also mirrors around column `n`. The 2 stars are `i − 1` columns left and right of it.
- The output is at most 199 rows, each at most 199 characters long.

### Brute force

Test every cell. Row `r` is `d = |n − r|` rows away from the middle. Its 2 stars sit `n − 1 − d` columns left and right of the centre column `n`. So a cell `(r, c)` is a star exactly when `|c − n| = n − 1 − d`.

```text
READ n
FOR r FROM 1 TO 2n − 1:
    d ← |n − r|
    reach ← n − 1 − d
    FOR c FROM 1 TO n + reach:
        IF |c − n| = reach THEN PRINT "*" ELSE PRINT " "
    PRINT a line break
```

It is right, and the tip needs no special case, because `reach = 0` puts both stars on one cell. But the distance test is harder to see than "spaces, star, spaces, star".

### Optimal

```text
READ n
FOR r FROM 1 TO 2n − 1:
    IF r <= n THEN i ← r ELSE i ← 2n − r
    PRINT " " (n − i) times
    PRINT "*"
    IF i > 1:
        PRINT " " (2i − 3) times
        PRINT "*"
    PRINT a line break
```

**A wrong turn: copying the solid diamond.** The solid diamond prints `2i − 1` stars after the spaces. Copy it, and the kite is filled in. The outline needs 1 star, a gap, and 1 star.

**Another wrong turn: the lower half starts at `n`.** With 2 loops, it is easy to run the lower loop from `i = n` down to 1. Then the widest row is printed 2 times, and the picture has `2n` rows. The lower half must start at `n − 1`.

> **Note:** Forgetting `if i > 1` gives a sneaky bug. The inner loop runs −1 times, which means 0 times, and then the second star is printed anyway. The tips become `**`.

## Writing The Solution

Check these before you submit:

- Does the outer loop run `2n − 1` times?
- Is the mirror `i = 2n − r`, so that row `n + 1` has `i = n − 1`?
- Are there `n − i` spaces before the left star?
- Is the inner gap `2i − 3`, and is it skipped when `i = 1`?
- For `n = 1`, do you print exactly one star?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `n = 3`.

[[visual:diamond-outline-dry-run]]

| r | i | spaces before | inner spaces | row printed |
|---|---|---|---|---|
| 1 | 1 | 2 | none | `  *` |
| 2 | 2 | 1 | 1 | ` * *` |
| 3 | 3 | 0 | 3 | `*   *` |
| 4 | 2 | 1 | 1 | ` * *` |
| 5 | 1 | 2 | none | `  *` |

Rows 4 and 5 use the mirror: `i = 6 − 4 = 2`, and then `i = 6 − 5 = 1`.

**What is the time complexity?** There are `2n − 1` rows, and each row prints at most `2n − 1` characters. So the work is O(n^2): at most about 40000 characters for `n = 100`. The brute force also visits O(n^2) cells.

**What is the space complexity?** O(1) extra when you print as you go.

> **Note:** The inside of the outline is spaces that are **not** trailing. They sit before the right star, so they must be printed exactly. A diamond with 2 spaces inside instead of 3 is a different picture.

**Common mistakes.**

- A filled diamond: `2i − 1` stars instead of the 2 edges.
- 2 stars in the tip rows, because the `i > 1` check is missing.
- The middle row printed 2 times, from a lower loop that starts at `n`.
- `n − i + 1` spaces before the left star, which shifts the whole kite 1 column right.

**Related problems.** `butterfly-wings` mirrors its top half too, but there the middle row is printed 2 times on purpose. `concentric-number-square` uses the same "distance from the edge" idea with `min`. `spiral-number-square` is the hardest step: each cell's value comes from its ring.

**Interview follow-up.** How would you print only the left half of the outline, the `<` shape? Keep the spaces and the first star, and drop the inner gap and the second star. Every row then has exactly 1 star, and nothing else changes.

**Print `n − i` spaces, 1 star, and, only when `i > 1`, `2i − 3` spaces and a second star, with `i = r` on top and `i = 2n − r` below.**
