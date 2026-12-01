## Problem

**Given an `n` × `m` board of tiles and `q` commands, each a quarter turn clockwise (`R`) or anticlockwise (`L`), print the board after all the commands.**

```
Input:
2 3 1
ABC
DEF
R

Output:
DA
EB
FC
```

1 turn clockwise. The 2 × 3 board becomes 3 × 2, and the left column, read from the bottom up, is the new top row.

## Understand The Problem

"Rotate a matrix" is a favourite interview question, and most candidates have seen the square version with the 4-way swap. That is exactly the danger. The interviewer scores the 4 parts of the rubric (problem solving, coding, communication and testing), and on a problem you think you know, the problem solving marks go to the person who checks how this version differs.

**Questions to ask first.**

1. **Input format: what is given, and in what form?** The first line has `n`, `m` and `q`. Then `n` rows, each a string of `m` tiles with no spaces. Then 1 line with all `q` commands as 1 string of `L` and `R`. So we read rows as strings, not as numbers.
2. **Is the board always square?** No. `n` and `m` are separate, and the statement says an `n` × `m` board becomes `m` × `n` after a turn. This question uncovers the first trap: the textbook in-place rotation works only for `n = m`.
3. **Which way is `R`?** Clockwise, as seen from the front. The statement even gives an example: `ABC` over `DEF` with `R` gives `DA`, `EB`, `FC`. This question uncovers the second trap: a swapped direction passes every test whose net turn is 0 or 2.
4. **Ranges: how many commands, how big a board?** `q` is up to 200000, and the board is up to 500 × 500 = 250000 tiles. Turning the board once per command is 200000 · 250000 = 5·10^10 tile moves. This question uncovers the third trap: you must not do the commands one by one.
5. **Edge cases: 1 row, 1 column, 1 tile?** All allowed. A single row turns into a single column. Code that reads `g[0]` is fine because `n ≥ 1`, but code that assumes 2 rows is not.
6. **Output format: what do we print?** The final board, 1 line per row, no spaces. Its shape depends on the net turn: `m` rows after 1 or 3 quarters, `n` rows after 0 or 2.
7. **Expected complexity?** Reading the input is already O(q + n · m). The interviewer wants nothing slower than that.

> **Note:** Questions 2 and 3 take 10 seconds to ask, and they are the 2 most common reasons a "known" rotation problem fails in an interview. Asking them shows the interviewer you do not code from memory.

How the start of the interview can sound: "The board can be wide or tall, so a turn swaps the number of rows and columns, and I will build a new board instead of swapping in place. `R` is clockwise. There can be 200000 commands, but 4 quarter turns bring the board back, so I only need the net turn modulo 4, and then at most 3 real turns."

The shape of the solution, before we know it:

```
read the board and the commands -> net turn modulo 4 -> turn at most 3 times -> print
```

## Coming Up With The Solution

We think aloud, from the slowest correct idea to the fast one. First the turn itself, on paper.

**Example 1:** `ABC` over `DEF`, command `R`.

**Why this example?** It is not square, so it shows how the shape changes. Hold the board and turn it clockwise. The left column, A above D, falls to become the top row; read from left to right it is `D A`, because D was at the bottom. The middle column gives `E B`, and the right column gives `F C`. So the new board is `DA`, `EB`, `FC`: 3 rows of 2.

Now write it as a formula, because the formula is what we code. The old board has `n` rows. The new board has `m` rows, and row `i` of the new board is column `i` of the old board, read from the bottom up:

```
new[i][j] = old[n - 1 - j][i]      for 0 <= i < m, 0 <= j < n
```

Check it on Example 1 with `n = 2`: `new[0][0] = old[1][0] = D`, `new[0][1] = old[0][0] = A`. Row 0 is `DA`. It works.

Where does the formula come from? Follow 1 tile. A tile at row `r`, column `c` sits `c` steps from the left edge and `n - 1 - r` steps from the bottom edge. After a clockwise turn, the left edge becomes the top edge and the bottom edge becomes the left edge. So the tile lands at row `c` and column `n - 1 - r`. Put `i = c` and `j = n - 1 - r`, so `r = n - 1 - j`, and you get the formula. Deriving it like this, out loud, takes 1 minute and is far safer than recalling it: a recalled formula is exactly where the direction gets swapped.

**Example 2:** `12`, `34`, `56` (3 × 2), command `L`.

**Why this example?** It is the other direction, on a tall board. Turn it anticlockwise: the right column 2, 4, 6 rises to the top row, read from top to bottom: `246`. The left column gives `135`. The 3 × 2 board becomes 2 × 3. The anticlockwise formula is the mirror of the clockwise one: `new[i][j] = old[j][m - 1 - i]`. We will not need it in the code, because 1 anticlockwise turn equals 3 clockwise turns, but it is a good check: on this board, `new[0][0] = old[0][1] = 2`, the first tile of `246`. A program that swapped the 2 directions would print `531` and `642` here: the same tiles, in a mirrored order.

**Example 3:** `AB` over `CD`, commands `LLLLLRL`.

**Why this example?** It is about counting. There are 6 `L` and 1 `R`, so the net turn is 1 - 6 = -5 quarters, meaning 5 quarters anticlockwise. 4 quarters bring the board back, so 5 anticlockwise quarters are 1 anticlockwise quarter, which is the same as 3 clockwise quarters. The answer is `BD` over `AC`. This example is also where a negative remainder bites, as we will see.

Edge cases from the questions, written down before any code:

- 1 tile: every turn gives the same board.
- 1 row: 1 turn makes it 1 column.
- Net turn 0 (for example `RL`, or `LLLL`): the board is unchanged.
- Net turn 2: the board is upside down, and the shape is unchanged.
- More `L` than `R`: a negative net turn.

### Brute force

Say it out loud: "The simplest correct thing is to do what the visitor does: turn the board once for every command."

```
for each command c:
    if c == R: board = turn clockwise(board)
    else:      board = turn anticlockwise(board)
print board
```

It is clearly correct, as long as each single turn is correct and works for any shape. That makes it our checker for small tests. Its cost is 1 full turn per command: `q · n · m` tile moves, 5·10^10 for the largest test. Even in C++ that is a minute.

Say the cost and then the observation the interviewer is waiting for: "Most of this work cancels out. 4 turns in the same direction do nothing, and an `L` undoes an `R`."

### Optimal

2 facts turn 200000 commands into at most 3 turns:

1. **Turns add up.** An `R` is +1 quarter, an `L` is -1 quarter, and the order does not matter, because each is a rotation about the same centre. So only `R count - L count` matters. You can see it on paper: `R` then `L` puts every tile back where it was, and so does `L` then `R`. So any `L` cancels any `R`, wherever they stand in the string, and what is left is a run of turns in 1 direction.
2. **4 quarters are a full circle.** So only the net turn modulo 4 matters: 0, 1, 2 or 3 quarters clockwise.

Then we do that many clockwise turns, each with the formula above. 3 clockwise turns are the same as 1 anticlockwise turn, so 1 turn function is enough.

```
turn = 0
for each command c:
    if c == R: turn = (turn + 1) mod 4
    else:      turn = (turn + 3) mod 4      (-1 and +3 are the same modulo 4)
repeat turn times:
    board = turn clockwise(board)           (n x m becomes m x n)
print board
```

Why is it correct? Each command changes the total rotation by +1 or -1 quarter, and the board after all commands depends only on the total, modulo 4. Our `turn` is exactly that total modulo 4, kept between 0 and 3. Turning clockwise `turn` times gives that same rotation, so it gives the same board as the brute force.

On Example 3: the commands change `turn` to 3, 2, 1, 0, 3, 0, 3. The final value is 3: 3 clockwise turns. `AB/CD` becomes `CA/DB`, then `DC/BA`, then `BD/AC`. That matches.

**Wrong turn 1: the square rotation from memory.** Many people learned rotation as "transpose, then reverse each row", done in place on an `n` × `n` array. Written for a board of `n` rows and `n` columns, it builds an `n` × `n` result. **But this gives the wrong answer!** On Example 1 (2 rows, 3 columns) it prints `DA` and `EB` and loses the third column; on a tall board it reads past the end of a row. Question 2 exists to stop this.

**Wrong turn 2: swap the directions.** If you picture the board from behind, or mix up which index is reversed, `L` and `R` trade places. On Example 1 the program prints `CF`, `BE`, `AD`. The danger is that it is right whenever the net turn is 0 or 2, so half of all random tests pass. Check the direction on the example in the statement before writing any loop.

**Wrong turn 3: a negative remainder.** In C++ and Java, `(r - l) % 4` keeps the sign of `r - l`. On Example 3 that is `-5 % 4 = -1`, and a loop `for (t = 0; t < net; t++)` never runs: the board is printed unturned. Python's `%` always gives 0 to 3, which is why this bug hides from people who prototype in Python. Fix it by adding 3 for every `L`, as our code does, or by writing `((r - l) % 4 + 4) % 4`.

**Wrong turn 4: turn once per command.** That is the brute force. It passes every small test and runs out of time on 200000 commands with a big board.

> **Note:** Every wrong turn here is about a fact you could ask about in 1 sentence: the shape, the direction, the count. The rotation formula itself is the easy part.

**C++.** Store the board as `vector<string>`. A turn builds `vector<string> res(m, string(n, ' '))` and fills `res[i][j] = g[n - 1 - j][i]`. Read the rows and the command string with `cin >>`. Build the output in 1 string. `n` and `m` swap after a turn, so take them from the current board each time, not from the input.

**Java.** Use `char[][]`, and a turn returns a new `char[m][n]`. Read with `BufferedReader`: `readLine()` gives each row; the commands are 1 line of up to 200000 characters, which `readLine()` handles fine. Keep `turn` non-negative by adding 3 for `L`, because Java's `%` is negative for a negative left side. Print through 1 `StringBuilder`.

**Python and JavaScript.** In Python, 1 clockwise turn is `["".join(col) for col in zip(*g[::-1])]`: reverse the rows, then read the columns. `%` is never negative in Python, but in JavaScript it is, exactly like Java.

## Writing The Solution

Say the plan in 2 sentences, then type: "I count the net turn modulo 4, adding 3 for each L so it stays positive. Then I turn clockwise that many times with `new[i][j] = old[n - 1 - j][i]`, building a new `m` × `n` board each time." Sanity checks before running:

- Does the turn function use the current board's sizes, not the input's?
- Does it build `m` rows of `n` tiles?
- Is `turn` always between 0 and 3?
- Does Example 1 give `DA`, `EB`, `FC`, the direction the statement shows?

[[code-tabs]]

The C++ code counts `turn`, then calls `rotateRight` up to 3 times on a `vector<string>`. The Java code does the same on `char[][]`. The Python code counts the commands 1 by 1 and turns with `zip`. The line `rows = len(g)` is only there so that the dry run can show the shape after each turn.

## Testing / Reflection

Let's watch the code on a small board that is not one of the tests: `ABC` over `DEF` with the commands `RRLRR`.

[[visual:turn-dry-run]]

The net turn goes 1, 2, 1, 2 and 3 as the 5 commands are read. Then 3 clockwise turns: the board becomes `DA EB FC` (3 × 2), then `FED CBA` (2 × 3), then `CF BE AD` (3 × 2). 3 turns instead of 5, and with 200000 commands it would still be at most 3.

**How to test it.** Each clarify answer becomes 1 test:

- Shape: Example 1 (wide) and Example 2 (tall) must change shape.
- Direction: Example 1 must give `DA`, `EB`, `FC`, not `CF`, `BE`, `AD`.
- Negative net turn: Example 3 must give `BD`, `AC`.
- Net turn 0 and 4 commands: `LLLL` on a 2 × 4 board must print it unchanged.
- 1 row and 1 column: `ABCDE` with net `L` gives 5 lines, `E` down to `A`.
- Speed: a 500 × 500 board with 200000 commands must finish in well under a second.

Run the 1-row test by hand once, with the formula, because it is the shape where index mistakes show. The board `ABCDE` has `n = 1` and `m = 5`. 1 clockwise turn gives 5 rows of 1 tile: `new[i][0] = old[0][i]`, so the rows are `A` to `E` from the top. 3 clockwise turns (net `L`) reverse that: `E` to `A`. If your code prints 1 line of 5 tiles, it used the input's sizes instead of the turned ones.

Think about the OA with partial scores. The swapped direction keeps every test with net turn 0 or 2: often half the points. The negative `%` keeps every test with at least as many `R` as `L`. The square-only version keeps every square test. Each of these could score 50 or more and look "almost right", which is the worst kind of bug to debug under time pressure.

Then the stress test: small random boards and command strings, the brute force against the fast code.

```
for i in $(seq 1 500); do
  echo "$i $((i % 4 + 1)) $((i % 5 + 1)) 9 random" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The sizes run from 1 × 1 to 4 × 5, so wide, tall and square boards all come up. Our solution agreed with the brute force on all 500. The swapped-direction version failed on the very first test, whose net turn is 3.

> **Note:** For speed, test the worst case on purpose. With `q = 200000` and a 500 × 500 board, our Python code took a fraction of a second on our machine, while turning once per command did not finish within a minute.

**Time complexity:** O(q + n · m): 1 pass over the commands, then at most 3 turns of `n · m` tiles each.

**Space complexity:** O(n · m) for the board and the turned copy.

Interview follow-ups:

- **Can you turn a square board in place, with O(1) extra memory?** Yes: swap 4 tiles at a time, layer by layer, or transpose and then reverse each row. It does not work for a non-square board, because the shape changes.
- **What if the visitor asks to see the board after every command?** Then each answer is the original board turned by the running net turn. Precompute the 4 possible boards once, and print the right one each time.
- **What if commands can also flip the board left to right?** Turns and flips together form 8 states. Track the state as (net turn, flipped or not) and apply it once at the end.
- **What if the board is a list of numbers instead of tiles, and very large on disk?** The net turn is still computed first. Then the turned board can be written out column by column from the original, so you read the input once and never hold 2 copies.
- **What if we only need 1 tile, the one at row `r`, column `c` of the final board?** Map it back with the formula 3 times at most, without building any board: O(1) after counting.

**Revision card:** net turn = (R − L) mod 4, kept non-negative; then at most 3 clockwise turns with `new[i][j] = old[n − 1 − j][i]`, and `n` × `m` becomes `m` × `n`. O(q + n · m).

**Before you rotate from memory, ask 3 things: is it square, which way is right, and how many turns: the answers decide the code more than the formula does.**
