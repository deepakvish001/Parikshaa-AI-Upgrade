## Problem

**Given a grid of lamps, `1` lit and `0` dark, change every lamp at the same moment by a rule on its up to 8 neighbours: a lit lamp stays lit with 2, 3 or 4 lit neighbours, a dark lamp lights up with exactly 3. Do this for `t` nights and print the grid.**

```
Input:
3 3 1
010
011
110

Output:
011
011
111
```

The centre house `(1, 1)` is lit and 4 of its neighbours are lit, so it stays lit. The dark house `(0, 2)` has exactly 3 lit neighbours, `(0, 1)`, `(1, 1)` and `(1, 2)`, so it lights up, and so does `(2, 2)`. The dark house `(1, 0)` has 4 lit neighbours, not 3, so it stays dark.

## Understand The Problem

Let's not jump to code. The rule itself is short. The hard part of this problem is 1 phrase in the statement: **all houses decide at the same moment**.

Let's break the statement down:

- **The grid:** `n` rows and `m` columns of `0` and `1`. Rows and columns are numbered from 0 in this editorial.
- **Neighbours:** the houses at `(i - 1 .. i + 1, j - 1 .. j + 1)`, without `(i, j)` itself, and only those inside the grid. A corner house has 3 neighbours, a house on an edge has 5, an inner house has 8.
- **The rule for a lit lamp:** it stays lit when the number of lit neighbours is 2, 3 or 4. With 0 or 1 it goes off, and with 5 or more it goes off.
- **The rule for a dark lamp:** it lights up when exactly 3 neighbours are lit. With any other count it stays dark.
- **At the same moment:** every house looks at the lamps **as they were at the start of the night**. If house `(0, 2)` lights up tonight, house `(1, 1)` must not see that new light until tomorrow night. **This is the important part.**

Here is Sample 1 with the count of lit neighbours written in each cell:

```
grid      lit neighbours
0 1 0     2 2 3
0 1 1     4 4 3
1 1 0     2 3 3
```

Read it cell by cell with the rule: `(0, 0)` is dark with 2, stays 0. `(0, 1)` is lit with 2, stays 1. `(0, 2)` is dark with 3, becomes 1. `(1, 0)` is dark with 4, stays 0. `(1, 1)` is lit with 4, stays 1. `(1, 2)` is lit with 3, stays 1. `(2, 0)` is lit with 2, stays 1. `(2, 1)` is lit with 3, stays 1. `(2, 2)` is dark with 3, becomes 1. That gives `011 / 011 / 111`.

> **Note:** In an interview, ask "do the cells update together or one by one?" before anything else. With one-by-one updates the answer depends on the order you visit the cells, and it is a different problem. Here the statement says together, and every line of the solution must respect it.

The shape of the solution, before we know the details:

```
read n, m, t and the grid -> repeat t times: decide every cell from tonight's grid -> print the grid
```

### Questions about the input

- How big is the grid? **From 1 × 1 up to 300 × 300**, so up to `9 · 10^4` houses.
- How many nights? **From 0 to 10.** With `t = 0` nothing changes.
- How is a row given? **As 1 string of `m` characters,** with no spaces between the lamps.
- Can the grid be 1 row or 1 column? **Yes.** Then every house has at most 2 neighbours, so no dark lamp can ever light up, and a lit lamp stays only if both its neighbours are lit.

### Questions about the output

- What is printed? **The whole grid after `t` nights,** in the same format: `n` strings of `m` characters.
- Can everything be dark? **Yes.** Then print `n` lines of zeros, never an empty line.
- Is there always exactly 1 answer? **Yes.** Every lamp is decided by the rule, so the grid after each night is fixed.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's run a few villages by hand.

**Example 1:** Sample 1, the 3 × 3 grid above with `t = 1` → `011 / 011 / 111`.

**Why this example?** It has every kind of decision: lit lamps that stay with 2, 3 and 4 neighbours, dark lamps that light up with 3, and a dark lamp with 4 that stays dark. And the centre house shows that 4 is still allowed for a lit lamp, which is where our rule differs from the famous one with "2 or 3".

**Example 2:** `1 5 1` with `11111` → `01110`.

**Why this example?** A single row. Each end house has only 1 neighbour and goes off; the 3 inner ones have 2 lit neighbours each and stay. It checks the edges of the grid in the simplest shape.

**Example 3:** `3 3 1` with all lamps lit → `101 / 000 / 101`.

**Why this example?** The corners have 3 lit neighbours and stay. The edge houses have 5 and the centre has 8: too crowded, off. It checks the upper limit 4, and that a corner has only 3 neighbours, not 8.

**Example 4:** Sample 3, `2 3 2` with `111 / 111` → `000 / 000`.

**Why this example?** It has 2 nights. Night 1 gives `101 / 101` (the corners have 3, the middle houses have 5). Night 2 starts from that new grid: each corner now has only 1 lit neighbour and goes off, and each middle house is dark with 4 lit neighbours, not 3, so it stays dark. A whole village going dark must still print zeros.

Let's do Example 1 by hand, in the order a program would: row by row, left to right, from `(0, 0)`. For each house we count the lit neighbours in the **original** grid.

- `(0, 0)`: neighbours `(0, 1) = 1`, `(1, 0) = 0`, `(1, 1) = 1`: 2 lit. Dark, not 3: stays `0`.
- `(0, 1)`: neighbours `(0, 0)`, `(0, 2)`, `(1, 0)`, `(1, 1)`, `(1, 2)` = `0, 0, 0, 1, 1`: 2 lit. Lit with 2: stays `1`.
- `(0, 2)`: neighbours `(0, 1)`, `(1, 1)`, `(1, 2)` = `1, 1, 1`: 3 lit. Dark with 3: becomes `1`.
- `(1, 0)`: neighbours `(0, 0)`, `(0, 1)`, `(1, 1)`, `(2, 0)`, `(2, 1)` = `0, 1, 1, 1, 1`: 4 lit. Dark, not 3: stays `0`.
- `(1, 1)`: all 8 around it: `0, 1, 0, 0, 1, 1, 1, 0`: 4 lit. Lit with 4: stays `1`.
- `(1, 2)`: `(0, 1)`, `(0, 2)`, `(1, 1)`, `(2, 1)`, `(2, 2)` = `1, 0, 1, 1, 0`: 3 lit. Stays `1`.
- `(2, 0)`: `(1, 0)`, `(1, 1)`, `(2, 1)` = `0, 1, 1`: 2 lit. Stays `1`.
- `(2, 1)`: `(1, 0)`, `(1, 1)`, `(1, 2)`, `(2, 0)`, `(2, 2)` = `0, 1, 1, 1, 0`: 3 lit. Stays `1`.
- `(2, 2)`: `(1, 1)`, `(1, 2)`, `(2, 1)` = `1, 1, 1`: 3 lit. Dark with 3: becomes `1`.

Observations:

- **Each decision needs only the 3 × 3 square around the house,** clipped at the edges of the grid. That is at most 8 reads.
- **Every decision must read the old grid.** On paper we kept the original grid in front of us. A program writes into the grid as it goes, so it must keep the old values somewhere.
- **A cell has 2 states that matter during the night:** what it is tonight and what it will be tomorrow. Each is just 1 bit.

**A wrong turn first.** The obvious program updates the grid in place: compute the count, write the new 0 or 1, move on. On Example 1 it agrees with us for the first 4 houses, and `(0, 2)` correctly becomes `1`. Then it reaches the centre `(1, 1)`. Its neighbour `(0, 2)` is now `1` (just written), so the centre counts 5 lit neighbours instead of 4, and goes off. From there the damage spreads: `(2, 0)` now sees the dark centre and counts 1, so it goes off, and `(2, 1)` counts 1 and goes off too. The program prints `011 / 001 / 000`. **But this gives the wrong answer!** The answer is `011 / 011 / 111`. **Lesson: when all cells change at the same moment, every read must see the old value. Writing the new value where the old one was destroys information that later cells still need.**

**A second wrong turn.** To count the neighbours, it is tempting to loop over the full 3 × 3 square and add up what is lit, forgetting that the square contains the house itself. On Example 1, the centre `(1, 1)` is lit and now counts 5, so it goes off; `(0, 1)` counts 3 and stays, which hides the bug for that cell. The output becomes `011 / 001 / 111`. **But this gives the wrong answer!** **Lesson: skip `(a, b) = (i, j)`, or subtract the cell's own bit after the loop. A dark cell hides this bug, because it adds 0, so test it with lit cells.**

**A third wrong turn.** Some programs avoid the edge checks by wrapping around: row `-1` becomes row `n - 1`, column `m` becomes column 0. That is a different village, shaped like a ring. In a 4 × 4 grid with only the border lit, the corner `(0, 0)` has 2 true lit neighbours and stays lit, but with wrapping it also sees `(3, 3)`, `(3, 0)`, `(3, 1)`, `(0, 3)` and `(1, 3)`, 7 lit in all, and goes off. **Lesson: houses outside the grid do not exist. Clip the 3 × 3 square at the edges.**

**Could a clever visiting order save the plain in-place update?** It is a fair question: if the trouble is reading neighbours that were already changed, maybe walking the grid in another order avoids it. It does not. Whatever order you pick, take the house that is visited last among a pair of neighbours: the other one was already changed. Every house has neighbours in all directions (above, below, left, right and the diagonals), so with row-major order the houses above and to the left are always new, with reversed order the houses below and to the right are, and a column-by-column order only moves the problem. As soon as 2 neighbouring houses exist, some read sees a new value. **The old values have to be kept somewhere,** and the only question is where: in a second grid, or inside the same cells.

### Brute force

The fix for the first wrong turn is to read from a copy that does not change. The slowest correct way does it for every house: copy the whole grid, then decide the house from the copy.

```
repeat t times:
    tonight = copy of grid
    for each house (i, j):
        old = copy of tonight
        count the lit neighbours of (i, j) in old
        grid[i][j] = the rule applied to old[i][j] and the count
```

It is correct: `old` is always the grid at the start of the night. But each copy is `n · m` characters, and there is 1 copy per house. On a 300 × 300 grid that is `9 · 10^4 · 9 · 10^4 ≈ 8 · 10^9` characters per night, and up to 10 nights. In C++ that takes about 11 seconds on our largest tests, against 1 second. It is a real mistake: the programmer knew a copy was needed but put it inside the loop instead of outside.

### Better

Copy once per night. `tonight` never changes during the night, so every house can read it:

```
repeat t times:
    tonight = copy of grid
    for each house (i, j):
        count the lit neighbours of (i, j) in tonight
        grid[i][j] = the rule applied to tonight[i][j] and the count
```

This is `O(n · m)` per night, `O(n · m · t)` in all, about `8 · 10^6` neighbour reads at the limits, which is fast. Its only cost is memory: a second grid of `n · m` cells. For this problem that is fine. But this chapter is about **in-place** techniques, and in an interview the follow-up is almost always "now do it without the second grid".

### Optimal

A cell holds `0` or `1`, so it uses only bit 0 of an `int`. The other bits are free. **Keep tonight's lamp in bit 0 and tomorrow's lamp in bit 1, in the same cell.** During the night every cell holds 1 of 4 values:

| value | bit 1 (tomorrow) | bit 0 (tonight) | meaning |
|---|---|---|---|
| 0 | 0 | 0 | dark, stays dark |
| 1 | 0 | 1 | lit, goes off |
| 2 | 1 | 0 | dark, lights up |
| 3 | 1 | 1 | lit, stays lit |

The night has 2 passes:

**Pass 1: decide.** For every cell, count the lit neighbours by reading **only bit 0**: `g[a][b] & 1`. Bit 0 is never changed in this pass, so every read sees tonight's lamp, even for cells that were already decided. Then apply the rule and store the result in bit 1: `g[i][j] |= new << 1`.

**Pass 2: move tomorrow into tonight.** For every cell, `g[i][j] >>= 1`. Bit 1 drops into bit 0, and the old bit 0 falls off. Now the grid holds plain `0` and `1` again, ready for the next night.

Let's run Example 1 with the encoding. Pass 1, row by row:

- `(0, 0)`: 0 with 2 lit → new 0 → stores `0`.
- `(0, 1)`: 1 with 2 → new 1 → stores `3`.
- `(0, 2)`: 0 with 3 → new 1 → stores `2`.
- `(1, 0)`: 0 with 4 → new 0 → stores `0`.
- `(1, 1)`: 1 with 4. Its neighbour `(0, 2)` now holds `2`, but `2 & 1 = 0`, so it is still counted as dark, exactly as tonight. New 1 → stores `3`.
- `(1, 2)`: 1 with 3 → stores `3`.
- `(2, 0)`: 1 with 2 → stores `3`.
- `(2, 1)`: 1 with 3 → stores `3`.
- `(2, 2)`: 0 with 3 → stores `2`.

After pass 1 the grid is `0 3 2 / 0 3 3 / 3 3 2`. Pass 2 shifts every cell right: `0 1 1 / 0 1 1 / 1 1 1`. That is the expected output, and the trap of the first wrong turn is gone: the centre read `(0, 2)` as `2 & 1 = 0`.

> **Note:** The same idea works with other codes, for example "`-1` means lit tonight but dark tomorrow, `2` means dark tonight but lit tomorrow", and many solutions use that. Bits are cleaner: reading tonight is always `& 1`, reading tomorrow is always `>> 1`, and no table of special values is needed. It also scales: with 8 bits you could keep 8 nights of history in 1 `int`.

**C++.**

```cpp
for (int night = 0; night < t; night++) {
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) {
            int lit = 0;
            for (int a = max(0, i - 1); a <= min(n - 1, i + 1); a++)
                for (int b = max(0, j - 1); b <= min(m - 1, j + 1); b++)
                    if ((a != i || b != j) && (g[a][b] & 1)) lit++;
            int now = (g[i][j] & 1) ? (lit >= 2 && lit <= 4) : (lit == 3);
            g[i][j] |= now << 1;
        }
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) g[i][j] >>= 1;
}
```

`max(0, i - 1)` and `min(n - 1, i + 1)` clip the square at the edges, so no index ever leaves the grid. `(a != i || b != j)` skips the house itself. The comparison `lit >= 2 && lit <= 4` is a `bool`, which becomes 0 or 1 when stored in `now`.

**Java.**

```java
for (int night = 0; night < t; night++) {
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) {
            int lit = 0;
            for (int a = Math.max(0, i - 1); a <= Math.min(n - 1, i + 1); a++)
                for (int b = Math.max(0, j - 1); b <= Math.min(m - 1, j + 1); b++)
                    if ((a != i || b != j) && (g[a][b] & 1) == 1) lit++;
            boolean on = (g[i][j] & 1) == 1 ? (lit >= 2 && lit <= 4) : (lit == 3);
            g[i][j] |= (on ? 1 : 0) << 1;
        }
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) g[i][j] >>= 1;
}
```

Java does not turn a `boolean` into a number by itself, so `(on ? 1 : 0)` does it. Also, in Java `g[a][b] & 1` is an `int`, and an `if` needs a `boolean`, so the code compares it with `== 1`. Watch the brackets: `g[a][b] & 1 == 1` would be read as `g[a][b] & (1 == 1)` and not compile.

**Why is it correct?** In pass 1, the only write is `g[i][j] |= ...`, which sets bit 1 and never touches bit 0. All reads take bit 0. So every count in pass 1 is computed from tonight's lamps, exactly as if all houses decided at the same moment. Bit 1 of each cell is the rule applied to its own tonight value and its count, so after pass 2 every cell holds tomorrow's lamp. Each night starts from plain 0/1 values, so the same argument repeats for all `t` nights.

**Complexity boxes.** The brute force is `O((n · m)^2 · t)`. The copy per night is `O(n · m · t)` time and `O(n · m)` extra memory. Could the time be better? Every house must be decided every night, and each decision depends on its neighbours, so `O(n · m)` per night is the floor. The encoding keeps that time and brings the extra memory down to `O(1)`.

## Writing The Solution

If the 2 bits and the 2 passes are clear, the code is short. Sanity checks first:

- Do all neighbour reads use `& 1`, never the whole value?
- Is the cell itself skipped when counting?
- Is the square clipped at the edges with `max(0, ...)` and `min(n - 1, ...)`, not wrapped with `%`?
- Is the rule right for both states: lit stays with 2 to 4, dark lights with exactly 3?
- Is the shift `>>= 1` done after the whole grid is decided, not inside pass 1?
- With `t = 0`, does the program print the grid unchanged?
- Is the output built in 1 string of `n` lines?

**About reading the grid.** Each row comes as 1 string like `0110`. C++ reads it with `cin >> row` and turns each character into a number with `row[j] - '0'`. Java reads it with `in.next()` and `row.charAt(j) - '0'`. Printing goes the other way: `'0' + g[i][j]`.

**Test it against the brute force.** A small script that makes random grids up to 6 × 6 with random `t`, and compares the fast program with the simple "new grid every night" program, finds all 3 wrong turns within a few tries. The plain in-place update fails almost at once. The self-count needs a lit cell whose true count is 1 or 4, which random grids give often. The wrap-around needs a lit house on an edge facing a lit house on the far edge, also common in small grids.

[[code-tabs]]

The C++ and Java programs match line by line. The C version keeps the grid in 1 flat array `g[i * m + j]` and checks the edges with `a >= 0 && a < n` instead of `max` and `min`; the effect is the same. The Python version counts each row of the square with a slice `g[a][lo:hi]`, which is shorter and faster in Python, and subtracts the cell's own bit at the start.

## Testing / Reflection

Let's run the code on Sample 1. We watch every house count its lit neighbours from bit 0 and store tomorrow's lamp in bit 1, so the cells fill up with 0, 1, 2 and 3. At the end of the night every cell is shifted right by 1 bit.

[[visual:kesarpur-lamps-dry-run]]

During the night the grid becomes `0 3 2 / 0 3 3 / 3 3 2`. After the shift it is `011 / 011 / 111`.

**Time complexity:** each night visits every cell once in pass 1 and reads at most 8 neighbours, and visits every cell once more in pass 2. That is `O(n · m)` per night and `O(n · m · t)` in all: about `9 · 10^4 · 9 · 10 ≈ 8 · 10^6` reads at the limits, against about `8 · 10^10` character copies for the brute force over 10 nights.

**Space complexity:** `O(1)` extra beyond the grid itself. The grid is stored as `int` (or as characters in C), and the 2 bits fit easily.

Interesting observations:

- **A cell has spare bits.** Whenever the values are small, the unused bits can carry a second layer of information. This is the same "in-place marking" idea as using the first row and column as flags.
- **Reads and writes must touch different bits.** That is the whole correctness argument: pass 1 writes only bit 1 and reads only bit 0.
- **The rule is just 2 lines.** Change the numbers (stay with 2 to 4, light with 3) and the program stays the same. Only the condition changes.
- **Order does not matter any more.** With the encoding, visiting the cells column by column or backwards gives the same answer. With the plain in-place update, each order gives a different wrong answer.
- **Lines and columns are calm.** A single row or column can never light a dark lamp, because no house there has 3 neighbours.

How we tested it:

- The brute force, building a new grid each night, checked every small test.
- Sample 1 and many random tests catch the plain in-place update.
- All-lit grids, and lit houses with exactly 1 or 4 lit neighbours, catch counting the house itself.
- Grids with only the border lit catch wrapping around the edges.
- Single rows, single columns and 1 × 1 grids check the edge clipping.
- `t = 0`, all-dark grids and grids that go dark check the plain cases.
- 300 × 300 grids with 5 to 10 nights catch the copy made for every house.

Common mistakes:

- Writing the new 0 or 1 straight into the grid during the night.
- Counting the house itself as its own neighbour.
- Wrapping around the edges with `%`.
- Reading `g[a][b]` instead of `g[a][b] & 1` in pass 1, which counts a value 2 or 3 as "lit".
- Shifting the cell right as soon as it is decided, inside pass 1, which is the plain in-place bug again.
- Copying the grid inside the cell loop instead of once per night.

Related problems in this chapter: `zero-rows-cols-marking` (in-place marking with the first row and column as flags), `rotate-layer-k-steps` (rings of a grid turned in place) and `count-negatives-sorted-grid` (another grid walk that must respect the edges).

Interview follow-ups:

- **What if the grid is infinite, with only a few lit lamps?** Store only the lit cells in a hash set. Each night, count neighbours only for lit cells and their neighbours, using a hash map of counts.
- **What if `t` is up to `10^9`?** The grid has finitely many states, so it must repeat. Store each grid (or its hash) after each night; when one repeats, jump ahead by the cycle length.
- **What if the edges should wrap?** Then `(i + di + n) % n` is right, and it is a different problem. Ask first.
- **What if the cells must stay plain 0/1 during the night, so no encoding is allowed?** Keep only 2 saved rows: the old copy of the row above and the old copy of the current row. A house needs only rows `i - 1`, `i` and `i + 1`; row `i + 1` is not yet changed, and the other 2 are in the saved rows. That costs `O(m)` extra memory instead of `O(n · m)`.
- **What if the grid is too large to hold 2 copies, and the updates must be in place?** That is exactly when the bit encoding is needed; it costs no extra memory.

**Revision card:** bit 0 = tonight, bit 1 = tomorrow; count with `g & 1` over the clipped 3 × 3 square without the cell; `g |= new << 1`; after the whole grid `g >>= 1`; `O(n · m · t)` time, `O(1)` extra.

**When every cell must change at the same moment, never overwrite what others still need to read: give the new value its own bit, and swap it in only after everyone has read.**
