## Problem

**Given an `n` x `n` board of `0` and `1` squares, find the fewest squares to flip so that the board looks exactly the same after it is turned by 90 degrees.**

```
Input:
3
011
100
111

Output:
2
```

Under a quarter turn the 4 corners move into each other, and they are `0, 1, 1, 1`: flip the `0`. The 4 middle squares of the sides also move into each other, and they are `1, 0, 1, 1`: flip the `0`. The centre square turns on the spot. So 2 flips are enough, and fewer cannot work.

## Understand The Problem

Let's not jump to code. First let's see what "looks the same after a quarter turn" really asks for.

Turn the board 90 degrees clockwise. The square that was at row `i`, column `j` (0-based) lands at row `j`, column `n - 1 - i`. Check it on the top-left corner: `(0, 0)` goes to `(0, n - 1)`, the top-right corner. That is right for a clockwise turn. "The same after the turn" means: for every square, the colour that lands on a place equals the colour that was already there.

Now the details that decide the output:

- **Clockwise or anticlockwise does not matter.** If the board equals its clockwise turn, turning it 3 more times shows it also equals its anticlockwise turn. So both rules give the same boards.
- **The same after a half turn is not enough.** A half turn only pairs a square with the opposite one. A quarter turn is stronger, as Example 2 shows.
- **We count flips, not which squares.** Many sets of flips can be best; we print only how many.
- **The centre of an odd board never moves.** Its colour can be anything.
- **0 is a valid answer.** A board that is already symmetric needs no flip.

The shape of the solution, before we know it:

```
read n and the board -> find which squares must match -> for each such set, flip the cheaper side -> print the total
```

> **Note:** When a problem says "the same after some move", follow 1 element through the move again and again until it comes back. The set of places it visits must all hold the same value. That set is the real unit of the problem.

### Questions about the input

- How big is the board? **From 1 x 1 to 900 x 900,** so up to 810000 squares.
- What is in a square? **Only `0` or `1`,** given as a string per row with no spaces.
- Is the board always square? **Yes,** `n` rows of `n` characters. A quarter turn of a non-square board would not even have the same shape.

### Questions about the output

- How big can the answer be? **At most `n² / 2`,** that is 405000 for `n = 900`. An `int` holds it.
- Can it be 0? **Yes,** when the board is already symmetric, like a 1 x 1 board.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

The statement names no tool. The clue is the word **turn**. In the chapter "Matrix patterns" we turned a matrix in place, and the key fact there was that a quarter turn moves squares around in **cycles of 4**: `(i, j) → (j, n-1-i) → (n-1-i, n-1-j) → (n-1-j, i) → (i, j)`. If the board must look the same after the turn, all 4 squares of a cycle must have the same colour. So the board splits into small, separate groups, and each group can be fixed on its own.

Let's work out a few cases by hand first.

**Example 1:** `011 / 100 / 111` → `2`.

**Why this example?** It is odd, so it has a centre that does not move. Both groups of 4 have 3 dark squares and 1 light one, so each costs exactly 1 flip, the light square.

**Example 2:** `10 / 01` → `2`.

**Why this example?** Turn it by half and you get the same board: `(0, 0)` and `(1, 1)` are both dark. But a quarter turn swaps dark and light. The 4 squares are 1 group with 2 of each colour, so we flip 2, either the 2 dark or the 2 light. A solution that checks only the half turn prints 0.

**Example 3:** `1` → `0`.

**Why this example?** The smallest board. It is its own centre, so nothing ever has to change.

Let's start from index 0 on Example 1 and follow the corner `(0, 0)`. With `n = 3`:

- `(0, 0)` goes to `(0, 2)`, then to `(2, 2)`, then to `(2, 0)`, then back to `(0, 0)`.
- Their colours are `g[0][0] = 0`, `g[0][2] = 1`, `g[2][2] = 1`, `g[2][0] = 1`.
- To make them equal we can paint all 4 light (3 flips) or all 4 dark (1 flip). Take 1.

Now follow `(0, 1)`: it goes to `(1, 2)`, then `(2, 1)`, then `(1, 0)`. Colours `1, 0, 1, 1`: 1 flip again. The centre `(1, 1)` goes to `(1, 1)`. Total: 2.

Observations:

- **Every square is in exactly 1 group.** The groups do not overlap, so their costs simply add up.
- **A group of 4 with `k` dark squares costs `min(k, 4 - k)`.** Flip the minority. With 2 and 2 it is 2 either way.
- **The centre of an odd board is a group of 1.** It costs 0.
- **An `n` x `n` board has about `n² / 4` groups.** That is small work per group.

### Brute force

The simplest idea that is clearly correct: try every set of squares to flip, smallest sets first, and stop at the first set that makes the board equal to its turn.

```
for k = 0, 1, 2, ...:
    for every set of k squares:
        flip them
        if board equals its quarter turn: print k, stop
        flip them back
```

It is correct because it tries the sets in order of size, so the first one that works is the smallest. But there are `2^(n²)` sets. For a 4 x 4 board that is 65536, fine. For a 5 x 5 board it is about 3.3 · 10^7 sets, each checked in 25 steps. For 900 x 900 the number has more than 240000 digits. This is our `brute.py`, and the small tests keep `n ≤ 4` for it.

There is a middle idea that many people try first: "turn the board, count the squares that differ from the original, and flip them". On Example 2 the turned board `01 / 10` differs in all 4 squares, so that prints 4, but 2 is enough. Flipping a square changes how it compares with 2 neighbours in its cycle, not just 1, so differences do not count flips.

> **Note:** A brute force over all subsets is a good checker only while it stays tiny. Use it to test the fast idea on many boards with `n ≤ 4`, where it covers every group shape: corners, sides, and odd centres.

### Optimal

Each group is independent, and the cost of a group is `min(dark, light)`. So:

```
answer = sum over all groups of min(k, 4 - k)
```

How do we visit each group once? There are 2 clean ways.

**Way 1: loop over 1 quarter.** The squares with `0 ≤ i < n / 2` and `0 ≤ j < (n + 1) / 2` (integer division) contain exactly 1 square of every group of 4. The centre of an odd board is left out, which is fine because it costs 0.

**Way 2: loop over every square and divide by 4.** For every square, count the dark squares of its group and add `min(k, 4 - k)`. A group of 4 is reached from each of its 4 squares, so it is added 4 times; the centre adds `min(0, 4)` or `min(4, 0)`, which is 0 either way. Dividing the total by 4 gives the answer.

Way 2 is harder to get wrong, because there are no quarter bounds to check, so our code uses it. The cost is 4 lookups per square, about 3.2 · 10^6 for `n = 900`, which is nothing.

Let's check the 4 positions of a group once more. Clockwise, `(i, j)` goes to `(j, n - 1 - i)`. Apply it again to `(j, n - 1 - i)`: row becomes `n - 1 - i`, column becomes `n - 1 - j`. Again: `(n - 1 - j, i)`. Again: `(i, j)`. So the group of `(i, j)` is:

```
(i, j), (j, n - 1 - i), (n - 1 - i, n - 1 - j), (n - 1 - j, i)
```

Walk Example 1 with Way 2. For `(0, 0)` the group is `(0,0), (0,2), (2,2), (2,0)` with 3 dark: add 1. For `(0, 1)` the group is `(0,1), (1,2), (2,1), (1,0)` with 3 dark: add 1. The 8 squares other than the centre each add 1, and the centre adds 0. Total 8, and `8 / 4 = 2`.

**Why is it correct?** The quarter turn is a permutation of the squares, made of disjoint cycles of length 4 (and the centre, a cycle of length 1). The board equals its turn exactly when every cycle is 1 colour. Flips in 1 cycle do not affect any other cycle, so the cheapest repaint is the sum of the cheapest repaint of each cycle, and for a cycle that is "flip the minority". Way 2 adds each cycle's cost 4 times and the centre's cost 0, so `total / 4` is that sum.

Now the tempting wrong turns.

The first is to use Way 2 and forget the division. On Example 1 the program prints 8. **But this gives the wrong answer!** The board needs only 2 flips. The lesson: when you loop over every member of a group, write down how many times each group is counted.

The second is to check only the half turn: compare each square with `(n - 1 - i, n - 1 - j)`, count the pairs that differ, and flip 1 square per pair. It sounds like symmetry, and on Example 1 it even prints the right answer, 2. On Example 2 it prints 0, because `10 / 01` is the same after a half turn. A half turn makes pairs, but a quarter turn makes groups of 4, and pairs inside a group can each look fine while the group is not.

The third is to fix each group by copying 1 chosen square, for example the one in the top-left quarter. It looks like a careful in-place rotation. On the board `0111 / 1111 / 1111 / 1111`, the top-left square is the only light one, and copying it repaints the other 3 of its group. Flipping it alone costs 1. Always flip the minority.

**C++: every square looks at its group, then divide by 4.**

```cpp
int n;
cin >> n;
vector<string> g(n);
for (auto &row : g) cin >> row;
long long total = 0;
for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++) {
        int ones = (g[i][j] == '1') + (g[j][n - 1 - i] == '1') +
                   (g[n - 1 - i][n - 1 - j] == '1') + (g[n - 1 - j][i] == '1');
        total += min(ones, 4 - ones);
    }
cout << total / 4 << "\n";
```

A comparison like `g[i][j] == '1'` is `true` or `false`, which C++ adds as 1 or 0. All 4 indices stay in `0..n - 1` because `i` and `j` do.

**Java: the same, with `char[][]` rows.**

```java
int n = in.nextInt();
char[][] g = new char[n][];
for (int i = 0; i < n; i++) g[i] = in.next().toCharArray();
long total = 0;
for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++) {
        int ones = (g[i][j] == '1' ? 1 : 0) + (g[j][n - 1 - i] == '1' ? 1 : 0)
                + (g[n - 1 - i][n - 1 - j] == '1' ? 1 : 0) + (g[n - 1 - j][i] == '1' ? 1 : 0);
        total += Math.min(ones, 4 - ones);
    }
System.out.println(total / 4);
```

Java does not add booleans, so each test becomes `? 1 : 0`. Reading each row with `in.next()` and `toCharArray()` keeps the input fast for 900 rows of 900 characters.

## Writing The Solution

If the groups are clear, this part is short. Sanity checks first:

- Is the turn map `(i, j) → (j, n - 1 - i)`, and are the 4 squares of a group the 4 images?
- Do you flip the minority, `min(k, 4 - k)`, not copy 1 square?
- If you loop over every square, do you divide by 4? If you loop over 1 quarter, are the bounds `i < n / 2` and `j < (n + 1) / 2`?
- Does an odd `n` work, with the centre costing 0?
- Does `n = 1` print 0?

[[code-tabs]]

All 5 programs use Way 2: for every square they count the dark squares of its group, add the cheaper side, and print the total divided by 4. The total is at most `4 · 405000`, so even an `int` would do; C++, Java and C use 64-bit out of habit. C reads each row into a fixed buffer of 902 characters.

## Testing / Reflection

Let's run the code on Example 1 and watch each square report the cost of its group.

[[visual:turn-groups-dry-run]]

All 8 squares outside the centre belong to a group with 3 dark squares, so each adds 1. The centre's group is just itself and adds 0. The total 8 counts each of the 2 groups 4 times, and `8 / 4 = 2`.

**Time complexity:** O(n²): 4 lookups for each of the `n²` squares, about 3.2 · 10^6 for `n = 900`. The subset brute force is `O(2^(n²) · n²)`.

**Space complexity:** O(n²) for the board itself; nothing else.

Interesting observations:

- **Symmetry under a move = groups of the move.** Follow 1 element until it returns; that set must agree.
- **Groups are independent, so costs add.** No flip helps 2 groups at once.
- **The cheapest fix of a group is "flip the minority".** This is the same majority rule as fixing a palindrome by pairs, but with groups of 4.
- **Counting each group 4 times is fine if you divide.** It is often simpler than computing exact loop bounds for 1 quarter.

How we tested it:

- The subset brute force checked every board with `n ≤ 4`: corners, sides and centres of every shape.
- Boards that are the same after a half turn but not after a quarter turn, up to 900 x 900, against the half-turn shortcut.
- Boards where every group has 3 of 1 colour and the odd square sits in a random place, including the top-left quarter, against copying 1 square.
- Boards that are already symmetric (answer 0), chessboards of odd size, and the largest possible answer, 405000.
- Boards of odd size, so the centre is always present, and `n = 1`.

Common mistakes:

- Forgetting `/ 4` when every square looks at its group. This is a counting slip, close to the **off-by-one** family: the loop counts each group more than 1 time.
- Checking the half turn only: a misread of "quarter turn". The 4-cycle `(i, j) → (j, n - 1 - i)` comes from the chapter "Matrix patterns", where it rotated a matrix in place.
- Copying the colour of 1 square of each group instead of flipping the minority.
- Wrong quarter bounds in Way 1, such as `j < n / 2` for odd `n`, which misses the middle column of the quarter. Way 2 avoids the question.
- Counting the squares that differ from the turned board and printing that.

Related problems in this ladder: `mela-drone-x-view` (grid lines named by `i + j` and `i - j`), `same-house-neighbour-queries` (decide which position owns each pair), and `whole-strip-beats-every-part` (a short proof decides what to compare).

Interview follow-ups:

- **What if the board must only look the same after a half turn?** Groups become pairs `(i, j)` and `(n - 1 - i, n - 1 - j)`, each pair that differs costs 1, and the centre of an odd board is alone.
- **What if it must also look the same in a mirror?** Add the mirror map `(i, j) → (i, n - 1 - j)`. Follow a square through turns and mirrors together: groups now have up to 8 squares (fewer on the diagonals and middle lines). Cost is still "flip the minority".
- **What if there are 3 colours, not 2?** For each group, keep the most common colour and repaint the rest: cost = group size minus the largest colour count.
- **What if repainting a dark square costs more than a light one?** For each group, compare the 2 choices directly: all light costs `k · price_dark_to_light`, all dark costs `(4 - k) · price_light_to_dark`. Take the smaller.

**Revision card:** group of `(i, j)` = `(i, j), (j, n-1-i), (n-1-i, n-1-j), (n-1-j, i)`; cost `min(k, 4 - k)`; sum over all squares and divide by 4; centre costs 0; O(n²).

**When something must look the same after a move, follow 1 piece through the move until it comes home; the places it visits form a group, and each group is fixed on its own by flipping its minority.**
