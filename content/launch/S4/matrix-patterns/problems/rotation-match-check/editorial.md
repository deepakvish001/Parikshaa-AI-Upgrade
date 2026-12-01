## Problem

**Given 2 square grids `A` and `B` of size `n × n`, find the smallest clockwise turn (0, 90, 180 or 270 degrees) that makes `A` exactly equal to `B`. If no turn works, print -1.**

```
Input:
3
ab.
..c
d..
.c.
b..
a.d

Output:
270
```

The stencil `A` has `a b` in its top row. In `B`, the letters `a` and `b` stand in the left column, read from the bottom up. A clockwise turn of 90 degrees would put the top row into the right column, so 90 is wrong. Turning 3 times by 90 degrees, 270 degrees in all, puts the top row into the left column, bottom to top. Every other cell also lands in the right place, so the answer is 270.

## Understand The Problem

Let's not jump to code. A turn of a grid is easy to picture and easy to get wrong, so let's first say exactly what moves where.

The input is **2 grids of the same size `n × n`**. Each cell is a small letter, a colour, or `.`, an empty cell. The output is **1 number**: 0, 90, 180, 270 or -1.

What does "turn clockwise by 90 degrees" do to the grid? Hold a square card with a picture on it and turn it like the hands of a clock. Then:

- **The top row becomes the right column.** Its left end goes to the top, its right end to the bottom.
- **The left column becomes the top row**, read from the bottom up.
- **The bottom row becomes the left column.**
- **The right column becomes the bottom row.**

As a formula: after 1 clockwise turn, the cell in row `i` and column `j` holds **`A[n - 1 - j][i]`**. Let's check it on the corner. The new top-right cell is `(0, n - 1)`. The formula gives `A[n - 1 - (n - 1)][0] = A[0][0]`, the old top-left cell. The top-left corner went to the top-right corner, which is exactly what a clockwise turn does.

Now the details that decide the output:

- **Only turns, never flips.** Lata cannot turn the stencil over. A mirror image of `A` is not allowed, even though it uses the same colours.
- **The smallest turn wins.** Some stencils look the same after a turn. A plus sign looks the same after every 90 degree turn. Then several answers match, and we print the smallest.
- **0 is a real answer.** If `B` is already `A`, the answer is 0, not 360 and not "no turn needed".
- **Empty cells count.** A `.` must land on a `.`. We compare characters, nothing more.

The shape of the solution, before we know it:

```
read A, B -> for t = 0, 90, 180, 270: is A turned by t equal to B? -> print the first such t, else -1
```

> **Note:** Before turning a grid in code, turn a tiny one on paper and write down where 1 corner goes. "The top-left corner goes to the top-right corner" is the 1 fact that catches both a wrong formula and a turn in the wrong direction.

### Questions about the input

- How big is the grid? **From 1 × 1 to 500 × 500.**
- Are `A` and `B` the same size? **Yes,** both `n × n`. A turn of a square is a square of the same size.
- What characters can a cell hold? **Small letters `a` to `z`, or `.`.** No spaces, so each row can be read as 1 word.
- Can `A` equal `B` already? **Yes.** Then the answer is 0.

### Questions about the output

- Is there always an answer? **No.** If `B` is a mirror image or simply a different picture, we print -1.
- Can several turns match? **Yes,** for a symmetric stencil. We print the smallest.
- Can the answer be 360? **No.** 360 degrees is the same as 0, and 0 is smaller.

Short questions, but each one changes the code: the order in which we try the turns, whether we compare before the first turn, and what we print when nothing matches.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `A = ab. / ..c / d..`, `B = .c. / b.. / a.d` → `270`.

**Why this example?** Every turn has to be tried before the answer appears, and the answer is the turn that people most often confuse with 90. Turning the wrong way finds this `B` after 1 step and prints 90.

**Example 2:** `A = a.a / .b. / a.a`, `B = a.a / .b. / a.a` → `0`.

**Why this example?** `B` is `A` itself. On top of that, this stencil looks the same after every turn, so 0, 90, 180 and 270 all match. Only the smallest, 0, is right. A program that turns first and compares later prints 90 here.

**Example 3:** `A = ab / cd`, `B = ba / dc` → `-1`.

**Why this example?** `B` is `A` seen in a mirror: each row is reversed. It uses the same letters, but no turn makes it. This is the "no answer" case.

Let's start from index 0 on Example 3 and list all 4 turns of `A = ab / cd` with the formula `new[i][j] = old[n - 1 - j][i]`, `n = 2`:

- 0 degrees: `ab / cd`.
- 90 degrees: row 0 is `old[1][0] old[0][0]` = `c a`; row 1 is `old[1][1] old[0][1]` = `d b`. So `ca / db`.
- 180 degrees: turn `ca / db` again: row 0 is `d c`, row 1 is `b a`. So `dc / ba`.
- 270 degrees: turn once more: `bd / ac`.

`B = ba / dc` is none of them, so the answer is -1. A fifth turn gives `ab / cd` again: after 4 turns the stencil is back where it started. So 4 tries cover every possibility.

Observations:

- **There are only 4 turns.** Turning 4 times gives back `A`, so 0, 90, 180 and 270 are all the turns there are.
- **Try them from small to large.** Then the first match is the smallest, and symmetric stencils are handled for free.
- **Each comparison costs `n^2`.** With `n = 500` that is 250000 character checks, 4 times at most: 10^6 checks. That is nothing.
- **A mirror image or a transpose is not a turn.** Both reorder the cells, but neither one is what turning a card does.

### Brute force

Since there are only 4 turns, even the plain way is fast. For each turn `t`, we can read the turned cell straight from `A` with an index formula, without building the turned grid:

```
for t = 0, 1, 2, 3:
    same = true
    for each cell (i, j):
        if t == 0: x = A[i][j]
        if t == 1: x = A[n-1-j][i]
        if t == 2: x = A[n-1-i][n-1-j]
        if t == 3: x = A[j][n-1-i]
        if x != B[i][j]: same = false
    if same: print 90 * t, stop
print -1
```

This is correct, and it does at most `4 · n^2 = 10^6` reads for `n = 500`. It is our `brute.py`. So unlike many problems, the danger here is not speed. The danger is the 4 formulas. Each one has 2 indices, each index can be `i`, `j`, `n - 1 - i` or `n - 1 - j`, and a single slip turns the stencil the wrong way or flips it. Can we turn the grid with steps that are hard to get wrong?

> **Note:** When the brute force is already fast, the "better" solution is the one that is easier to get right. Here that means building 1 clockwise turn from 2 simple steps you can check on a 2 × 2 grid.

### Optimal

The lesson of this chapter gives exactly such steps. **1 clockwise turn = transpose, then reverse each row.**

- **Transpose:** swap `A[i][j]` with `A[j][i]` for every pair with `j > i`. The rows become columns: row 0 becomes column 0.
- **Reverse each row:** the first column becomes the last.

Together, the old row 0 first became column 0 and then moved to column `n - 1`, the right column. That is what a clockwise turn does to the top row. Let's check it on `ab / cd`:

```
start        transpose     reverse each row
a b          a c           c a
c d          b d           d b
```

The result is `ca / db`, the same as the 90 degree turn from the formula. Good.

Now the plan is simple:

```
for step = 0, 1, 2, 3:
    if A == B: print 90 * step, stop
    turn A clockwise in place (transpose, reverse each row)
print -1
```

The comparison comes **before** the turn, so step 0 compares the untouched `A`, which is the 0 degree case. After the comparison at step 3, the loop turns `A` a fourth time, which brings it back to the start, and then the loop ends with -1. That last turn is harmless.

Let's walk Example 1. `A = ab. / ..c / d..` and `B = .c. / b.. / a.d`.

- Step 0, 0 degrees: `A` is `ab. / ..c / d..`. Comparing cell by cell, 6 cells differ. Turn.
- Step 1, 90 degrees: transpose gives `a.d / b.. / .c.`, and reversing each row gives `d.a / ..b / .c.`. 8 cells differ. Turn.
- Step 2, 180 degrees: transpose gives `d.. / ..c / ab.`, reversing gives `..d / c.. / .ba`. 6 cells differ. Turn.
- Step 3, 270 degrees: the grid is `..d / c.. / .ba`. Its column 0 is `. c .`, column 1 is `. . b`, column 2 is `d . a`. So the transpose is `.c. / ..b / d.a`, and reversing each row gives `.c. / b.. / a.d`. That equals `B`, 0 cells differ.

We print 270. A transpose done in your head is easy to rush. Reading the **columns** of the old grid, top to bottom, as the **rows** of the new one is the safe way to do it by hand.

**Why is it correct?** The loop compares `A` turned by 0, 90, 180 and 270 degrees with `B`, in this order, because each pass turns `A` by exactly 90 degrees clockwise. So the first match is the smallest turn that works. If no comparison matches, no turn works, because 4 turns cover all of them, and we print -1.

Now the tempting wrong turns.

The first is to **reverse the columns** instead of the rows after the transpose. It looks just as symmetric. But transpose plus reverse of the columns (or, the same thing, reversing the order of the rows) is an **anticlockwise** turn. On `ab / cd` it gives `bd / ac`. **But this gives the wrong answer!** On Example 1 it finds `B` after 1 step and prints 90, while the clockwise answer is 270. The lesson: after you write a turn, check where the top-left corner goes. Clockwise, it must go to the top-right.

The second is to **turn first and compare after.** It feels natural to write "for each of the 3 turns: turn, then compare". Then 90, 180 and 270 are tried, but 0 never is. On Example 2 the stencil matches after the first turn and the program prints 90, and on a stencil without symmetry where `B = A` it prints -1. The lesson: the "do nothing" case is a real case, and the loop has to look at it.

The third is to **try only 90.** A program that checks "is `B` equal to `A`, or to `A` turned once?" passes Example 2 and Example 3, which makes it look right. It fails every case that needs 180 or 270. All 4 turns have to be tried.

> **Note:** For a 1 × 1 grid every turn is the same grid. The answer is 0 if the 2 characters are equal, and -1 if not. A loop that turns before it compares prints 90 for `a / a`, which shows the bug with the smallest possible test.

**C++: turn in place with `swap` and `reverse`.**

```cpp
void rotateClockwise(vector<string>& g) {
    int n = g.size();
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++) swap(g[i][j], g[j][i]);
    for (int i = 0; i < n; i++) reverse(g[i].begin(), g[i].end());
}

int ans = -1;
for (int step = 0; step < 4; step++) {
    if (countDiff(cur, want) == 0) { ans = 90 * step; break; }
    rotateClockwise(cur);
}
cout << ans << "\n";
```

The inner loop starts at `j = i + 1`. If it started at 0, every pair would be swapped 2 times, and the transpose would undo itself.

**Java: the same with `char[][]`.**

```java
static void rotateClockwise(char[][] g) {
    int n = g.length;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++) {
            char t = g[i][j]; g[i][j] = g[j][i]; g[j][i] = t;
        }
    for (char[] row : g)
        for (int l = 0, r = n - 1; l < r; l++, r--) {
            char t = row[l]; row[l] = row[r]; row[r] = t;
        }
}

int ans = -1;
for (int step = 0; step < 4; step++) {
    if (countDiff(cur, want) == 0) { ans = 90 * step; break; }
    rotateClockwise(cur);
}
System.out.println(ans);
```

Java strings cannot be changed, so we read each row with `in.next().toCharArray()` and turn a `char[][]`. To compare, `countDiff` counts the cells where the 2 grids differ; 0 means equal. (Comparing 2 arrays with `==` in Java checks whether they are the same object, not whether they hold the same characters.)

## Writing The Solution

If the turn is clear, this part is short. Sanity checks first:

- Does the loop compare before the first turn, so that 0 is tried?
- Is the turn transpose and then reverse each **row**, so it is clockwise?
- Does the transpose swap only pairs with `j > i`?
- Are the turns tried from 0 up to 270, so the first match is the smallest?
- Is -1 printed when no comparison matches?
- Are `.` cells compared like any other character?

[[code-tabs]]

All 5 programs read the rows as words, compare, and turn in place up to 3 times. The C++ program uses `swap` and `reverse` from the standard library. Java and C swap characters by hand, and JavaScript keeps each row as an array of characters so it can be changed in place. The work is at most 4 comparisons and 4 turns of `n^2` cells, so even Python finishes well inside its limit for `n = 500`.

## Testing / Reflection

Let's run the code on Example 1 and watch the stencil turn until it matches.

[[visual:stencil-turn-dry-run]]

Turned 0, 90 and 180 degrees, the stencil differs from the picture in 6, 8 and 6 cells. After the third turn, 270 degrees, it differs in 0 cells, and the loop stops with 270.

**Time complexity:** O(n^2). There are at most 4 comparisons and 4 turns, each touching the `n^2` cells a constant number of times. For `n = 500` that is about 2 · 10^6 simple steps.

**Space complexity:** O(n^2) to hold the 2 grids. The turn itself needs no extra grid: it works in place with swaps.

Interesting observations:

- **4 turns are all the turns.** The fifth turn gives back the start, so trying 0, 90, 180, 270 is complete.
- **Order gives the minimum.** Trying the turns from small to large makes "the smallest" automatic.
- **Transpose + reverse rows is clockwise; transpose + reverse columns is anticlockwise.** One word decides the direction.
- **A transpose alone is a flip, not a turn.** It swaps the top-right and bottom-left corners and keeps the top-left one in place.
- **Symmetric stencils have several answers.** A plus sign matches at every turn, a shape like `ab / ba` at every half turn.

How we tested it:

- The brute force, reading every turned cell with an index formula, checked every small test.
- Tests whose answer is 270 catch the anticlockwise turn, which prints 90 for them.
- Tests with `B = A` and no symmetry catch the program that never tries 0.
- Tests with answers 180 and 270 catch the program that tries only 0 and 90.
- Mirror images, transposes and a single changed cell give -1.
- Symmetric stencils check that the smallest match is printed.
- Grids of 500 × 500 check that the turn is fast enough in every language.

Common mistakes:

- Turning before the first comparison, so 0 is never tried.
- Reversing the columns instead of the rows, which turns anticlockwise.
- Starting the transpose loop at `j = 0`, which swaps every pair 2 times and changes nothing.
- Trying only some of the turns.
- Printing the largest matching turn instead of the smallest.
- Comparing Java arrays with `==`.

Related problems in this chapter: `rotate-anticlockwise-in-place` (the other direction, with the same 2 steps in another order), `layer-sums-rings` (the rings that a turn moves around) and `rotate-layer-k-steps` (turning each ring by its own amount).

Interview follow-ups:

- **What if flips are allowed too?** Then there are 8 positions: the 4 turns of `A` and the 4 turns of its mirror image. Try the mirror image the same way.
- **What if the grids are `n × m`, not square?** A 90 degree turn makes an `m × n` grid, so it cannot be done in place. Build a new grid with `new[i][j] = old[n - 1 - j][i]` of the right size.
- **What if the turn must be found for many pairs of stencils?** Compute a canonical form of each stencil, such as the smallest of its 4 turns as text, and compare those.
- **Can you check a turn without building it?** Yes, with the index formulas from the brute force: they compare in place and use no extra memory, at the price of 4 formulas to get right.
- **What if the grid is huge and memory is tight?** The in-place turn uses only swaps, and the formulas use no extra grid at all.

**Revision card:** compare first, then turn and compare again, at most 3 turns; 1 clockwise turn = transpose (swap `A[i][j]`, `A[j][i]` for `j > i`) + reverse each row; the first match is the smallest; no match gives -1; O(n^2).

**A turn is 2 simple steps you can check on a 2 × 2 grid: transpose, then reverse each row. Try the turns from 0 upward, compare before you turn, and let the first match be the answer.**
