## Problem

**A robot stands on a free tile of an `n × m` courtyard. It follows `U`, `D`, `L`, `R` commands; a command that would take it off the courtyard or onto a flower pot is ignored. It paints every tile it stands on, the start tile included. Print the number of different painted tiles and the final row and column.**

```
Input:
3 4
3 1
....
.#..
....
RURRUDRULUL

Output:
8
1 2
```

The robot makes 9 moves and stands on 10 tiles in all, but 2 of them 2 times, so 8 different tiles are painted. It ends at row 1, column 2.

## Understand The Problem

This is a grid simulation. We do not search for a smart idea; we follow the robot exactly as the statement says. The work is in reading every rule and turning it into a line of code, so first we write the checklist and choose the state.

In our own words: Anu's toy robot walks on a courtyard of tiles, some with flower pots. It drips colour on each tile it stands on. Commands come from a remote. If a command would walk it into a pot or off the courtyard, nothing happens. We report how many tiles got colour and where the robot is at the end.

**Checklist from the statement.**

1. **Start.** The robot begins at row `r`, column `c`. That tile is painted before any command.
2. **Next tile.** For a command, the next tile is 1 step away: `U` is row - 1, `D` is row + 1, `L` is column - 1, `R` is column + 1. Row 1 is the top.
3. **Blocked.** If the next tile is outside the courtyard, or it holds a pot (`#`), the robot stays where it is. The command is simply lost.
4. **Move and paint.** Otherwise the robot moves there and that tile is painted.
5. **Count.** The answer counts **different** tiles. A tile painted 2 times or 50 times counts once.
6. **Output.** The count, then the final row and column.

Notice how many places a small slip can hide: the start tile (rule 1), the order of the 2 checks in rule 3, and the word "different" in rule 5. Each wrong solution below skips 1 of these.

**State.** What do we keep while the robot walks?

- `r`, `c`: where the robot is now.
- `painted`: 1 true/false flag for every tile. This is the painted **set**.
- `count`: how many flags are true. We could count the flags at the end, but it is just as easy to add 1 at the moment a flag turns true.

Now the limits:

- `n` and `m` are at most 500, so there are at most 250000 tiles. An array of 250000 flags is tiny.
- The command string has up to 500000 letters. So we want about constant work per command.
- Every count is at most 250000 and every coordinate at most 500. Plain `int` is enough here; this problem's traps are in the rules, not in the types.

> **Note:** "How many different" is a question about a set, not about a counter. Whenever a statement says "different", "distinct" or "at least once", ask yourself: what is my set, and how do I check "already in the set" in `O(1)`?

The shape of the solution:

```
read grid -> paint start -> for each command: next tile -> if canEnter: move, paint if new -> print
```

## Coming Up With The Solution

First, sample 1 by hand. In a grid problem, draw the grid on paper and move a coin.

**Example 1:** the 3 × 4 courtyard with a pot at row 2, column 2, start (3, 1), commands `RURRUDRULUL`.

**Why this example?** It has every rule in 1 short walk: a pot blocks 1 command, the edge blocks another, and the robot walks over 2 tiles 2 times. It also never comes back to its start tile.

```
start           (3, 1)  painted 1
R -> (3, 2)     new     painted 2
U -> (2, 2)     pot: stay at (3, 2)
R -> (3, 3)     new     painted 3
R -> (3, 4)     new     painted 4
U -> (2, 4)     new     painted 5
D -> (3, 4)     already painted
R -> (3, 5)     outside: stay at (3, 4)
U -> (2, 4)     already painted
L -> (2, 3)     new     painted 6
U -> (1, 3)     new     painted 7
L -> (1, 2)     new     painted 8
```

The count is 8 and the robot is at (1, 2). The output matches.

**Example 2:** a 1 × 1 courtyard, commands `UDLR`.

**Why this example?** It is the smallest courtyard. Every command would leave it, so all 4 are ignored. The only painted tile is the start, which was painted by rule 1, not by any move. The answer is 1 and `1 1`. A program that paints only on a move prints 0 here.

**Example 3:** a 2 × 2 courtyard with no pots, start (1, 1), commands `RDLURDLU`.

**Why this example?** The robot goes around the square 2 times and comes back to the start. It moves 8 times and every move succeeds, but only 4 different tiles exist. A program that adds 1 per move prints 9. This example shows the difference between "visits" and "tiles" as clearly as possible.

**Corner cases**, written before coding:

- Every command blocked: the answer is 1 and the start tile.
- A robot boxed in by 4 pots: same.
- Pacing back and forth on 1 short line: many moves, few tiles.
- Pushes off each of the 4 edges, including the bottom and right edges, where the next index is `n` or `m`.
- A courtyard of 1 row or 1 column.
- The robot never returns to the start: the start must still be counted.

### Brute force

The most direct way to answer "how many different tiles" is to write down every tile, then count the different ones at the end. So the brute force follows the commands with simple `if` checks and appends the robot's position to a list after every command, the start position first. At the end, it turns the list into a set and prints the size of the set and the last position.

```
path = [(r, c)]
for each command:
    (nr, nc) = next tile
    ok = (nr, nc) is inside
    if ok and grid[nr][nc] is a pot: ok = false
    if ok: (r, c) = (nr, nc)
    path.append((r, c))
print size of set(path), then r, c
```

This is plainly correct: the set of positions the robot ever had is exactly the set of painted tiles. Notice that it checks "inside" first and reads the grid only when `ok` is still true. The list has `k + 1` entries, and building the set costs about `O(k)` with hashing. For this problem that is actually fast enough; the brute force is still worth writing because it is so simple that we trust it as the checker.

### Optimal

The brute force stores the whole path, up to 500001 positions, only to throw away the repeats at the end. We can throw them away at once instead. Keep a flag for each tile. When the robot arrives on a tile, look at its flag: if it is false, set it and add 1 to `count`; if it is true, do nothing. The flag array is the painted set, and "is this tile in the set?" is 1 array read.

We split the rules into small helpers with clear names, the way this chapter teaches:

```
inside(nr, nc)   = 0 <= nr < n and 0 <= nc < m
canEnter(nr, nc) = inside(nr, nc) and grid[nr][nc] == '.'
```

Then the main loop is the checklist:

```
painted[r][c] = true; count = 1          (rule 1)
for each command ch:
    (nr, nc) = (r, c) + step(ch)          (rule 2)
    if canEnter(nr, nc):                  (rule 3)
        (r, c) = (nr, nc)                 (rule 4)
        if not painted[r][c]:             (rule 5)
            painted[r][c] = true; count += 1
print count, then r + 1, c + 1            (rule 6)
```

Why is it correct? `count` always equals the number of true flags, because it goes up exactly when a flag turns from false to true. And a flag is true exactly when the robot has stood on that tile: the start is set by rule 1, and every successful move sets the new tile. So `count` is the number of different tiles the robot has stood on, which is the answer.

Each command costs a few comparisons. With `k` commands and `n · m` flags to create, the total is `O(n · m + k)`.

**Wrong turn 1: count moves.** The first program many people write keeps only a counter: start at 1, add 1 on every successful move. It feels like "painting a tile = 1 more painted tile". **But this gives the wrong answer!** On sample 1 the robot moves 9 times, so this program prints 10. The real answer is 8, because the moves `D` and `U` in the middle land on tiles that were already painted. On sample 3 it prints 9 for a courtyard of 4 tiles. Re-read rule 5: "different" tiles. The counter skipped it.

**Wrong turn 2: check the pot before the edge.** Rule 3 has 2 conditions, and it is natural to write them in the order the story mentions them: "if `grid[nr][nc]` is a pot, or `(nr, nc)` is outside". But the first condition reads the grid at a place that may not exist. In Python, a step off the bottom edge asks for `grid[n]` and the program crashes with `IndexError`. A step off the top asks for `grid[-1]`, and Python quietly hands you the **last** row, because -1 means "last" in Python. In C++ the same order reads memory outside the `vector`: the behaviour is undefined, and the program may crash or read garbage. In Java it throws `ArrayIndexOutOfBoundsException`. The fix is always the same: check `inside` first, and use `&&` (or `and`), which stops as soon as the left side is false. So `grid[nr][nc]` is never read for an outside tile.

**Wrong turn 3: forget the start tile.** If you paint only "when the robot moves onto a tile", the start tile is painted only if the robot comes back to it. On sample 1 the robot never returns, so this program prints 7. On sample 2 it prints 0, which is impossible by the statement. Rule 1 is easy to skip because it happens before the loop.

**Wrong turn 4: a list as the set.** Some people keep the painted tiles in a plain list and ask `if (r, c) not in tiles`. That gives the right answer, but each `in` walks the list. When the robot sweeps a 500 × 500 courtyard row by row, almost every step is a new tile, the list grows to 250000, and the total work is about 250000 · 250000 / 2 ≈ 3·10^10 steps. It runs out of time. A flag array (or a hash set) answers in `O(1)`.

> **Note:** For grids, a flat array of `n · m` flags with index `r · m + c` is often the simplest painted set. In C++ `vector<char>` of size `n * m`, in Java `boolean[n][m]`, in Python a `bytearray(n * m)`.

**C++ details.** Read the rows into a `vector<string>`. Write the helpers as lambdas that capture `n`, `m` and `grid`: `auto inside = [&](int nr, int nc) {...}`. Keep the flags in a `vector<char>`, not `vector<bool>`, which packs bits and is slower to touch. Read the command string with `cin >> cmds` into 1 `string`.

**Java details.** Read each row with `br.readLine()` and turn it into `char[]`. Make `inside` and `canEnter` `static` methods over `static` fields `n`, `m`, `grid`. Read the command string with 1 `readLine()`: 500000 characters is fine for `BufferedReader`. Never read it 1 character at a time with `Scanner`.

**Python details.** A dictionary maps each letter to its row and column step. The command loop runs 500000 times, which is well inside the limit when each step is a few simple operations.

## Writing The Solution

Before typing, check the code against the checklist:

- Rule 1: is the start tile painted and `count` set to 1 before the loop?
- Rule 3: does the edge check come first, joined with `&&`?
- Rule 4: does a blocked command leave `r` and `c` unchanged? (Compute `nr`, `nc` in new variables; only copy them back on success.)
- Rule 5: does `count` grow only when a flag turns true?
- Rule 6: are row and column printed 1-based? We store them 0-based inside, so we print `r + 1` and `c + 1`.

The 0-based versus 1-based question is a classic slip. Pick 1 convention for the inside of your program (we use 0-based, to match array indexes), convert once when reading and once when printing, and never mix them in between.

[[code-tabs]]

The C++ code keeps `r`, `c`, a `vector<char>` of flags and a `count`, with the 2 lambdas `inside` and `canEnter`. The Java code has the same 2 helpers as `static` methods and a `boolean[][]` of flags. The Python code has `can_enter` as a nested function and a `bytearray` of flags. The line that sets `row` and `col` inside the loop is there only for the dry run below, to show the 1-based position after each command.

## Testing / Reflection

Let's watch the code on sample 1.

[[visual:rangoli-dry-run]]

The robot starts at row 3, column 1, with `count = 1`. `R` moves it to column 2: `count` is 2. `U` hits the pot, so the position stays and `count` stays 2. 2 more `R` commands bring `count` to 4 at column 4. `U` paints (2, 4): 5. `D` and `U` step on old tiles, and the `R` between them hits the edge: `count` stays 5 through all 3. Then `L`, `U`, `L` paint 3 new tiles: 8. The robot ends at row 1, column 2.

Run all 3 samples first. Then the corner cases by hand:

- The robot boxed in by 4 pots, commands `UDLRUDLR`: every command is blocked. Answer 1, and the start tile.
- A 1 × 3 row, start at column 1, `RRLLRRLL`: 8 moves but only 3 tiles. Answer 3, and `1 1`.
- A 4 × 1 column with a pot in row 3, start at row 1, `DDDDUUUU`: the robot reaches row 2, is stuck there for 3 commands, then goes back up. Answer 2, and `1 1`.

Then a stress test against the brute force:

```
for i in $(seq 1 500); do
  echo "$i 4 4 20 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

A 4 × 4 courtyard with about 1 tile in 4 holding a pot, and 20 random commands, hits the edges, the pots and old tiles all the time. Our code agreed with the brute force on all 500 seeds.

> **Note:** Our large tests include a sweep of the whole 500 × 500 courtyard row by row (almost 250000 new tiles), a robot pacing on a few tiles for 500000 commands, and a robot pushing into the bottom-right corner over and over. Each 1 targets a different wrong turn: the slow list, the move counter and the missing edge check.

**Time complexity:** `O(n · m + k)`: we create `n · m` flags once and do `O(1)` work per command.

**Space complexity:** `O(n · m)` for the grid and the flags. (The brute force needs `O(k)` for the path instead.)

Interesting observations:

- **Visits are not tiles.** A counter answers "how many moves"; a set answers "how many different". Read which one the statement asks for.
- **Check the edge before you touch the grid.** `inside(nr, nc) && grid[nr][nc] == '.'` is safe only in that order.
- **Python's -1 hides bugs.** A negative index does not crash in Python; it silently reads from the other end. In a grid this turns an edge into a wrap-around.
- **The start counts.** Things that happen before the loop are the easiest to forget.

How we tested it:

- The brute force checked every small test.
- The 1 × 1 courtyard and a robot that never returns catch the missing start tile.
- Pacing and the 2 × 2 loop catch the move counter.
- Pushes into the bottom and right edges catch the wrong check order.
- The full sweep catches the list used as a set.

Common mistakes:

- Counting moves instead of different tiles.
- Reading `grid[nr][nc]` before checking that it is inside.
- Not painting the start tile.
- Moving `r`, `c` first and then checking, so a blocked command still moves the robot.
- Printing 0-based coordinates.

Related problems in this chapter: `gravity-drop-grid` (another grid that changes step by step) and `robot-loop-far-steps` (a robot whose command string repeats so many times that we must find a cycle).

Interview follow-ups:

- **What if the robot also paints the pot tiles it bumps into?** Then a blocked command into a pot paints that tile too: add a second flag check in the blocked branch, but only when the tile is inside.
- **What if we want the tile painted the most times?** Replace the flags with counters, add 1 every time the robot stands on a tile, and take the maximum at the end.
- **What if the courtyard is 10^9 × 10^9 with no pots?** The flag array no longer fits. Store the painted tiles in a hash set of `r · m + c` values instead: memory grows with the number of commands, not with the courtyard.
- **What if the command string repeats `10^18` times?** Then we cannot simulate every step; we look for the moment the robot's state repeats. That is the idea behind `robot-loop-far-steps`.

**Revision card:** position plus 1 flag per tile. Paint the start, then for each command: next tile, `canEnter` (inside first, then no pot), move, and add 1 only when a flag turns true. Print 1-based.

**When a statement says "different", keep a set, not a counter, and when you step on a grid, check that you are inside before you look at the tile.**
