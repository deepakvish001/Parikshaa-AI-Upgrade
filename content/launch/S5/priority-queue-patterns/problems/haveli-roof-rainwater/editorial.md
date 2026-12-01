## Problem

**A roof is a grid of tiles with heights `h[i][j]`. Rain water flows between tiles that share a side and leaves the roof only over the outer edge. After a long rain, print the total water that stays on the roof and the number of tiles that hold some water.**

```text
Input          Output
1              4 3
4 5
3 3 4 3 3
3 1 2 0 4
3 2 5 1 3
3 2 3 3 3
```

The bottom row has an edge tile of height 2, a gap in the rim. Every inner tile that can reach that gap without climbing above 2 can only hold water up to level 2. The tile of height 1 holds 1 unit, the tile of height 0 holds 2 units, and the tile of height 1 below it holds 1 unit: 4 units on 3 tiles. The tile of height 5 and the two inner tiles of height 2 stay dry.

## Understand The Problem

Let's not jump to code. Water on a grid feels like a simulation problem, and a simulation is easy to get almost right. If we understand the problem with a system first, we make fewer mistakes later.

> **Note:** In an interview, the first question for any "water on a grid" problem is: **which cells are neighbours?** Four (sharing a side) or eight (also at corners)? The answer changes the result, and our tests are built to catch the wrong one.

Let's break the statement into its **key parts**:

- The roof is an `r × c` grid of tile heights.
- Water moves only between tiles that share a **side**: up, down, left, right.
- Water leaves the roof only from the **edge**: the first or last row or column.
- Every tile gets a **water level** `L`: the lowest height at which water standing on it could still find a way off the roof.
- A tile holds `L − h` units if `L > h`, and nothing otherwise. Edge tiles never hold water.
- Print the **total water** and the **number of wet tiles**.
- `t` roofs, each on its own.

What is that level, exactly? Think of a path from the tile to the edge. Water standing at level `L` can run along the path only if no tile on the path is higher than `L`. So the water level of a tile is

`L = the smallest, over all paths to the edge, of the highest tile on the path`

counting the tile itself and the edge tile. This is called a **minimax path**: minimise the maximum. Keep this definition in mind; every method below computes it.

Before any logic, let's write the shape of the function we will fill in:

```python
def trapped_water(h):
    # h[i][j]: the height of the tile in row i, column j
    # return: (total water units, number of tiles that hold water)
    ...
```

We don't know the body yet. But we know it gets one grid and returns two numbers.

### Questions about the input

- How big is a roof? Up to **`10^5` tiles** in total over the file, in any shape: `1 × 100000`, `316 × 316`, and so on.
- Can a roof be one row or one column? **Yes.** Then every tile is on the edge, and the answer is `0 0`.
- How high are the tiles? **0 to `10^6`.**
- Can heights repeat? **Yes**, often. Flat areas are common.

### Questions about the water

- Can water flow uphill? **No.** Water at level `L` covers every connected tile lower than `L`.
- Can water leak between two tiles that touch only at a corner? **No.** The statement joins only tiles that share a side.
- Does a tile whose height equals its level count as wet? **No.** It holds `L − h = 0` units.
- Does the order of rain matter? **No.** We look at the final state after a very long rain.

### Questions about the edge

- Which tiles are edge tiles? Every tile in row 0, row `r − 1`, column 0 or column `c − 1`. The four corners are edge tiles too, but they never touch an inner tile along a side.
- Can an edge tile hold water? **No.** Water on it can always step off the roof.
- Does a low corner matter? **Only with 8 neighbours.** With 4 neighbours, a corner's two neighbours are both edge tiles, so a corner can never be the way out for an inner tile.

### Questions about the order of work

- Can we compute the tiles in reading order, row by row? **Not directly.** A tile's level depends on tiles that may be far away, in any direction. The brute force below does read the roof row by row, and pays for it with many repeated sweeps.
- Is there **some** order in which each tile can be settled once and for all? **Yes**, and finding it is the whole problem: the order of increasing water level, starting from the rim.
- Do roofs share anything? **No.** Every roof starts with a fresh heap and a fresh `seen` table. Our files hold up to `10^4` small roofs, so leftovers from a previous roof show up at once.

### Questions about the output

- The total water: up to about `10^5 · 10^6 = 10^11`, far above `2147483647`. **64-bit.**
- The wet count: up to the number of inner tiles, `(r − 2)(c − 2)`.
- Both numbers are 0 when nothing stays.

> **Note:** Questions are short but important; if one answer changes, the solution changes. With 8 neighbours, the second sample's third roof would hold no water at all, instead of 38 units.

Now we understand the input and the output. Let's move towards a solution.

## Coming Up With The Solution

Let's look at a few small examples first.

```text
5 5 5
5 1 5        ->  4 1
5 5 5
```

**Why this example?** It is the easiest bowl: one inner tile, closed in by height 5. Its level is 5, so it holds `5 − 1 = 4` units.

```text
5 5 5 5 5
5 1 5 1 5
5 1 5 1 0    ->  0 0
5 1 1 1 5
5 5 5 5 5
```

**Why this example?** It looks like two closed pools, one in column 1 and one in column 3. If you look along any straight row or column from the tile at row 1, column 1, you hit height 5 in every direction. But the tiles of height 1 form a **U-shaped channel**: down column 1, across row 3, up column 3, and out through the edge tile of height 0 at row 2. So every tile of the channel drains, and nothing stays. Water follows **bent** paths.

```text
3 3 3 3
3 3 1 3      ->  3 2
3 2 3 3
3 3 3 3
```

**Why this example?** The two low tiles touch only at a corner. With 4 neighbours, each is closed in by height 3 on its own: `2 + 1 = 3` units on 2 tiles. With 8 neighbours they would join, which here still gives the same answer, but in the second sample's third roof, where the corners of the rim are 0, joining at corners would drain everything.

```text
4 4 4 4 4
4 1 1 1 4
4 1 9 1 4    ->  24 8
4 1 1 1 4
4 4 4 4 4
```

**Why this example?** An island of height 9 stands in the middle of a pool. The island stays dry, and the 8 tiles around it fill to level 4: `8 · 3 = 24` units. A tall inner tile does not raise the water level; only the rim decides.

```text
5 5 5 5
5 2 3 5      ->  10 4
5 3 2 5
5 5 5 5
```

**Why this example?** One pool, but its floor is uneven. All four inner tiles share one water surface at level 5, so the deep tiles hold 3 units and the shallow ones 2: `3 + 2 + 2 + 3 = 10`. The level belongs to the pool, not to each tile's floor.

We will use the first sample for the hand run: it has a gap in the rim, water that reaches the gap along a bent path, dry inner tiles, and one tall inner tile.

Some observations:

- The water level of a tile is a **minimax path** value: the lowest possible "highest tile" over all paths to the edge.
- Every edge tile has level = its own height: it is already at the edge.
- The **lowest tile of the whole rim** matters most: water anywhere inside that can reach it without climbing will drain down to its height.
- A tile's level is at least its own height, and at most the level of any neighbour, if that is higher than the tile's height. In a formula: `L(x) = max(h(x), min over neighbours y of L(y))` for every inner tile.

### Brute force

Let's start from index 0. The formula above gives a direct method: start every inner tile at level "infinity" and every edge tile at its height, then sweep the roof row by row and set

`level = max(height, smallest level among the 4 neighbours)`

for every inner tile. Repeat whole sweeps until nothing changes. Each sweep can only lower levels, and the levels never go below the true values, so the process stops at the right answer.

```python
changed = True
while changed:
    changed = False
    for i in range(1, rows - 1):
        for j in range(1, cols - 1):
            best = min(lev[i - 1][j], lev[i + 1][j], lev[i][j - 1], lev[i][j + 1])
            v = max(h[i][j], best)
            if v < lev[i][j]:
                lev[i][j] = v
                changed = True
```

Let's run it from index 0 on the first sample. The inner tiles are at rows 1 and 2, columns 1, 2 and 3, with heights `1 2 0` and `2 5 1`. The levels start at infinity (written `∞`).

```text
sweep 1, row 1:  (1,1): neighbours 3, ∞, 3, ∞  -> max(1, 3) = 3
                 (1,2): neighbours 4, ∞, 3, ∞  -> max(2, 3) = 3
                 (1,3): neighbours 3, ∞, 3, 4  -> max(0, 3) = 3
sweep 1, row 2:  (2,1): neighbours 3, 2, 3, ∞  -> max(2, 2) = 2
                 (2,2): neighbours 3, 3, 2, ∞  -> max(5, 2) = 5
                 (2,3): neighbours 3, 3, 5, 3  -> max(1, 3) = 3
sweep 2, row 1:  (1,1): neighbours 3, 2, 3, 3  -> max(1, 2) = 2   changed
                 (1,2): neighbours 4, 5, 2, 3  -> max(2, 2) = 2   changed
                 (1,3): neighbours 3, 3, 2, 4  -> max(0, 2) = 2   changed
sweep 2, row 2:  (2,3): neighbours 2, 3, 5, 3  -> max(1, 2) = 2   changed
sweep 3:         nothing changes, stop
```

(The neighbours are listed as up, down, left, right.) The final levels are `2 2 2` and `2 5 2`. The water is `(2 − 1) + (2 − 2) + (2 − 0) + (2 − 2) + (5 − 5) + (2 − 1) = 4` on 3 tiles: the expected `4 3`.

Look at what happened: the low level 2 entered at the bottom gap and needed a **second sweep** to climb to row 1, because the sweep goes top to bottom. Information that has to travel **against** the sweep moves only one step per sweep. On a winding channel that turns back again and again, that means one full sweep per step of the channel. Our `maze` anti test has a channel of tens of thousands of steps on a roof of about `10^5` tiles: billions of steps. This is our `solutions/brute.py`; a C++ copy of it runs out of time.

How many sweeps can it take? Each sweep moves the low level at least one tile further along every path, so it never needs more than `r · c` sweeps; and on a channel that winds back and forth it really does need about one sweep per tile of the channel that runs against the sweep direction. Our `maze` test of `315 × 315` tiles has about 150 channel rows, half of them running right to left, each about 300 tiles long: tens of thousands of sweeps of `10^5` tiles each.

There are two other "brute" ideas worth naming. For every inner tile, run a search for its best path to the edge: correct, but `O((r · c)^2)` with `10^5` tiles. Or simulate the rain unit by unit: the heights go up to `10^6`, so that is hopeless. All of them do the same work again and again.

Let's look at the **complexity boxes**:

- `O(r · c · log(r · c))`: one heap push and pop per tile.
- `O(r · c)`: one visit per tile with `O(1)` work; possible only if we could visit the tiles in the right order without sorting.
- `O((r · c)^2)`: what we have in the worst case.

> **Note:** Don't decide yet which observation will help; look at all of them. The one about the **lowest tile of the rim** is the one that tells us where to start.

### Optimal

**Wrong turn: think in straight lines.** For water between pillars in one row, the level of a spot is the smaller of the highest pillar on its left and the highest on its right. It is very tempting to do the same in 2D: the level of a tile is the smallest of the four "highest tile to the left / right / up / down".

Run it on the U-shaped channel example. For the tile at row 1, column 1, the highest tile to the left is 5, to the right 5, up 5, down 5. So its level would be 5, and it would hold 4 units. **But this is a wrong answer!** The water escapes along the bent channel to the edge tile of height 0. The lesson for our toolbox: **in 2D, water follows any path, not only straight lines; a level is a property of paths, so compute it with a graph method.**

So let's think about paths. Here is the key idea. **Look at the lowest tile of the rim**, say it has height `b`. Take any inner neighbour `x` of that tile.

- If `h(x) < b`, water on `x` can leave through the rim tile, so its level is at most `b`. Can it be lower than `b`? Any path from `x` to the edge must leave through some rim tile, and every rim tile is at least `b` high. So the highest tile on any path is at least `b`. The level of `x` is **exactly `b`**, and `x` holds `b − h(x)` units.
- If `h(x) ≥ b`, the path through the rim tile has highest tile `h(x)`, and no path can do better than `h(x)` because it starts at `x`. The level of `x` is exactly `h(x)`: it stays **dry**.

Either way, we now know the level of `x` for sure. And here is the beautiful part: `x` can now act like **a new piece of the rim**, with height = its level. Water further inside that reaches `x` sees a wall of exactly that level. So we can add `x` to the rim and repeat: take the lowest piece of the (new) rim, look at its unseen neighbours, settle their levels, add them.

This is exactly a **min-heap of rim pieces**, keyed by their level:

1. Push every edge tile as `(its height, row, col)` and mark it seen.
2. Pop the lowest `(level, i, j)`.
3. For each of its 4 neighbours `(x, y)` not seen yet: mark it seen. If `h(x, y) < level`, it holds `level − h(x, y)` units, and it joins the rim with the **same** level. Otherwise it joins the rim with its **own height**.
4. Repeat until the heap is empty.

Why is it right to settle a neighbour the moment we first see it? Because we always grow from the **lowest** rim piece. When we pop a piece at level `ℓ`, every rim piece still in the heap is at least `ℓ`. The neighbour `x` is enclosed by the current rim; to leave, any path from `x` must cross the rim somewhere, at a piece of level at least `ℓ`. So the best possible "highest tile" for `x` is `max(h(x), ℓ)`, and the path through the popped piece achieves it. That is the same argument as for the very first rim tile, repeated.

### Comparing with Dijkstra

It helps to put the two side by side.

```text
                      Dijkstra (shortest path)        roof water (this problem)
start                 the source, distance 0          every edge tile, at its height
value of a path       sum of edge lengths             highest tile on the path
extend p to x         dist(p) + w(p, x)               max(level(p), h(x))
heap key              distance                        water level
settled when          popped                          first seen (pushed)
```

The only real difference is the last row. In Dijkstra, a node can be pushed several times with better and better distances, and it is settled when it is popped. Here, the value of `x` is known the moment we first see it from the smallest key, so we settle it at once and never push it again. That is why one `seen` mark at push time is enough.

### Why the first visit is final

Let's state the invariant carefully, because the whole method rests on it. Call the set of seen tiles `S`. We claim that at every moment:

1. Every tile in `S` already has its **true** water level (the value we pushed it with, or for edge tiles their height).
2. The heap holds exactly the tiles of `S` that may still have unseen neighbours, keyed by their true level.

At the start, `S` is the rim, and both statements hold: an edge tile's level is its height. Now suppose we pop `(ℓ, p)`, the smallest key, and look at an unseen neighbour `x`. Every path from `x` to the edge starts inside the unseen area and must, at some point, step onto a tile of `S`. Walk along the path from `x` and stop at the first tile `q` that is in `S`; the tile just before `q` is still unseen. Could `q` have been popped already? No: when a tile is popped, all its neighbours become seen, and the tile before `q` is still unseen. So `q` is still in the heap (or it is `p` itself, whose level is `ℓ`), and since `ℓ` is the smallest key, `level(q) ≥ ℓ`. Water on `x` that leaves through `q` must reach a height of at least `level(q) ≥ ℓ`. So the level of `x` is at least `max(h(x), ℓ)`. And the path `x → p → (p's best way out)` reaches exactly `max(h(x), ℓ)`. So `level(x) = max(h(x), ℓ)`, which is the key we push. Both statements still hold, and by induction they hold to the end.

This is the same reasoning as in Dijkstra's proof: the smallest key in the heap cannot be improved, because every other way in passes through a key that is at least as large.

If this reminds you of Dijkstra's shortest paths, it should: it is Dijkstra with "path length = the highest tile on the path" instead of "the sum of the edges". The heap always expands the cheapest known frontier first, so every value is final the moment it is set.

**A second wrong turn: forgetting the level when pushing.** After filling a tile `x` with water up to level `ℓ`, it is tempting to push `x` with its own height `h(x)`, because "that is the tile's height". Run it on the first sample: the tile of height 1 at `(1, 1)` is filled to level 2 and pushed as `(1, 1, 1)`. It is now the lowest piece of the rim, so it is popped next, and its neighbour `(1, 2)` of height 2 is compared with level 1: not lower, so it becomes a wall at 2. That is right by luck. But follow it on: the tile of height 0 at `(1, 3)` is filled to level 2 and pushed as `(0, 1, 3)`; its neighbour `(2, 3)` of height 1 is then compared with level 0, stays "dry", and the total comes out as 3 instead of 4. **But this is a wrong answer!** The water surface of a filled tile is at level `ℓ`, and that surface is the wall the next tile sees. The lesson: **a filled tile is a wall at the water level, not at its floor.**

Why do we mark a tile as seen when we **push** it, and not when we pop it? Because its level is already final at that moment, as we just argued. If we waited until the pop, the same tile could be reached again from another rim piece before it is popped, and it would be pushed twice and its water counted twice. Marking at push time also keeps the heap small: every tile enters it exactly once, so the heap never holds more than `r · c` entries.

A **recap**:

1. All edge tiles go into a min-heap with their heights; mark them seen.
2. Pop the lowest level; settle each unseen 4-neighbour: wet up to the level (push with the level) or dry (push with its height).
3. Add up the water in 64 bits and count the wet tiles.

Here is the pseudocode:

```text
heap = all edge tiles as (h, i, j); mark them seen
water = 0, wet = 0
while heap is not empty:
    (level, i, j) = pop the smallest
    for each of the 4 neighbours (x, y) inside the roof and not seen:
        mark (x, y) seen
        if h[x][y] < level:
            water = water + level - h[x][y]; wet = wet + 1
            push (level, x, y)
        else:
            push (h[x][y], x, y)
return water, wet
```

Let's run it by hand on the first sample. The heap starts with the 14 edge tiles. Their heights are 3 and 4, except the bottom-row tile at `(3, 1)` of height 2. We write only the pops that reach an inner tile.

```text
pop (2, 3,1)   neighbour (2,1) h 2: not lower than 2 -> dry wall, push (2, 2,1)
pop (2, 2,1)   neighbour (1,1) h 1: lower -> holds 1, water 1, wet 1, push (2, 1,1)
               neighbour (2,2) h 5: dry wall, push (5, 2,2)
pop (2, 1,1)   neighbour (1,2) h 2: not lower -> dry wall, push (2, 1,2)
pop (2, 1,2)   neighbour (1,3) h 0: lower -> holds 2, water 3, wet 2, push (2, 1,3)
pop (2, 1,3)   neighbour (2,3) h 1: lower -> holds 1, water 4, wet 3, push (2, 2,3)
pop (2, 2,3)   no unseen neighbour
... the rest of the pops (levels 3, 4 and 5) find no unseen tile
answer 4 3
```

The level 2 entered through the gap at `(3, 1)` and spread through the whole inner area, because every inner tile was reachable without climbing above 2, except the tile of height 5. The heap did in one pass, in the right order, what the sweeps did in three passes. Notice also which tiles were never needed: the 13 other edge tiles at heights 3 and 4 were popped later and found every neighbour already seen. Their heights did not matter at all, because a lower way out existed. If the bottom gap were raised from 2 to 3, the whole inner area would fill to 3 instead, and the answer would change to `(3 − 1) + (3 − 2) + (3 − 0) + (3 − 2) + (3 − 1) = 9` units on 5 tiles.

Now the U-shaped channel, where straight lines failed. Rows and columns are numbered from 0; the rim is height 5 except the edge tile `(2, 4)` of height 0.

```text
pop (0, 2,4)   neighbour (2,3) h 1: not lower than 0 -> dry wall, push (1, 2,3)
pop (1, 2,3)   neighbour (1,3) h 1: not lower -> wall, push (1, 1,3)
               neighbour (3,3) h 1: not lower -> wall, push (1, 3,3)
               neighbour (2,2) h 5: wall, push (5, 2,2)
pop (1, 1,3)   neighbour (1,2) h 5: wall, push (5, 1,2)
pop (1, 3,3)   neighbour (3,2) h 1: not lower -> wall, push (1, 3,2)
pop (1, 3,2)   neighbour (3,1) h 1: not lower -> wall, push (1, 3,1)
pop (1, 3,1)   neighbour (2,1) h 1: not lower -> wall, push (1, 2,1)
pop (1, 2,1)   neighbour (1,1) h 1: not lower -> wall, push (1, 1,1)
... everything else is already seen
answer 0 0
```

The heap followed the channel step by step, always at level 1, around the bend, and every tile of the channel came out dry. No straight line was involved: the heap does not care about directions, only about the lowest rim piece.

And the island in the pool, rim height 4, island 9 in the middle:

```text
pop (4, edge)  the 8 tiles of height 1 next to the rim are reached one by one:
               each is lower than 4 -> holds 3, pushed with level 4
pop (4, ...)   from a filled tile at level 4, the island (2,2) h 9:
               not lower -> dry wall, push (9, 2,2)
answer 24 8
```

The island is reached from the water at level 4 and simply becomes a tall wall that nobody needs. Tall inner tiles never raise the water level; only the lowest way out decides.

Let's also run the second sample's third roof, the five pits that touch only at corners:

```text
rim: 9 everywhere except the corners (0,0) and (4,4), which are 0
pop (0, 0,0)    neighbours (0,1) and (1,0) are edge tiles, already seen
pop (0, 4,4)    the same
pop (9, ...)    from the rim at 9, every inner tile is reached:
                tiles of height 9 become walls at 9,
                tiles of height 1 hold 8, tiles of height 2 hold 7
answer 38 5
```

The corners at height 0 never reach an inner tile, because a corner tile has no inner neighbour that shares a side with it. With 8 neighbours, the corner `(0, 0)` would reach the pit at `(1, 1)` diagonally, then the pit at `(2, 2)`, and so on, and all five pits would drain.

**Remaining problem #1: 4 neighbours only.** The direction list has exactly four entries. Our `pits` tests have low corners and pits that touch diagonally.

**Remaining problem #2: overflow.** A big bowl holds about `8 · 10^10` units in our anti test. Keep `water` in 64 bits.

**Remaining problem #3: tiny roofs.** With one or two rows (or columns), every tile is on the edge. The loop still works: all tiles are seen at the start, no inner tile is ever reached, and the answer is `0 0`.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Are **all** edge tiles pushed at the start, with their own heights, and marked seen? Yes.
- Is a tile marked seen **when it is pushed**, not when it is popped? Yes, so no tile enters the heap twice.
- Do we use exactly **4** directions? Yes.
- Is a filled tile pushed with the **level**, and a dry tile with its **height**? Yes.
- Is `water` **64-bit**? Yes.
- Is `level − h` added only when `h < level`, so a tile with `h == level` is not wet? Yes.
- Java's `PriorityQueue` gets a comparator that compares the level with `Integer.compare` and then the row and column, so the order is the same as the tuples in C++ and Python. Heights are at most `10^6`, so a subtracting comparator would not overflow here, but `Integer.compare` is the habit that never fails.
- C and JavaScript carry a small hand-written min-heap of `(level, cell)` pairs, with the cell stored as `row · cols + col`.

[[code-tabs]]

> **Note:** A grid problem becomes much easier when you draw it. Before reading the code, take the first sample on paper, colour the rim, and colour tiles in the order the heap settles them. Drawing the order yourself, instead of only reading about it, makes the "grow from the lowest rim piece" idea stick.

> **Note:** See how short the loop is: pop, look at four neighbours, settle each one. The real work was seeing that the lowest point of the rim settles its neighbours, and that a settled tile becomes part of the rim.

## Testing / Reflection

Let's watch the code on the first sample. The level 2 enters through the gap in the bottom row; each inner tile is settled once, as wet or as wall.

[[visual:roof-water-dry-run]]

### What is the time complexity?

Every tile is pushed once and popped once, and each heap operation costs `O(log(r · c))`. Each pop looks at 4 neighbours. The time complexity is `O(r · c · log(r · c))` per roof, and over the file about `10^5 · 17 ≈ 1.7 · 10^6` heap steps. The sweeping brute force needs billions on our maze tests.

### What is the space complexity?

The heap can hold up to `r · c` entries, and the `seen` table has `r · c` cells: `O(r · c)`.

In practice the heap holds only the current rim, the boundary between the seen and unseen parts. For a square roof that is about `4 · 316 ≈ 1264` tiles at the start, and it stays around the length of a boundary while the region grows. Only odd shapes, like a long winding channel, make the boundary long.

### Interesting observations

- **Water levels are minimax paths.** Many grid problems hide a path value that is not a sum: "the lowest bridge on the way", "the steepest climb", "the highest wall". Dijkstra's idea, always expanding the cheapest frontier, works for these too, as long as extending a path never makes its value smaller.
- **The 1D trick does not lift to 2D.** In one row, water can only leave left or right, so two running maxima are enough. In 2D, paths can bend, and straight-line maxima overfill. The U-shaped channel is the smallest picture of why.
- **Grow from what you know.** The only levels we know at the start are the edge ones. The heap grows the known region inwards, always from its lowest point, so each new tile is settled for good.
- Tiles are settled in order of **increasing water level**: the popped keys never go down. That is a quick self-check for the code: print the popped levels on a small roof and see that they only go up.
- The heap holds the **current rim**. At any moment, the seen tiles form a region that contains the edge, and the heap holds its inner boundary. The lowest boundary piece is the one that decides what happens next.
- The same code shape solves other "flood from the border" questions: which tiles are reachable from the edge without climbing above `x`, or what is the lowest rim height every inner tile sees. Change what you add up at each settled tile, and the heap does the rest.
- A tile holds water **iff** its level is above its height; a tile equal to its level is dry. That makes the wet count a one-line addition to the same loop.

### Common mistakes

- **Straight-line maxima.** The 1D water formula overfills in 2D. Our edge test with the U-shaped channel catches it.
- **Pushing a filled tile with its own height.** Its neighbours then see a wall that is too low.
- **8 neighbours.** Water leaks at corners where it cannot. Our `pits` tests catch it. In the second sample's third roof, the corner `(0, 0)` at height 0 would reach the pit `(1, 1)` diagonally with level 0, the pit would hold nothing, and the leak would spread from pit to pit along the diagonal.
- **Marking seen only when popping.** A tile can then be pushed several times, with different levels, and its water is counted more than once.
- **Forgetting some edge tiles.** All four sides must be pushed at the start, including the corners; with one row or column, every tile is an edge tile. A roof whose only gap is on the right side, like the U-shaped channel, quickly shows a loop that forgot the last column.
- **`int` for the total.** Our big bowls hold more than `2147483647` units. A single deep pool of 3000 tiles at depth `10^6` is already enough.
- **A max-heap.** Growing from the **highest** rim piece first settles tiles with levels that are too high: the water would not have found its lowest way out yet.
- **Sweeping until nothing changes.** Correct, but our winding-channel tests make it run out of time.

### How the tests were built

Small random roofs were checked against the sweeping brute force. Special shapes target each trap: `bowl` (a high rim around a low inside, lots of water), `leak` (a few low gaps in the rim, so water must find them along bent paths), `maze` (a long winding channel that drains through one gap: the anti test for sweeps), `pits` (pits that touch only at corners, with low corners on the rim: the anti test for 8 neighbours), and `terrace` (gentle slopes with many equal heights). Two anti tests hold about `8 · 10^10` and `10^10` units, far above the 32-bit limit.

### Edge cases our tests check

A single tile, one row, two rows, the smallest bowl, the deepest single tile (`10^6` units), a flat roof, a low corner that drains nothing, a U-shaped channel that drains everything, two pits that touch at a corner, an island in a pool, a tile equal to its level, a channel that drains at height 3, pools of different depths, four separate pits, one pit that drains through a low edge tile next to one that does not, `1 × 100000`-like long thin roofs, and up to `10^4` roofs in a file.

### Interview follow-ups

- "What is the answer if water may also stand on edge tiles, held by a wall around the whole roof of height `H`?" Then the outside is a ring of height `H`; push the edge tiles with key `max(H, h)` and their water `max(0, H − h)`, and continue as before.
- "Print the water level of every tile." Keep a `level` table and write it when a tile is settled.
- "Water also drains into a few given drains inside the roof." Push those drain tiles at the start too, with their heights (or with 0 if a drain takes everything); the rest of the method is unchanged.
- "Use 8 neighbours." Change the direction list; the proof does not care which neighbours are allowed, as long as the rule is the same everywhere.
- "Heights change one tile at a time, and the question is asked after each change." Recomputing costs `O(r · c log(r · c))` each time; doing better is a hard problem, and saying so is a fine answer.
- "Find the single tile where one more drain would save the most water." Try each candidate and rerun, or think about which pools share the same lowest way out. A good answer explains the cost of the simple idea first.
- "The same question for a 3D block of cubes, where water can also flow up and down between layers." The method does not change: the edge is now the outer surface, and each cell has 6 neighbours instead of 4.
- "The roof is a single row." Then this method still works, and it matches the classic two-pointer answer for water between pillars, which is a good way to test your code.

**Reflection links a new idea to an old one: the 1D "water between pillars" idea of running maxima breaks in 2D because water bends; a min-heap that always grows the rim from its lowest point, like Dijkstra with "highest tile" in place of "total length", gives every tile its true level in one pass.**
