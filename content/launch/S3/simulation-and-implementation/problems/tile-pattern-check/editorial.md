## Problem

**A floor is an `n` by `m` grid of coloured tiles, 1 lowercase letter per tile. A stencil is a `k` by `k` grid of letters and `?`, where `?` fits any tile. Count the placements of the stencil (not rotated, fully on the floor) where every letter of the stencil equals the tile under it.**

```
Input:
6 5 2
rgrgb
grgrg
rgrgr
brgrg
rgbgr
grgrg
r?
?r

Output:
8
```

The stencil asks for an `r` at its top-left and an `r` at its bottom-right; the other 2 cells can be anything. There are 5 · 4 = 20 places to put a 2 by 2 stencil on a 6 by 5 floor, and 8 of them fit.

## Understand The Problem

**Reading the statement.** This is "check every place" with a careful check. The limits tell you how careful: `n` and `m` up to 500, `k` up to 50. Up to 451 · 451 placements, each with up to 2500 stencil cells: about 5·10^8 comparisons in the worst case. That is a lot, but in C++ and Java it is fine if each comparison is just 1 character test.

The story: the courtyard of a house in Jodhpur is laid with coloured tiles. For Diwali, the family has a square rangoli stencil. Some cells of the stencil name a colour, and some are open (`?`), where any colour is fine. They want to know in how many places the stencil already matches the tiles, so the rangoli can follow the floor. Without the story: count the `k` by `k` windows of a letter grid that match a pattern with wildcards.

**Checklist from the statement.** The rules, numbered:

1. The stencil is placed with its top-left corner on some tile `(top, left)`, counted from 0.
2. It is not rotated or flipped, and it must lie **fully** on the floor: `top + k ≤ n` and `left + k ≤ m`.
3. Stencil cell `(i, j)` lies on floor tile `(top + i, left + j)`.
4. A stencil cell `?` fits any tile.
5. A stencil letter fits only the same letter.
6. A placement fits when **every** stencil cell fits. Count the placements that fit.

Rule 2 decides the loop bounds. Rule 4 is the wildcard. Rule 6 says "every", so 1 bad cell is enough to reject a placement, and a placement is accepted only after all cells are checked.

**State.** There is nothing that changes over time here: the floor and the stencil are read once and never modified. The only changing values are the placement being tried, `(top, left)`, and the count.

> **Note:** Turn rule 2 into numbers before you write a loop. `top` goes from 0 to `n − k`, **both included**, so there are `n − k + 1` values. Check it on the smallest case: if `k = n`, there must be exactly 1 value, `top = 0`.

The shape of the solution:

```
read the floor and the stencil -> for every placement: does it fit? -> print the count
```

## Coming Up With The Solution

**Example 1:** the sample above, with the stencil `r?` / `?r`.

**Why this example?** It has wildcards, so it tests rule 4, and its fitting placements touch the last row and the last column of positions. Let's count by rows of placements. With the top edge on row 1 (`top = 0`), the left edge can be at columns 1, 2, 3 or 4. Columns 1 and 3 fit: the top-left tile is `r` and the tile diagonally below is `r`. With the top edge on rows 2, 3, 4 and 5, the counts are 2, 2, 1 and 1. Total 2 + 2 + 2 + 1 + 1 = 8.

**Example 2:** a 3 by 5 floor and a 3 by 3 stencil.

```
bcabc        a?c
cabca        ?c?
abcab        c?b
```

**Why this example?** Here `k = n`, so there is only 1 row of placements, `top = 0`, and 3 values of `left`: 0, 1, 2. Left 0 fails at once (`b` is not `a`), left 1 fails at once (`c` is not `a`). Left 2 is the very last placement, and it fits. The answer is 1. A loop that stops 1 step too early finds nothing.

**Example 3:** a floor of `a`s, 3 by 4, and the stencil `??` / `??`.

**Why this example?** Only wildcards. Every placement fits, so the answer is just the number of placements: (3 − 2 + 1) · (4 − 2 + 1) = 2 · 3 = 6. This checks the loop bounds and nothing else.

### Brute force

The most literal reading: for each placement, cut out the `k` by `k` block of tiles under the stencil, then compare the 2 blocks cell by cell.

```
count = 0
for top = 0 .. n-k:
    for left = 0 .. m-k:
        block = the k x k tiles starting at (top, left)
        if every cell: pattern is '?' or pattern == block:
            count = count + 1
```

This is correct, and it is how you should check your first idea by hand. But it copies `k · k` tiles for every placement, even when the very first cell already fails. On the largest floor that is about 5·10^8 copied tiles, plus the comparisons. In C++ it is slow but may pass; in Python it is far too slow.

### Optimal

The brute force does the right checks in a wasteful way. We keep the same loops, and change only the check:

- Do not copy anything. Read the tile at `(top + i, left + j)` directly.
- Stop at the first mismatch. 1 bad cell rejects the placement (rule 6).
- Skip the `?` cells, because they can never reject (rule 4). Even better, list the stencil cells that are letters once, before all the loops, and check only those.

As a helper, in the chapter's style:

```
cells = list of (i, j, letter) for every stencil cell that is not '?'

fits(top, left):
    for (i, j, letter) in cells:
        if floor[top + i][left + j] != letter: return false
    return true

count = number of (top, left) with top in 0..n-k, left in 0..m-k and fits(top, left)
```

**Why is it correct?** A placement fits when every stencil cell fits. `?` cells always fit, so the placement fits exactly when every letter cell matches, which is what `fits` checks. Returning `false` at the first mismatch is safe because 1 mismatch is enough. Returning `true` only after the loop is the important part: `true` means "no cell failed", and we only know that at the end.

**Is it fast enough?** In the worst case nothing ever fails early: a floor of 1 colour and a stencil full of that letter. Then every placement checks all its letter cells: 451 · 451 · 2500, about 5·10^8 character comparisons. Each is a single load and compare, and C++ and Java do several hundred million of those per second. Our C++ reference takes about 0.3 seconds on that test. In most other tests a placement is rejected after 1 or 2 cells, so the real work is far smaller. This is why the statement could allow `O(n · m · k²)`: count the operations from the limits before you look for something cleverer.

Check it on Example 1: the letter cells are `(0, 0, r)` and `(1, 1, r)`. For `top = 3`, `left = 1`: tile `(3, 1)` is `r`, tile `(4, 2)` is `b`, so `fits` returns `false` at the second cell. For `top = 3`, `left = 3`: tiles `(3, 3)` and `(4, 4)` are both `r`, so it returns `true`.

The full count for `top = 0`, in the same way: `left = 0` checks `(0, 0)` = `r` and `(1, 1)` = `r`, fits. `left = 1` checks `(0, 1)` = `g`, rejected after 1 cell. `left = 2` checks `(0, 2)` = `r` and `(1, 3)` = `r`, fits. `left = 3` checks `(0, 3)` = `g`, rejected. So 2 placements fit with the top edge on row 1. No check here looks at more than 2 cells, because the stencil has only 2 letters; its 2 `?` cells are never looked at, and 2 of the 4 placements were rejected after a single cell. Most of the work in this problem is rejecting, and rejecting is cheap.

**How many placements are there?** `(n − k + 1) · (m − k + 1)`. For `n = m = 500` this is 250000 when `k = 1` and 451 · 451 = 203401 when `k = 50`. The work per placement grows with `k²`, so the slowest tests have the largest `k`, a floor that matches almost everywhere, and a stencil with few `?`. We put exactly such a test into the hidden set, so a solution that is too slow by a factor of 5 or 10 will not pass by luck.

> **Note:** "Stop at the first mismatch" and "accept only at the end" are 2 halves of 1 rule. A `return true` inside the loop, or a flag that is set back to `true` in the middle, breaks the second half.

**Wrong turn 1: forgetting the wildcard.** The plain comparison `if (pattern[i][j] != floor[...])` treats `?` as an ordinary character. **But this gives the wrong answer!** The floor contains only letters, so a `?` never equals a tile, and any stencil with a `?` never fits. On Example 1 it prints 0 instead of 8.

**Wrong turn 2: a flag that forgets.** A common way to write "stop at the first mismatch" with 2 nested loops is a flag `ok` and a `break`. The bug is to set `ok = true` at the start of **every stencil row**:

```
for i = 0 .. k-1:
    ok = true
    for j = 0 .. k-1:
        if mismatch: ok = false; break
```

The `break` leaves only the inner loop, the next row sets `ok` back to `true`, and in the end only the last stencil row decides. On Example 1, the placement with its top edge on row 5 and left edge on column 3 has a `b` under the stencil's top-left `r`, but its bottom-right cell fits, so it is counted: the program prints 9. Set `ok = true` once per placement, and stop both loops when it becomes `false`, or use a helper with `return false`, which leaves every loop at once.

**Wrong turn 3: the last row and column of placements.** Writing `for (top = 0; top < n - k; top++)` instead of `top <= n - k` (or `top + k <= n`). It skips the placements whose stencil touches the bottom edge, and the same for the right edge. On Example 2, where `k = n`, it tries no placement at all and prints 0. On Example 1 it prints 5.

**Another correct way.** Python cannot do 5·10^8 comparisons in time, so our Python reference checks a whole row of placements at once. For each floor row and each letter, it builds a big integer whose bit `c` is set when tile `c` has that letter. Shifting that number by `j` and combining it with AND over the letter cells of 1 stencil row gives, in 1 number, every column where that stencil row fits. ANDing `k` such numbers gives every `left` where the whole stencil fits, for 1 `top`. The answer adds the set bits. It is the same check, done 500 columns at a time.

**C++.** Read the floor into `vector<string>`. Write the helper as a lambda, `auto fits = [&](int top, int left) { ... };`, so that `return false` leaves both loops at once. Use the form `top + k <= n` in the loop condition: it reads exactly like rule 2. The count is at most 250000, so `int` is enough, but `long long` costs nothing.

**JavaScript.** Store each row as a `Uint8Array` of character codes and compare numbers; `?` is code 63. Plain loops over typed arrays are close to Java in speed.

**Java.** Keep the floor in `static char[][] g` and write `static boolean fits(int top, int left)`. Read the rows with `BufferedReader.readLine().trim()`. Avoid `String.charAt` inside the hottest loop if you can: a `char[][]` is a little faster and just as clear.

**Corner cases.**

- `k = 1`: the stencil is 1 cell. With `?` every tile fits, so the answer is `n · m`.
- `k = n` or `k = m`: only 1 row or 1 column of placements.
- A stencil of only `?`: the answer is `(n − k + 1) · (m − k + 1)`.
- A stencil letter that appears nowhere on the floor: the answer is 0.
- The only fitting placement is the last one (bottom-right).

## Writing The Solution

Before typing, check against the checklist:

- Do the loops run `top` from 0 to `n − k` and `left` from 0 to `m − k`, both included?
- Does `?` fit everything?
- Does the check reject at the first mismatch, and accept only after all cells?
- Are row and column used the right way round: stencil cell `(i, j)` on floor tile `(top + i, left + j)`?

[[code-tabs]]

The C, C++, Java and JavaScript versions list the letter cells of the stencil once, then try every placement and count the ones where all listed cells match. The Python version builds the same answer with 1 bit mask per stencil row and floor row, and counts the set bits for each top row of placements.

## Testing / Reflection

Let's watch the Python version on sample 1.

[[visual:tiles-dry-run]]

For each top row of placements the program counts how many left positions fit: 2 for the top edge on row 1, then 2, 2, 1 and 1. The running total ends at 8, and that is printed.

The corner cases by hand:

- `1 1 1`, floor `a`, stencil `a`: 1 placement, it fits: 1.
- `1 1 1`, floor `a`, stencil `?`: 1.
- 3 by 3 floor, 3 by 3 stencil of `?`: exactly 1 placement: 1.
- 2 by 2 floor `ab` / `cd`, stencil `?`: 4.

Then a stress test against the copying brute force:

```
for i in $(seq 1 300); do
  echo "$i 0 0 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The small floors use only 2 or 3 colours, and most stencils are copied from the floor with some `?` added, so fitting placements are common. Our solution agreed on all 300. The literal `?` version differed on 115 of them, the version that skips the last row and column on 224, and the flag version on 80.

> **Note:** Random stencils on random floors almost never fit, and then every wrong version prints 0 like the right one. Build test stencils by copying a piece of the floor and adding some `?`, so the tests contain fits to count.

**Time complexity:** O(`(n − k + 1) · (m − k + 1) · k²`) in the worst case, about 5·10^8 simple steps; much less when mismatches come early.

**Space complexity:** O(`n · m + k²`) for the floor and the stencil.

Interesting observations:

- **Count before you optimise.** The limits allow `n · m · k²`; a careful plain check is the intended solution.
- **Early exit, late accept.** Reject at the first bad cell, accept only after the last one.
- **Inclusive bounds.** `n − k + 1` positions, not `n − k`; the case `k = n` checks it in 1 second.

How we tested it:

- The copying brute force checked tiny floors.
- Stencils with `?` catch the literal comparison.
- Floors where the stencil's last row fits but its first row does not catch the forgetful flag.
- Fits only at the bottom-right corner catch the skipped last row and column.
- A floor of 1 colour with a full stencil is the slowest case for the right solution.

Common mistakes:

- Comparing `?` like a letter.
- Resetting the "fits" flag inside the row loop.
- `top < n − k` instead of `top ≤ n − k`.
- Swapping `i` and `j`, or `top` and `left`.
- Copying the block for every placement in a slow language.

Related problems in this chapter: `cursor-editor-commands` (another implementation where one careful piece of state, the cursor, decides every step) and `paint-robot-cells` (another grid filled by a fixed rule).

Interview follow-ups:

- **What if the stencil may also be rotated by a quarter turn?** Build the 4 rotations of the stencil once with a rotation helper. A placement counts if at least 1 rotation fits there. Do not simply add the 4 counts: a stencil that looks the same after a turn would count the same place twice. Check the rotations inside `fits` and stop at the first one that fits.
- **What if we want the positions, not the count?** Print `(top + 1, left + 1)` for every placement that fits; with up to 250000 placements, build the output in 1 string.
- **What if `k` is up to 500 too?** Then `n · m · k²` can reach about 10^10 and is too slow. You need a faster comparison, such as hashing each row of the floor and the stencil, which is a later chapter.

**Revision card:** try every placement with `top` in `0..n−k` and `left` in `0..m−k` (both included). List the stencil's letter cells once; a placement fits when all of them match; reject at the first mismatch, accept only at the end. O(`n · m · k²`), about 5·10^8 simple steps. Traps: `?` compared as a letter, a flag reset per row, `< n − k` loops.

**Count the work from the limits first; when the plain check fits, write it carefully: exact bounds, early reject, late accept.**
