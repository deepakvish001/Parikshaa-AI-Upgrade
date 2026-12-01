## Problem

**In a grid of free tiles `.` and stalls `#`, find the longest walk from `S` to `E` that moves down, left, right or up and never uses a tile twice. Print its length in tiles, counting `S` and `E`, or `-1` if `E` cannot be reached. Write it as a recursive function `walk(p, length)` that stops a branch early when even all the tiles it can still reach cannot beat the best walk found so far.**

```text
Input    Output
3 4      9
.#..
E...
.S..
```

Kabir goes right twice, up twice, left, down, and left twice into `E`. That is 9 tiles. Two open tiles are left out, and no walk can use them.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask "is the length counted in tiles or in moves?" before anything else. Here it is **tiles**, with `S` and `E` both counted. A walk where `E` is right next to `S` has length 2, not 1. A one-off error here changes every answer.

Let's break the statement into its **key parts**:

- The grid is at most `8 × 8`, and at most **36** tiles are open.
- There is exactly one `S` and one `E`.
- One step goes to a neighbouring tile **down, left, right or up**. No diagonal steps.
- A walk never uses a tile **twice**.
- A walk **ends** at `E`. It cannot pass through `E` and come back.
- We want the **longest** such walk, measured in **tiles**, or `-1` if there is none.

Before any logic, let's write the shape of the function we will fill in:

```cpp
void walk(int p, int length) {
    // base case: p is E: best = max(best, length); return
    // bound: flood-fill the free tiles reachable from p (not past E)
    //        if E is not among them: return
    //        if length + (their number) <= best: return
    // for each of the four moves to a free tile q:
    //     mark q, walk(q, length + 1), unmark q
}
```

We don't know every line yet. But we know its promise: "**the walk so far has `length` tiles and ends at `p`, its tiles are marked; try every way to go on to `E`, and raise `best` to the longest one.**" The first call is `walk(S, 1)` with only `S` marked: the walk so far is the single tile `S`.

### Questions about the input

- Can `E` be cut off from `S`? **Yes.** Then the answer is `-1`.
- Can `E` be right next to `S`? **Yes.** Then 2 is always possible, but a longer walk may exist too.
- Can there be open tiles that no walk can use? **Yes.** A tile behind `E`, or a dead-end pocket, is never on a walk that reaches `E`.
- Is the grid always square? **No.** Any `rows × cols` up to `8 × 8`.
- How many tiles are open? **At most 36**, `S` and `E` included.

### Questions about the output

- What do we print when `E` cannot be reached? **Only** `-1`.
- Do we print the walk itself? **No.** Only its length.
- Can the answer be every open tile? **Yes**, when one walk passes through all of them. The largest possible answer is 36.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
2 2
S.      ->  3
.E
```

**Why this example?** Four tiles are open, but the answer is 3. From `S`, Kabir goes right or down, and the next step already reaches `E`; the fourth tile cannot be used. The reason is the chessboard colouring: each step changes the colour of the tile, `S` and `E` have the same colour here, so a walk from `S` to `E` has an odd number of tiles. It shows that "every open tile" is not always possible.

```text
1 5
S.E..   ->  3
```

**Why this example?** The two tiles behind `E` are open, but a walk ends at `E`, so it can never use them. Our bound must know this: when it counts the tiles still reachable, it must not count tiles that can only be reached by going through `E`.

```text
3 4
SE..    ->  12
....
....
```

**Why this example?** `E` is right next to `S`, so a walk of 2 tiles is found almost at once. But the longest walk goes all the way round and uses all 12 tiles. A program that stops at the first walk it finds, or that prefers short walks, is wrong.

Some observations:

- This is the grid template from the lesson: **mark, recurse, unmark**. The same tile may be used by many different walks, so the mark must be undone.
- We do not want all walks, only the **longest**. So we keep one number, `best`, the longest walk found so far.
- The number of walks can be **huge**. An open `6 × 6` block has more than 18 million walks from a corner. That is where pruning comes in.

### Brute force

The most direct idea: try every simple walk from `S`, and whenever a walk reaches `E`, compare its length with `best`.

```python
def go(r, c, length):
    global best
    if grid[r][c] == 'E':
        best = max(best, length)
        return
    for dr, dc in ((1, 0), (0, -1), (0, 1), (-1, 0)):
        nr, nc = r + dr, c + dc
        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] != '#' and not visited[nr][nc]:
            visited[nr][nc] = True
            go(nr, nc, length + 1)
            visited[nr][nc] = False
```

It is correct: every walk from `S` to `E` is one path in the recursion tree, and `best` sees every one of them.

But how many calls does it make? We counted them on some of our test grids:

```text
grid                              answer   calls without pruning
first sample                      9        45
open 6 x 6, corner to corner      35       18470411
open 6 x 6, all 36 tiles          36       18454290
open 5 x 7, corner to corner      35       10252963
dead-end room next to S           2        17641634
E cut off from a 35-tile block    -1       14113349
```

18 million calls is fine in C++, about a tenth of a second. In Python it is not: this brute force runs for 8 to 11 seconds on those grids, far over the 3-second limit. So the tests include these grids, and the program without pruning gets TLE in Python. We need a way to skip most of those calls.

Look at the last two rows. In the "room" grid the answer is 2: `E` is right below `S`, and the rest of the grid is a block of 35 tiles that touches `E` only through `S`. Every walk into the block is a dead end, yet the brute force walks all 17 million of them. In the "cut off" grid, `E` cannot be reached at all, and the brute force still walks 14 million walks to find that out. A human would see both answers at a glance. Our pruning should too.

### Optimal

The lesson's rule for pruning is: **before going deeper, ask whether this branch can still lead to something useful. If not, stop.** Here, "useful" means two things.

1. **Can the walk still reach `E`?** If `E` is cut off from the current tile, no walk in this branch will ever finish. Stop.
2. **Can the walk still beat `best`?** Count the free tiles still reachable from the current tile. Even if the walk could use every one of them, its final length would be at most `length + cnt`. If that is not more than `best`, this branch cannot give a longer walk. Stop.

One flood fill answers both questions. From the current tile `p`, we spread through the free tiles (those that are open and not on the walk so far), counting them, and noting whether we touch `E`. We do **not** spread past `E`: a walk ends at `E`, so the tiles behind it are no use, exactly like the second example above.

```python
def reach(p):
    stamp += 1
    seen[p] = stamp
    stack = [p]
    cnt = 0
    found = False
    while stack:
        x = stack.pop()
        for d in steps:
            y = x + d
            if free[y] and seen[y] != stamp:
                seen[y] = stamp
                cnt += 1
                if y == end:
                    found = True
                else:
                    stack.append(y)
    return cnt, found
```

Here the grid is stored **flat**: the tile in row `r` and column `c` is the number `p = (r + 1) * W + (c + 1)`, with `W = cols + 2`. We put a border of walls all round the grid, so the four neighbours of `p` are simply `p + W`, `p - 1`, `p + 1` and `p - W`, and they are never outside the array. `free[p]` is true for an open tile that is not on the walk yet. The `seen` array with a `stamp` number lets each flood fill start fresh without clearing the array: a tile counts as seen only if it holds the current stamp.

And the search:

```python
def walk(p, length):
    global best
    if p == end:
        best = max(best, length)
        return
    cnt, found = reach(p)
    if not found:
        return
    if length + cnt <= best:
        return
    for d in steps:
        q = p + d
        if free[q]:
            free[q] = False
            walk(q, length + 1)
            free[q] = True
```

The first call is `walk(start, 1)`, with `free[start]` set to false. At the end we print `best`, which is still `-1` if `E` was never reached.

Here are the four parts of the function:

- **Promise.** `walk(p, length)` raises `best` to the longest walk that continues the current one to `E`, if that is longer than `best`.
- **Base case.** `p` is `E`: the walk is complete, compare `length` with `best`.
- **Bound.** If `E` is out of reach, or `length + cnt` cannot beat `best`, return without trying any move.
- **Trust.** For each free neighbour, mark it, trust the call to handle every walk that continues through it, unmark it.

Why is the bound safe, that is, why can it never cut off the true answer? Suppose some walk that continues the current one reaches `E` with `L` tiles. Its new tiles are free tiles reachable from `p` without passing through `E` (only the last one is `E` itself), so there are at most `cnt` of them, and `L ≤ length + cnt`. If `length + cnt ≤ best`, then `L ≤ best`, so this walk would not change `best` anyway. And if `E` is not reachable from `p`, there is no such walk at all. So every walk we skip is one that could not improve the answer. Pruning changes the work, never the result.

Let's run it by hand on the first sample:

```text
     c0 c1 c2 c3
r0   .  #  .  .
r1   E  .  .  .
r2   .  S  .  .
```

`S` is `(2, 1)` and `E` is `(1, 0)`. Eleven tiles are open. The moves are tried in the order down, left, right, up. Here is the whole tree; each line is one call, with its flood-fill count:

```text
S (2,1) len 1: reach 9, E found, 1 + 9 = 10 > -1
├── L (2,0) len 2: reach 1, 2 + 1 = 3 > -1
│   └── U (1,0) = E, len 3: best = 3
├── R (2,2) len 2: reach 7, 2 + 7 = 9 > 3
│   ├── R (2,3) len 3: reach 6, 9 > 3
│   │   └── U (1,3) len 4: reach 5, 9 > 3
│   │       ├── L (1,2) len 5: reach 4, 9 > 3
│   │       │   ├── L (1,1) len 6: reach 1, 7 > 3
│   │       │   │   └── L (1,0) = E, len 7: best = 7
│   │       │   └── U (0,2) len 6: E cut off, stop
│   │       └── U (0,3) len 5: reach 4, 9 > 7
│   │           └── L (0,2) len 6: reach 3, 9 > 7
│   │               └── D (1,2) len 7: reach 2, 9 > 7
│   │                   └── L (1,1) len 8: reach 1, 9 > 7
│   │                       └── L (1,0) = E, len 9: best = 9
│   └── U (1,2) len 3: reach 6, 3 + 6 = 9, not > 9: cut
└── U (1,1) len 2: reach 7, 2 + 7 = 9, not > 9: cut
```

Now the frames, step by step:

1. `walk(S, 1)`. The fill from `(2, 1)` reaches 9 tiles, `E` among them. It does not count `(0, 0)`, because that tile can only be reached through `E`. `1 + 9 = 10` beats `-1`, so we go on. Down leaves the grid.
2. Left: `walk((2, 0), 2)`. Its fill reaches only `E`: 1 tile. `2 + 1 = 3` beats `-1`. Down and left leave the grid, right is `S`, up is `E`: `walk(E, 3)` sets `best = 3`.
3. Back at `S`, right: `walk((2, 2), 2)`. The fill reaches 7 tiles. `(2, 0)` is not one of them: with `S` used, it can only be reached through `E`. `2 + 7 = 9 > 3`.
4. Right again to `(2, 3)`, then up to `(1, 3)`, then left to `(1, 2)` and left to `(1, 1)`. Each fill says the walk could still reach 9 tiles, then 7, all more than 3. From `(1, 1)`, left is `E`: `best = 7`.
5. Back at `(1, 2)`, up to `(0, 2)`. The fill from there finds only `(0, 3)`, and `(0, 3)` leads nowhere: `E` is cut off. Stop at once. Without this check, the search would walk on to `(0, 3)` and only then find a dead end.
6. Back at `(1, 3)`, up to `(0, 3)`, then left to `(0, 2)`, down to `(1, 2)`, left to `(1, 1)`, left to `E`: `best = 9`.
7. Back at `(2, 2)`, up to `(1, 2)` with length 3. The fill reaches 6 tiles, and `3 + 6 = 9` is **not more than** 9. Cut: no walk through here can beat 9.
8. Back at `S`, up to `(1, 1)` with length 2. The fill reaches 7 tiles, and `2 + 7 = 9` is not more than 9. Cut.
9. Print 9.

That is 17 calls. The brute force makes 45 on this grid. On such a small grid the saving is small. On a big one it is everything.

Notice the order in which the two checks did their work. In step 5 the walk could still have reached more tiles than `best`, but `E` was gone: the first check stopped it. In steps 7 and 8 `E` was still reachable, but there were not enough tiles left: the second check stopped them. Each check catches branches the other one misses.

Here are the call counts with the pruning, next to the ones without:

```text
grid                              answer   no pruning   with pruning
first sample                      9        45           17
second sample                     11       119          54
open 6 x 6, corner to corner      35       18470411     271403
open 6 x 6, S inside              35       13149585     300828
open 6 x 6, all 36 tiles          36       18454290     91
open 5 x 7, corner to corner      35       10252963     62
dead-end room next to S           2        17641634     4
E cut off from a 35-tile block    -1       14113349     1
8 x 8 blob of 36 tiles            35       1960492      10693
```

Look at the different ways the pruning wins:

- **All 36 tiles, and the open 5 × 7.** Once a walk through every usable tile is found, `best` equals the count at the very first call. From then on every branch is cut at once: 91 and 62 calls.
- **The room.** The first walk found is `S` then `E`, length 2. Every step into the block cuts `E` off, so the first check stops each of them at once: 4 calls instead of 17 million.
- **The cut-off grid.** The very first flood fill finds no `E`: 1 call.
- **The open 6 × 6 from a corner.** This is the hard case. The answer is 35, not 36, because of the chessboard colours: both corners have the same colour, so a walk between them has an odd number of tiles. The bound does not know about colours, so it keeps hoping for 36 until a tile is given up. It still cuts the calls from 18 million to under 300 thousand.

Each call now costs a flood fill of up to 36 tiles. So the pruned search does about 300 thousand times 36, around 10 million small steps, in the worst case. That runs in about one second in Python and in a few milliseconds in C++.

Is the flood fill worth its price? A fill costs up to 36 steps, while a plain call costs about 4. So the pruning pays off only when it removes more than about 9 calls for every call it keeps. On the open grids it removes about 60 for every one it keeps, and on the room millions. On a narrow corridor, where there is only one walk anyway, the fills are pure extra cost, but such a grid needs only a few dozen calls, so it does not matter. This is the usual trade in pruning: more work at each node, in exchange for far fewer nodes.

We also tried the two checks one at a time:

```text
grid                              only "E reachable"   only "length + cnt"   both
open 6 x 6, corner to corner      6701315              272543                271403
dead-end room next to S           4                    17641634              4
8 x 8 blob of 36 tiles            881268               10693                 10693
```

The count bound does the heavy work on open grids. The `E` check is what saves the room: there `best` is only 2, the block has 35 tiles, and the count bound never fires. Together they handle both kinds.

> **Note:** A bound must never be **too small**, or it cuts off the real answer. "The number of free tiles reachable from here" is always at least the number of tiles a walk can still add, so it is safe. It can be **too large**, as on the open `6 × 6` where colours forbid using every tile, and then it simply prunes less. Safe first, tight second.

How deep does the stack get? One frame per tile on the walk: at most 36 frames. That is tiny for every language.

Now some wrong turns worth seeing.

**Wrong turn 1: counting moves, not tiles.** The first call is written as `walk(start, 0)`, so `length` counts the moves made. On the first sample it prints 8, one less than the answer. The bound still works, because both sides of `length + cnt <= best` are shifted by one, so it fails quietly on every test where `E` can be reached. **Lesson: say what `length` means in one sentence, and check it on the smallest case: `S` next to `E` is 2.**

**Wrong turn 2: marking without unmarking.**

```cpp
freeCell[q] = 0;
walk(q, length + 1);
// missing: freeCell[q] = 1;
```

On the first sample, the very first walk goes left and then up into `E`. Both tiles stay marked, `E` among them. Every later fill finds `E` cut off, and the program prints 3. **Lesson: a mark that is not undone is a wall that was never there. Mark and unmark always come as a pair.**

**Wrong turn 3: diagonal steps.** Someone uses eight directions out of habit. On the grid `S# / #E` it walks straight from `S` to `E` through the corner and prints 2, but the answer is `-1`: Kabir cannot squeeze between two stalls. On the first sample it prints 10. **Lesson: read the list of moves in the statement.**

**Wrong turn 4: no bound.** The brute force from above. It is correct, and it passes every small test. On the open blocks of 35 or 36 tiles it runs for many seconds in Python. **Lesson: when the tree has millions of leaves, ask at every node whether this branch can still matter.**

**Wrong turn 5: counting tiles behind `E` in the bound.** If the flood fill goes on past `E`, it counts tiles the walk can never use. The bound is still safe, because it is only larger, but it prunes less. On the first sample the fill from `S` would count `(0, 0)` too. **Lesson: the tighter the bound, the more it prunes; leave out what you know cannot be used.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the first call `walk(S, 1)`, with `S` marked? Yes.
- Does the base case at `E` update `best` and **return**, without going on? Yes.
- Does the flood fill skip tiles on the walk, and stop at `E` without spreading past it? Yes.
- Is the cut `length + cnt <= best`, with `<=`, not `<`? Yes: equal cannot improve `best`.
- Is every mark undone after the call? Yes.
- Are the moves only down, left, right and up? Yes.
- Is the answer `-1` when `E` is never reached? Yes: `best` starts at `-1`.

A few language notes. In C++, `freeCell`, `seen` and the flood-fill stack are vectors of the flat size; `reach` returns `found` and writes the count into a reference. In Java, the stack is one `int` array made once, and the count comes back in a static field, because a method returns only one value. In C, everything is a fixed array of `10 × 10` cells, enough for an `8 × 8` grid with its border. In JavaScript, typed arrays keep the fills fast. In every language the recursion is at most 36 calls deep, so no special stack setup is needed.

[[code-tabs]]

Notice how short the search is. The real work was in finding a bound that is safe, cheap, and strong enough.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each time a walk reaches `E`, and each branch that the two checks stop.

[[visual:longest-walk-dry-run]]

### What is the time complexity?

The time complexity is `O(calls · T)`, where `T ≤ 36` is the number of open tiles: each call does one flood fill over at most `T` tiles and tries 4 moves. The number of calls has no simple formula. Without pruning it is the number of simple walks from `S`, up to about `1.8 · 10^7` on our grids. With pruning it is at most about `3 · 10^5` on every test we have.

### What is the space complexity?

`O(rows · cols)`: the flat grid, the `seen` stamps and the flood-fill stack. The recursion holds at most 36 frames.

### Interesting observations

- The bound can be **exact**: when the best walk uses every reachable tile, the search ends almost as soon as it finds it, as on the grid with all 36 tiles.
- The hardest grids are the open ones where the colours forbid a walk through every tile. A colour count would make the bound tighter there, at the cost of a slightly harder argument.
- The order of moves does not change the answer, but it changes when a long walk is found, and so how early the bound starts to cut.
- The longest simple path is a famous hard problem: no fast method is known for big graphs. Backtracking with bounds is the honest tool for small ones, and that is why the grid here has at most 36 open tiles.
- A dead-end room is the best friend of the `E` check: it removes a whole region with one flood fill.
- On the second sample, 4 of the 15 open tiles are never used: one dead-end corner, and three tiles that would block the way down to `E`.

### Common mistakes

- Counting moves instead of tiles.
- Forgetting to unmark a tile after the call.
- Allowing diagonal steps.
- Going on past `E` in the search, or counting tiles behind `E` in the bound.
- Using `<` instead of `<=` in the cut, which still works but prunes less.
- Printing 0 instead of `-1` when `E` cannot be reached.

### Edge cases our tests check

`S` next to `E`, across and down; a stall between them; a `2 × 2` where colours leave one tile out; tiles behind `E`; open `3 × 3` grids from corner to corner and with `E` two steps away; `E` next to `S` with a walk through all 12 tiles; stalls that cut `S` off; `E` touching `S` only at a corner; a long row and a long column of 8 tiles; a winding corridor of 36 tiles in an `8 × 8` grid; open `6 × 6` and `5 × 7` blocks; the dead-end room; the cut-off block; and random blobs of 36 tiles.

### Interview follow-ups

- "Print the **walk** itself." Keep the current walk in a list, and copy it whenever `best` improves.
- "Find the **shortest** walk instead." That is a breadth-first search, no backtracking needed, and it works on huge grids.
- "Some tiles have a **value**; maximise the total value." The same search, with the bound `valueSoFar + reachableValue`: the value so far plus the total value of the reachable tiles.
- "Make the bound tighter on open grids." Count the reachable tiles of each chessboard colour; a walk alternates colours, so it can use at most one more tile of one colour than of the other.
- "The grid is `20 × 20`." Backtracking will not finish on an open grid that big. You would need a very different method, or accept a good walk that is not proven to be the longest.

**Reflection links a new idea to an old one: the search is the maze template with mark and unmark, and the new idea is a bound computed by a flood fill: if `E` is gone, or if every reachable tile cannot beat the best walk, the branch is dropped, which turns 18 million calls into a few hundred thousand, and a dead-end room into a single check.**
