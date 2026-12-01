## Problem

**A knight starts on a dry square of a small board with puddles (`#`). Count the tours: sequences of knight jumps that land on every dry square exactly once. Write it as a recursive function `countTours(r, c, left)`.**

```text
Input        Output
1            1
3 4 0 2
....
#.#.
#...
```

The board has 9 dry squares. From `(0, 2)` there is exactly one way to visit them all: `(0, 2) → (2, 3) → (1, 1) → (0, 3) → (2, 2) → (0, 1) → (1, 3) → (2, 1) → (0, 0)`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask early: "must the tour come back to the start?" Here the answer is **no**. A tour may end anywhere. A tour that must return is a "closed" tour, and it is a different count.

Let's break the statement into its **key parts**:

- The board has at most `6 × 6` squares. Some are puddles.
- The knight **jumps** in an L: two squares one way, one square to the side. A jump may pass over puddles; only the landing square matters.
- A tour lands on **every dry square**, each **exactly once**.
- The start square counts as visited from the beginning.
- We **count** tours, and there are up to 3 boards in one input.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long countTours(int r, int c, int left) {
    // base case: left == 0, every dry square is on the path: one tour
    // prune: some unvisited square can never be left again: no tour here
    // for each of the 8 jumps to an unvisited dry square:
    //     mark it, count the tours from there with left - 1, unmark it
}
```

We don't know every line yet. But we know its promise: "**the knight is on `(r, c)`, the path so far is marked, and `left` dry squares are unvisited; return how many ways finish the tour.**" The first call is `countTours(sr, sc, free - 1)` with only the start marked.

### Questions about the input

- Can the board be a single square? **Yes.** Then the answer is 1: the tour with no jump.
- Is the start square always dry? **Yes.**
- Can a dry square be unreachable, with no jump into it at all? **Yes.** Then the answer is 0.
- Can the board be a single row? **Yes.** A jump always moves 2 squares in one direction and 1 in the other, so no jump fits in one row. Such a board has a tour only if the start is its only dry square.
- How many boards per input? **Up to 3.**

### Questions about the output

- Can the answer be 0 on a fully dry board? **Yes**: `4 × 4` has no tour at all, and on `5 × 5` the squares next to a corner have none.
- How big can it get? Our tests reach **607**; it fits in any integer, but we use 64-bit counters out of habit.
- Do two tours that visit the same squares in a different order count twice? **Yes.** Different order means a different tour.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1 × 1 board, start (0, 0)          ->  1
```

**Why this example?** It is the base case itself. No square is left, so the empty sequence of jumps is a tour. The count starts at 1, not 0.

```text
3 × 3 board, centre wet, start (0, 0)
the 8 outer squares form a ring:
(0,0) → (1,2) → (2,0) → (0,1) → (2,2) → (1,0) → (0,2) → (2,1) → back to (0,0)
                                                     ->  2
```

**Why this example?** It shows the shape of the search clearly. From a corner the knight can go around the ring one way or the other way. Each direction is one tour, so the answer is 2. It also shows that choosing a jump early fixes the rest: after the first jump, every later jump is forced.

```text
5 × 5 dry board
start (0, 0)   ->  304
start (0, 1)   ->  0
```

**Why this example?** It is the second sample. Colour the squares like a chessboard. Every knight jump changes the colour. A tour of 25 squares starting on colour A uses colours A, B, A, B, ... and needs 13 squares of colour A. The corner's colour has 13 squares; the colour of `(0, 1)` has only 12. So from `(0, 1)` no tour is possible at all, and the search must find that out.

Some observations:

- A tour is a **path** that never repeats a square. So we need **visited marks**, set on the way down and cleared on the way back.
- The choices at each step are at most 8 jumps.
- The depth is the number of dry squares, at most 36.
- Unlike the queens problem, there is no simple "one per row" rule to cut the tree. We need a different kind of check.

### Brute force

The plain search is the lesson's grid template with knight jumps instead of four neighbours:

```python
def walk(r, c, left):
    if left == 0:
        return 1
    total = 0
    for dr, dc in MOVES:
        nr, nc = r + dr, c + dc
        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == '.':
            grid[nr][nc] = 'v'          # choose
            total += walk(nr, nc, left - 1)
            grid[nr][nc] = '.'          # unchoose
    return total
```

It is correct. It counts each tour once, because each tour is one path in the tree, and it never counts a non-tour, because it adds 1 only when `left` reaches 0.

But look at what it does on the first sample. The first jump to `(2, 1)` is hopeless at once: the corner `(0, 0)` can jump only to `(2, 1)`. Once `(2, 1)` is on the path, the knight can still reach `(0, 0)` with one jump from `(2, 1)`, but it would be stuck there, with 7 squares left. The plain search does not know this. It keeps jumping from `(2, 1)` until every branch fails. On this tiny board that costs 17 calls instead of 10. On bigger boards it is much worse:

```text
board                           tours     plain calls     calls with the check
first sample (9 squares)        1         17              10
5 × 5, start (0, 0)             304       1735079         116927
5 × 5, start (0, 1)             0         1829421         93349
5 × 6 with 2 puddles            20        14195439        253960
```

Why does the plain search explode? Think of a corner square. It has only 2 jumps. If the knight passes through both of its neighbours early, without stepping on the corner in between, the corner is cut off forever. But the plain search does not look at the corner again until the very end. It goes on building the rest of the path, square after square, maybe 20 jumps deep, trying every order of the remaining squares, and every one of those paths fails for the same reason: the corner was lost long ago. The work below that moment is pure waste, and there are many such moments in a 30-square board, because every corner and many edge squares have only 2 or 3 jumps.

The last line is one board from our anti tests. Three such boards in one input mean over 30 million calls. In Python, that is far beyond the time limit.

### Optimal

We need a check that proves a branch is hopeless long before it ends. The lesson's rule: **return from a branch as soon as you can prove it holds no answer.**

Here is the proof we use. Call a square **dead** when it is dry, unvisited, and has **no unvisited dry square one jump away**. Think about such a square `x`:

- To be on the tour, the knight must land on `x` at some point.
- By definition, every square one jump from `x` is already visited. The knight can only jump from the square it stands on, so it can only land on `x` straight from where it stands now.
- After landing on `x`, every jump out of `x` goes to a visited square. So the knight is stuck on `x`.
- Being stuck is fine only if `x` is the **last** square, that is, `left == 1`.

So: **if `left > 1` and some square is dead, no tour can finish from here.** Return 0 at once. This check never throws away a real tour. It only cuts branches that were going to fail anyway.

Let's see it on the first sample. After the first jump to `(2, 1)`, the corner `(0, 0)` has one possible jump, to `(2, 1)`, which is now visited. So `(0, 0)` is dead, `left = 7 > 1`, and the call returns 0 without trying a single jump. The plain search instead made 7 more calls below `(2, 1)` before giving up.

The simplest way to write the check is a scan: look at every unvisited dry square and ask whether any of its jumps lands on an unvisited dry square.

```python
def some_square_is_dead():
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == '.' and not visited[r][c]:
                if all(visited[nr][nc] for nr, nc in jumps[r][c]):
                    return True
    return False
```

Then the prune line is `if left > 1 and some_square_is_dead(): return 0`. This version is easy to trust, and it is a good first step: write it, test it against the brute force on small boards, and only then make it faster. Its weakness is the cost of each call. The calls drop a lot, but each call now scans the board.

How do we test "some square is dead" quickly? Scanning every square and its 8 jumps at every call costs about `36 · 8` steps per call. That would work, but it is slow in Python. Instead we keep two numbers up to date:

- `deg[r][c]`: how many **unvisited dry** squares are one jump from `(r, c)`.
- `dead`: how many unvisited dry squares have `deg` equal to 0.

When the knight lands on a square, only that square's neighbours change: each of them loses one unvisited neighbour. So `visit` walks over at most 8 squares:

```python
def visit(r, c):
    global dead
    visited[r][c] = True
    if deg[r][c] == 0:
        dead -= 1                  # it was a dead square; now it is on the path
    for nr, nc in jumps[r][c]:
        deg[nr][nc] -= 1
        if deg[nr][nc] == 0 and not visited[nr][nc]:
            dead += 1              # this neighbour just became dead
```

And `unvisit` does exactly the same steps backwards, in reverse order:

```python
def unvisit(r, c):
    global dead
    for nr, nc in jumps[r][c]:
        if deg[nr][nc] == 0 and not visited[nr][nc]:
            dead -= 1
        deg[nr][nc] += 1
    if deg[r][c] == 0:
        dead += 1
    visited[r][c] = False
```

Why in reverse order? Because `unvisit` must put **every** number back exactly as it was before `visit`. `visit` first sets the mark, then fixes `dead` for `(r, c)`, then lowers the neighbours. `unvisit` raises the neighbours first, while `(r, c)` still counts as visited, then fixes `dead` for `(r, c)`, then clears the mark. In mirror order, each step sees exactly the state its partner in `visit` saw, so it can undo it exactly. Writing the two functions side by side, as mirror images, is the safest habit.

Notice the `dead -= 1` in `visit`. When the knight lands on a square that was dead (the last square of a tour often is), that square is no longer "unvisited", so it must leave the count.

Now the whole search, with the four parts of the plan:

- **Promise.** `count_tours(r, c, left)` returns the number of ways to finish the tour from `(r, c)` with `left` unvisited squares.
- **Base case.** `left == 0`: every dry square is on the path. Return 1.
- **Prune.** `left > 1 and dead > 0`: some square can never be left again. Return 0.
- **Trust.** For each jump to an unvisited dry square: visit it, trust `count_tours(nr, nc, left - 1)` to count the tours from there, add the result, unvisit it.

```python
def count_tours(r, c, left):
    if left == 0:
        return 1
    if left > 1 and dead > 0:
        return 0
    total = 0
    for nr, nc in jumps[r][c]:
        if not visited[nr][nc]:
            visit(nr, nc)
            sub = count_tours(nr, nc, left - 1)
            total += sub
            unvisit(nr, nc)
    return total
```

Before the first call we set `deg[r][c] = len(jumps[r][c])` for every dry square, count the squares that start with `deg` 0 into `dead`, and then call `visit(sr, sc)` for the start square. A dry square that no jump can reach at all is dead from the start, so if the board has more than one other square left, the very first call returns 0.

Why is `left == 1` allowed with a dead square? With one square left, that square **is** the last one, and if it is one jump from the knight, landing there finishes the tour. In the first sample, the final square `(0, 0)` becomes dead exactly when the knight reaches `(2, 1)` with `left = 1`; the check lets it through, and the jump to `(0, 0)` gives the tour.

Let's run it by hand on the first sample. The dry squares and their jumps:

```text
(0,0): (2,1)            (0,1): (1,3) (2,2)       (0,2): (2,1) (2,3)
(0,3): (1,1) (2,2)      (1,1): (0,3) (2,3)       (1,3): (0,1) (2,1)
(2,1): (0,0) (0,2) (1,3)                         (2,2): (0,1) (0,3)
(2,3): (0,2) (1,1)
```

Here is the whole tree. Each line is one call; `left` is the number of unvisited squares:

```text
count(0,2) left 8
├── jump (2,1): count(2,1) left 7     (0,0) is dead: prune, return 0
└── jump (2,3): count(2,3) left 7
    └── (1,1) left 6
        └── (0,3) left 5
            └── (2,2) left 4
                └── (0,1) left 3
                    └── (1,3) left 2
                        └── (2,1) left 1     (0,0) is dead, but left == 1: go on
                            └── (0,0) left 0     base case: 1
```

It helps to watch the numbers at the moment of the prune. Before the first jump, the start `(0, 2)` is visited, so its two neighbours have lost one free neighbour each:

```text
square     jumps                 deg before    deg after visit(2,1)
(0,0)      (2,1)                 1             0   -> dead
(1,3)      (0,1) (2,1)           2             1
(0,2)      (2,1) (2,3)           start, visited
(2,1)      (0,0) (0,2) (1,3)     2             2   (it is now on the path)
```

`visit(2, 1)` walks over the three jumps of `(2, 1)`. For `(0, 0)` the count drops from 1 to 0, and `(0, 0)` is unvisited, so `dead` becomes 1. For `(1, 3)` the count drops from 2 to 1: still alive. `(0, 2)` is already visited, so its count changes but it does not matter for `dead`. Then `count(2, 1, 7)` sees `dead = 1` and `left = 7` and stops. When the call returns, `unvisit(2, 1)` raises the three counts again, `(0, 0)` leaves the dead count, and `dead` is back to 0, exactly as before the jump.

The frames, step by step:

1. `count(0, 2, 8)`: no dead square yet. Try `(2, 1)`.
2. `visit(2, 1)` lowers `deg[0][0]` from 1 to 0, so `dead = 1`. `count(2, 1, 7)`: `left > 1` and `dead > 0`: return 0. Back in frame 1, `unvisit(2, 1)` sets `deg[0][0]` back to 1 and `dead` back to 0.
3. Try `(2, 3)`. From here every square has exactly one unvisited jump, so the path is forced: `(1, 1)`, `(0, 3)`, `(2, 2)`, `(0, 1)`, `(1, 3)`.
4. `count(1, 3, 2)` jumps to `(2, 1)`. Now `(0, 0)` is dead again, but `left = 1`, so the check does not fire.
5. `count(2, 1, 1)` jumps to `(0, 0)`. `visit(0, 0)` removes it from `dead`. `count(0, 0, 0)` is the base case: return 1.
6. Every frame on the way back adds that 1 to its `total`, and the first call returns 1.

The search made **10 calls**. Every one of them was on the only tour, except the single call that pruned.

> **Note:** The check is cheap because it is **incremental**: each jump changes at most 8 numbers, and each unjump changes them back. A check that rescans the whole board at every call gives the same answers and the same tree, just more slowly. Speed comes from two things: fewer calls (pruning) and less work per call (incremental updates).

How deep does the stack get? One frame per square on the path: at most 36 squares, so at most 37 frames. That is tiny for every language.

Now some wrong turns worth seeing.

**Wrong turn 1: no undo.** The code marks a square before the call and forgets to unmark it after:

```python
visited[nr][nc] = True
total += count_tours(nr, nc, left - 1)
# missing: visited[nr][nc] = False
```

The first branch works. But when it returns, its squares stay marked, and the next branch sees a board with holes in it. On the ring of 8 it finds the tour one way round, and then the other way round is blocked by marks left behind: it prints 1, not 2. On the first sample, the failed branch through `(2, 1)` leaves its marks, and the real tour is never found: it prints 0. **Lesson: every mark needs its unmark. Write the pair together, before you write anything between them.**

**Wrong turn 2: only 7 moves.** The list of jumps is typed by hand and one is missing, here `(2, 1)`. Many boards still give answers, just smaller ones. On the second sample the corner gives only 2 instead of 304. **Lesson: when you type a list of moves, check it against a picture: 8 jumps, with every sign and both orders of 1 and 2.**

**Wrong turn 3: counting paths that get stuck.** Someone thinks "a tour ends when the knight cannot move" and adds 1 at every dead end:

```java
if (!moved) return 1;
```

But the knight can get stuck with dry squares still unvisited. On the first sample, the branch through `(2, 1)` gets stuck in several places, and each one is counted. **Lesson: say the base case in the words of the problem: "every dry square is visited", which is `left == 0`, not "no move is possible".**

**Wrong turn 4: no dead-square check.** This is the brute force. It is correct, but on our 5 × 6 anti boards it makes 9 to 15 million calls per board, and there are 3 boards. In Python it runs for many seconds. **Lesson: when a search must visit everything, ask "which square is already hopeless?" A square that can be entered but never left is the simplest answer.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are puddles marked as visited from the start, so no jump lands on them? Yes.
- Is `jumps[r][c]` built only from jumps that land inside the board on a dry square? Yes.
- Does `deg[r][c]` start as `len(jumps[r][c])`, and `dead` as the count of dry squares with no jumps? Yes.
- Is the start square visited with `visit`, so its neighbours' `deg` drops? Yes.
- Is the first call `count_tours(sr, sc, free - 1)`? Yes: the start is already on the path.
- Is the check `left > 1 and dead > 0`, with the `left > 1`? Yes.
- Is `unvisit` the exact mirror of `visit`? Yes.
- Are all the arrays reset for every board? Yes: each board starts fresh.

A few language notes. In C++ the neighbour lists are `vector<pair<int, int>>` and the loop is `for (auto [nr, nc] : jumps[r][c])`. In Java they are small `int[]` pairs. In C they are three fixed arrays: the row, the column and the count of jumps for each square. In Python `dead` is a global, so `visit` and `unvisit` declare `global dead`. JavaScript keeps the same globals at the top level.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the branch that is pruned at once, then each frame on the way back adding the one tour it found.

[[visual:knight-tour-dry-run]]

### What is the time complexity?

The time complexity is `O(8 · calls)`: each call loops over at most 8 jumps, and each `visit` or `unvisit` touches at most 8 squares. The number of calls depends on the board; there is no neat formula. Our tests guarantee at most `3 · 10^5` calls per board with the check, so at most about `10^6` calls per input. Without the check, the same boards need up to `1.4 · 10^7` calls each.

### What is the space complexity?

`O(rows · cols)`: the `visited`, `deg` and `jumps` arrays have one entry per square (with up to 8 jumps each), and the stack has at most 37 frames.

### Interesting observations

- The colour argument proves some answers are 0 without any search. On a board with 13 squares of one colour and 12 of the other, only the bigger colour can start a tour. The search finds the same 0, but slowly: 93349 calls on `5 × 5` from `(0, 1)`.
- The dead-square check is exact: it never removes a real tour. It is a **feasibility** check in the lesson's sense, not a guess.
- A stronger check exists: a square with only **one** unvisited neighbour must be the **last** square of the tour, or be entered from the knight's square right now. Two such squares far from the knight cannot both be last, so the branch is dead. It cuts more, at the cost of a slightly harder proof.
- Our pruning makes the biggest difference on boards with many squares near the edges, where squares have only 2 or 3 jumps and become dead quickly.
- The puddles help the search: fewer squares means a shallower tree.
- The order in which we try the 8 jumps does not change the count or the number of calls, because counting visits every branch that passes the check. Order matters only when we stop at the first tour, as Warnsdorff's rule below does.

### Common mistakes

- Forgetting to unmark after the call.
- A move list with 7 entries, or with a sign typed wrong.
- Counting stuck paths, not complete ones.
- Writing the check as `dead > 0` without `left > 1`. With one square left, that square has no unvisited neighbour, so it is always dead, and the check throws away the last jump of every tour: every answer becomes 0, except on a board with one dry square.
- Forgetting the `dead -= 1` when the knight lands on a dead square.
- Forgetting to reset the arrays between boards.

### Edge cases our tests check

A `1 × 1` board; two squares with no jump; a single forced jump; the ring of 8 from a corner and from an edge; the centre of `3 × 3`, which has no jump at all; `4 × 4`, which has no tour; `3 × 4`, `4 × 3` and `4 × 5` from a corner; `5 × 5` with the centre wet; a `6 × 6` board where only the start is dry; a `1 × 6` row; three boards in one input; the colour case on `5 × 5`; and the `5 × 6` anti boards with 2 puddles, turned and mirrored.

### Interview follow-ups

- "Find just **one** tour on an 8 × 8 board." Counting all is hopeless there, but finding one is easy with **Warnsdorff's rule**: always jump to the square that has the fewest onward jumps. It is an ordering heuristic, like "fewest choices first" in the lesson, and on big boards it usually finds a tour with almost no backtracking. It does not help us count, because counting must visit every branch anyway.
- "Count only **closed** tours, which end one jump from the start." Keep the same search, and at the base case add 1 only if the last square is one jump from the start.
- "Print the tours." Keep the path in a list, push on visit, pop on unvisit, and print it at the base case.
- "Count the tours from **every** start square." Run the same search once per dry square and add the answers. On a board with a colour imbalance, skip the starts on the smaller colour at once: the colour argument already says their answer is 0, and on `5 × 5` that saves 12 of the 25 searches.

**Reflection links a new idea to an old one: the visited marks and their undo are the same as in the word search, and the new part is one question asked at every call, "is some square already hopeless?", answered in O(1) by keeping counts that change by one at each jump.**
