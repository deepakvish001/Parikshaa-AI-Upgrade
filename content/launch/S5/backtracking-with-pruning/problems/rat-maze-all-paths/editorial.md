## Problem

**In an `n × n` maze of open cells (`1`) and walls (`0`), list every path from the top-left cell to the bottom-right cell that moves down, left, right or up and never uses a cell twice. Print the paths as strings of `D`, `L`, `R`, `U` in dictionary order, then their count. Write it as a recursive function `findPaths(r, c, path, out)`.**

```text
Input    Output
3        DRDR
110      RDDR
110      2
011
```

Golu can go down, right, down, right, or right, down, down, right. `DRDR` comes first because `D < R`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask "in what order must the paths be printed?" before anything else. Here the order is dictionary order of the strings, with `D < L < R < U`. That order happens to be the alphabetical order of the four letters, and we will use that.

Let's break the statement into its **key parts**:

- The maze is `n × n`, with `n` from 2 to 7.
- Golu starts at `(0, 0)` and the food is at `(n - 1, n - 1)`.
- One move goes to a neighbouring **open** cell: `D`, `L`, `R` or `U`.
- In one path, every cell is used **at most once**.
- A path **stops** at the food.
- We print **every** path, in **dictionary order**, and then the **count**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
void findPaths(int r, int c, string& path, vector<string>& out) {
    // base case: (r, c) is the food: save path
    // for each move in the order D, L, R, U:
    //     if the next cell is inside, open and not visited:
    //         mark it, add the letter, recurse, remove the letter, unmark it
}
```

We don't know every line yet. But we know its promise: "**Golu is on `(r, c)`, the cells of `path` are marked; add to `out` every way to go on to the food, in dictionary order.**" The first call is `findPaths(0, 0, "", out)` with only the start marked, and only if the start is open.

### Questions about the input

- Can the start be a wall? **Yes.** Then there is no path and we print only `0`.
- Can the food be a wall? **Yes.** Same answer.
- Can there be no path even when both corners are open? **Yes**, when a line of walls cuts the maze in two. Then too we print only `0`.
- Is the maze always square? **Yes**, `n × n`.
- How big is it? **At most `7 × 7`**, and the tests promise at most 20000 paths.

### Questions about the output

- When there is no path, what do we print? **Only** the line `0`.
- Can two paths be the same string? **No.** A string of moves fixes the path completely.
- Can one path be the start of another? **No.** A path stops at the food, and the food cannot be passed through and left again inside one path.
- How long is a path? At most **48** moves: 49 cells, each used once.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
2
11      ->  DR
11          RD
            2
```

**Why this example?** It is the smallest open maze. There are exactly two ways to reach the corner. It also shows the order: `DR` before `RD`, because `D < R`.

```text
3
111     ->  RDDR
011         RDRD
111         RRDD
            RRDLDR
            4
```

**Why this example?** It is the second sample. The path `RRDLDR` moves **left**. Paths do not have to go only right and down. It also shows dictionary order in a tricky spot: `RRDD` and `RRDLDR` share `RRD`, and then `D < L`, so the shorter one comes first here. Dictionary order is not "shorter first".

```text
3
011     ->  0
111
111
```

**Why this example?** The start itself is a wall. The rest of the maze is wide open, and a careless program will still walk through it. The right answer is just `0`.

Some observations:

- Each path is a **sequence of choices**: at each cell, pick one of at most 4 moves. That is a recursion tree.
- A cell may not repeat **within one path**, but different paths may share cells. So the visited mark must be **undone** when we come back.
- The output itself can be big: up to 20000 lines. Whatever we do, we must at least print them.

### Brute force

The most direct idea: find all paths in any order, then sort them. A simple version builds new copies at every step:

```python
def walk(r, c, seen, path):
    if (r, c) == (n - 1, n - 1):
        found.append(path)
        return
    for dr, dc, letter in ((0, 1, 'R'), (1, 0, 'D'), (0, -1, 'L'), (-1, 0, 'U')):
        nr, nc = r + dr, c + dc
        if 0 <= nr < n and 0 <= nc < n and grid[nr][nc] == '1' and (nr, nc) not in seen:
            walk(nr, nc, seen | {(nr, nc)}, path + letter)

found.sort()
```

It is correct. The copies `seen | {(nr, nc)}` and `path + letter` mean nothing has to be undone: each call has its own set and its own string. And the final `sort()` puts the paths in dictionary order whatever order they were found in.

The cost is in the copies. Each call copies a set of up to 49 cells and a string of up to 48 letters. That is fine here, but it hides the template we want to learn, and it needs a sort at the end. Let's build the clean version.

### Optimal

We use the lesson's grid template: **choose, explore, unchoose**, with one shared `visited` grid and one shared `path` list.

1. **Choose:** mark the next cell visited and push its letter onto `path`.
2. **Explore:** call `findPaths` from the new cell.
3. **Unchoose:** pop the letter and unmark the cell.

Step 3 is what makes sharing safe. When the call returns, `visited` and `path` are exactly as they were before step 1, so the next move in the loop starts from a clean state.

Now the order. We try the moves in the order `D`, `L`, `R`, `U`, the alphabetical order of their letters. Then the paths come out **already sorted**. Why?

Take two different paths `A` and `B`, with `A < B` in dictionary order. Neither is the beginning of the other (a path stops at the food). So they agree on some first letters and then differ at one position `k`: `A` has a smaller letter there than `B`. Both paths pass through the same call: the one that is reached after their common first `k` letters. In that call, the loop tries the moves in alphabetical order, so the branch with `A`'s letter is explored **completely** before the branch with `B`'s letter starts. Every path in the first branch, `A` among them, is added before every path in the second branch, `B` among them. So `A` is printed before `B`. This holds for every pair, so the whole list is sorted.

The "neither is the beginning of the other" part matters. If a path could go on after the food, the short path `RD` would be added at the food, and a longer `RDxx...` would come later from the same call. That is still dictionary order, as it happens, because a prefix is smaller. But in our problem it simply cannot happen: reaching the food ends the path, by the statement.

Here are the four parts of the function:

- **Promise.** `findPaths(r, c, path, out)` adds every path from `(r, c)` to the food, continuing `path`, in dictionary order.
- **Base case.** `(r, c)` is the food: add `path` to `out` and return.
- **Trust.** For each allowed move, in the order `D`, `L`, `R`, `U`: choose it, trust the call to add every path that continues with this letter, unchoose it.
- **Skip.** A move is not allowed if it leaves the maze, hits a wall, or lands on a visited cell.

```python
MOVES = [(1, 0, 'D'), (0, -1, 'L'), (0, 1, 'R'), (-1, 0, 'U')]

def find_paths(r, c, path, out):
    if r == n - 1 and c == n - 1:
        out.append("".join(path))
        return
    for dr, dc, letter in MOVES:
        nr, nc = r + dr, c + dc
        if 0 <= nr < n and 0 <= nc < n and grid[nr][nc] == '1' and not visited[nr][nc]:
            visited[nr][nc] = True
            path.append(letter)
            find_paths(nr, nc, path, out)
            path.pop()
            visited[nr][nc] = False
```

And the call: `if grid[0][0] == '1': visited[0][0] = True; find_paths(0, 0, [], out)`. Then we print `out` and its length.

Let's run it by hand on the first sample:

```text
     c0 c1 c2
r0   1  1  0
r1   1  1  0
r2   0  1  1
```

Here is the whole tree. Each line is a call; a dead end is a call that finds no move and no path:

```text
(0,0)
├── D (1,0)
│   └── R (1,1)
│       ├── D (2,1)
│       │   └── R (2,2)   food: add DRDR
│       └── U (0,1)       dead end: D, L visited, R wall
└── R (0,1)
    └── D (1,1)
        ├── D (2,1)
        │   └── R (2,2)   food: add RDDR
        └── L (1,0)       dead end: D wall, R and U visited
```

Now the frames, step by step:

1. `find_paths(0, 0)`. Try `D`: `(1, 0)` is open. Mark it, path `D`.
2. `find_paths(1, 0)`. `D` hits the wall `(2, 0)`, `L` leaves the maze. `R`: `(1, 1)` is open. Path `DR`.
3. `find_paths(1, 1)`. `D`: `(2, 1)` is open. Path `DRD`.
4. `find_paths(2, 1)`. `D` leaves the maze, `L` is a wall. `R`: `(2, 2)`, path `DRDR`. That call is the food: add `DRDR`. Back in frame 4, pop `R`; `U` is `(1, 1)`, visited. Return.
5. Back in frame 3, pop `D`, unmark `(2, 1)`. `L` is `(1, 0)`, visited. `R` is a wall. `U`: `(0, 1)`, path `DRU`. Its call finds every move blocked: a dead end. Pop, unmark.
6. Back in frame 1, pop `D`, unmark `(1, 0)`. Try `R`: `(0, 1)`, path `R`. The same steps give `RDDR`, then the dead end `RDL`.
7. Print `DRDR`, `RDDR`, `2`.

The search made 11 calls and 10 moves. Two of the moves led to dead ends. Notice how the unmark of `(1, 0)` in step 6 is what lets the second half use `(1, 0)` again, in the dead end `RDL`. Without the unmarks, the second half of the tree would see a maze full of old marks.

The second sample shows the order rule at work. The start `(0, 0)` has a wall below it, so only `R` is possible, and everything happens inside that one branch:

```text
(0,0)
└── R (0,1)
    ├── D (1,1)
    │   ├── D (2,1)
    │   │   ├── L (2,0)     dead end
    │   │   └── R (2,2)     food: add RDDR
    │   └── R (1,2)
    │       ├── D (2,2)     food: add RDRD
    │       └── U (0,2)     dead end
    └── R (0,2)
        └── D (1,2)
            ├── D (2,2)     food: add RRDD
            └── L (1,1)
                └── D (2,1)
                    ├── L (2,0)   dead end
                    └── R (2,2)   food: add RRDLDR
```

That is 15 moves and 16 calls for 4 paths, with 3 dead ends. Read the paths from top to bottom: `RDDR`, `RDRD`, `RRDD`, `RRDLDR`. That is the printed order, and it is dictionary order. Look at the call at `(1, 2)` after `RRD`: its loop tries `D` first, which reaches the food at once, and `L` second, which takes a longer way round. Because `D < L`, the short path comes first. In a call where `L` reached the food by a short way and `D` by a long way, the long `D` path would come first, and that would also be right: dictionary order looks at letters, not lengths.

Why is it safe to share one `visited` grid and one `path` list between all calls? Because of one invariant: **when a call returns, `visited` and `path` are exactly as they were when it started.** It holds for the base case, which changes nothing. It holds for every other call if it holds for the calls it makes: each move marks one cell and pushes one letter, the inner call leaves everything as it found it, and then we pop that letter and unmark that cell. So, by the leap of faith, it holds for every call. This invariant is what lets the loop try the next move from a clean state.

> **Note:** The order `D`, `L`, `R`, `U` is not "the natural way to walk" (down and right first, towards the food). It is the **alphabetical** order of the letters. Choosing the move order to match the output order is a small idea that saves a whole sort, and it is exactly the kind of ordering the lesson talks about.

How much work is this? Every call is either on the way to some path, or in a dead end. On the fully open `5 × 5` maze, there are 8512 paths and the search makes 90111 calls. Our biggest tests have close to 20000 paths and the search makes well under `10^6` calls. The paths themselves are up to 48 letters each, so printing them is part of the cost too.

Here are the numbers for some of our test mazes:

```text
maze                          paths     calls
first sample                  2         11
second sample                 4         16
open 5 × 5                    8512      90111
random 6 × 6, 88% open        17870     237759
random 6 × 6, 88% open        19026     460862
dead-end room next to start   1         6723
```

The calls grow with the number of paths, plus the dead ends. Even the heaviest test is under half a million calls.

How deep does the stack get? One frame per cell on the path: at most 49 cells, so at most 49 frames, plus `main`. That is tiny for every language.

Do we need to keep all the paths in a list? Not really. Because they come out in the right order, we could print each one the moment it is found and keep only a counter for the last line. The C reference does exactly that: it prints at the base case and counts. The other references collect the paths first and print them in one go, which is often faster, because one big write is cheaper than 20000 small ones. Both are fine. What matters is that the count is printed **after** the paths, so a program that prints as it goes must not try to print the count first.

How big is the output? Each path of `L` moves takes `L + 1` bytes with its newline. On our biggest test, about 19000 paths of around 20 moves give a few hundred kilobytes. The statement caps the total below 900 KB, so even the slowest way of printing is safe, but building one string and writing it once is a good habit.

### Could we prune more?

The lesson's rule is to stop a branch as soon as it cannot lead to an answer. Is there a cheap test here? Yes: "**can the food still be reached** from this cell through open, unvisited cells?" If not, the whole branch is a dead end. A flood fill answers it in `O(n^2)`.

It matters most in a maze like this one, from our boundary tests:

```text
1111111
1011101
1011111
1011011
1011111
1000000
1111111
```

The only path runs down the left column and along the bottom row. But next to the start there is a **dead-end room**: the right part of the top five rows, joined to the rest only through `(0, 1)`. Once Golu steps right into it, the start is behind him and the room has no other exit. The plain search does not know that. It explores every walk inside the room: 6723 calls for one path. With the flood-fill check, the call at `(0, 1)` sees that the food is out of reach and returns at once: 14 calls in all.

With a fully open room of 25 cells, the plain search makes about 150 thousand calls. That is the most a room of this kind can waste in a `7 × 7` maze, and it is still fast. So for these limits the plain search is enough, and we keep the code simple. On a bigger maze, the reachability check would be the first thing to add.

Now some wrong turns worth seeing.

**Wrong turn 1: another move order, and no sort.** Someone tries the moves as `R`, `D`, `L`, `U` ("right and down first, the food is down and to the right") and prints the paths as they are found. Every path is found, and the count is right. But on the first sample it prints `RDDR` before `DRDR`. **Lesson: the order of the output follows the order of the loop. Either loop in the order you must print, or sort at the end.**

**Wrong turn 2: marking without unmarking.**

```cpp
visited[nr][nc] = true;
path.push_back(LETTER[k]);
findPaths(nr, nc, path, out);
path.pop_back();
// missing: visited[nr][nc] = false;
```

The first path is found. But its cells stay marked, so the second half of the tree sees a blocked maze. On the first sample, `(1, 1)` and `(2, 1)` stay marked after `DRDR`, and `RDDR` is never found: it prints `DRDR` and `1`. **Lesson: the letter is popped and the cell is unmarked, always as a pair. If you pop one, unmark the other.**

**Wrong turn 3: starting on a wall.** The code marks `(0, 0)` and calls `findPaths(0, 0, ...)` without checking that `(0, 0)` is open. The search only checks the cells it moves **into**, so the start is never tested. On the maze `011 / 111 / 111` it prints a long list, but Golu cannot even stand at the start. **Lesson: check the starting state with the same rules as every other state. The first call is not special.**

**Wrong turn 4: forgetting that paths may go up or left.** A version with only `D` and `R` is a much easier problem, the one with a simple count. Here the second sample needs the path `RRDLDR`, and our tests have mazes whose only path goes up or left. **Lesson: read the list of moves in the statement, not the one you remember from a similar problem.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are the moves in the order `D`, `L`, `R`, `U`, with the right row and column changes? Yes: `D` is `(1, 0)`, `L` is `(0, -1)`, `R` is `(0, 1)`, `U` is `(-1, 0)`.
- Do we check "inside", "open" and "not visited" before moving? Yes.
- Is every mark undone, and every push popped? Yes, as pairs.
- Do we check that the start is open before the first call? Yes.
- Does the base case **return** after saving, so the path stops at the food? Yes.
- Do we print the count after the paths, even when it is 0? Yes.

A few language notes. In C++, `path` is one `string` passed by reference, with `push_back` and `pop_back`; the output is built into one big string and printed once. In Java, `path` is a `StringBuilder`, and we pop with `setLength(path.length() - 1)`; the paths go straight into the output `StringBuilder`, with a counter for the last line. In C, `path` is a `char` array with its length passed down; at the food we write a `'\0'` at that length and print it, and a big `stdout` buffer keeps the printing fast. Python and JavaScript use a list and join it at the food.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each move that marks a cell, and each time the food is reached and a path is added.

[[visual:rat-maze-dry-run]]

### What is the time complexity?

The time complexity is `O(calls + output)`. Each call does `O(1)` work for each of its 4 moves, and each path costs its length to save and print. There is no simple formula for the number of calls, because it depends on the walls. The tests promise at most 20000 paths and output below 900 KB, and for them the search makes under `10^6` calls.

### What is the space complexity?

`O(n^2)` for the grid and the visited marks, and the stack holds at most 49 frames. The output list holds all paths, up to 900 KB.

### Interesting observations

- The fully open mazes give 2, 12, 184 and 8512 paths for `n = 2` to 5. For `n = 6` it is 1262816, and for `n = 7` it is 575780564. That is why the tests use mazes with walls: the output of an open `7 × 7` maze would not fit anywhere.
- The move order trick works because no path is a prefix of another. In problems where a solution can be a prefix of another, a DFS in sorted order still gives sorted output, as long as it saves a solution **before** going deeper.
- Dead ends cost calls but print nothing. In most mazes they are a small part of the work: in the second sample, 3 of the 16 calls.
- A path can visit cells far from the straight route, like `RRDLDR`. Any "only move towards the food" shortcut is wrong here.
- The answer for a maze and for its mirror image along the main diagonal is the same count, with `D` and `R` swapped, and `L` and `U` swapped, in every path.

### Common mistakes

- Trying the moves in a different order and not sorting.
- Forgetting to unmark a cell after the call.
- Not checking that the start is open.
- Not returning at the food. Here the walk that goes on from the corner can never come back to it, so it only wastes time, but in a maze where the food is not in a corner it would print paths that pass through the food.
- Printing nothing at all when there is no path, instead of `0`.
- Using only `D` and `R` moves.

### Edge cases our tests check

The `2 × 2` open maze; a start that is a wall, alone and with a wide open maze behind it; a food that is a wall; a full wall row; the fully open `3 × 3`, `4 × 4` and `5 × 5` mazes; a winding corridor with one path of 24 moves; mazes whose only path must go up, or left; rings with two paths; the dead-end room next to the start; and random mazes with up to about 19000 paths and outputs of several hundred kilobytes.

### Interview follow-ups

- "Only print the **number** of paths." The same search, without the strings. For mazes with only `D` and `R` moves, a table of counts per cell is enough; with all four moves no such shortcut is known in general.
- "Print the **shortest** path." Use breadth-first search instead; backtracking would explore every path to find the shortest one.
- "Some cells cost time; print the cheapest path." Keep the best cost found so far and stop a branch when its cost already reaches it. That is the bound idea from the lesson.
- "Stop a branch early when the food is cut off." Add the flood-fill reachability check from above.
- "Print the paths from the **shortest** to the longest, and in dictionary order among equal lengths." Collect them and sort by the pair (length, string). Here no loop order can do it for us, because a short path can sit deep inside a branch that is explored late.

**Reflection links a new idea to an old one: the visited marks and their undo are the word-search template, and the one new idea is that the order of the loop decides the order of the output, so choosing the loop order `D`, `L`, `R`, `U` replaces a sort.**
