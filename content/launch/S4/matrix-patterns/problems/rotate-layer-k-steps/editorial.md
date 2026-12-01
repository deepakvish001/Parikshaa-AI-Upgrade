## Problem

**Given an `n × m` block of colour codes, cut it into rings (the border, the border of what is left, and so on). Every ring turns `k` steps clockwise, with `k` up to `10^9`. Print the block after the turn.**

```
Input:
3 5 5
1 2 3 4 5
6 7 8 9 10
11 12 13 14 15

Output:
14 13 12 11 6
15 8 9 7 1
10 5 4 3 2
```

The outer ring, read clockwise from its top-left student, is `1 2 3 4 5 10 15 14 13 12 11 6`, 12 cards. After 5 steps every card sits 5 places further on, so place 0 (the top-left corner) holds the card that was 5 places behind it: `14`. The inner ring is the single row `7 8 9`; 5 steps on a ring of 3 are the same as 2 steps, and it becomes `8 9 7`.

## Understand The Problem

Let's not jump to code. A matrix problem with "rings" has 3 separate questions inside it, and mixing them up is where the bugs come from:

- **Which students form a ring?** Ring `t` (counting from 0) is every student whose distance to the nearest edge of the block is exactly `t`. Ring 0 is the border.
- **In what order is a ring read?** Clockwise from its top-left student: top row to the right, right column down, bottom row to the left, left column up.
- **What does 1 step do?** Every card moves 1 place forward in that order, and the card in the last place jumps to place 0.

So a ring is really a **circular list**, drawn on the grid in the shape of a rectangle. Once you have the list, the grid does not matter any more: the whole task is "turn a circular list by `k` places", done once per ring, and then "put the list back on the grid".

Let's look at the rings of a 3 × 5 block, numbering each student with the ring it belongs to:

```
0 0 0 0 0
0 1 1 1 0
0 0 0 0 0
```

Ring 0 has 12 students. Ring 1 has only 3, and they all sit in 1 row: it has no separate bottom row and no left column. **This is the case the statement spends a whole sentence on**, and it is where most solutions break. A 5 × 3 block has the same thing turned on its side, a middle ring that is 1 column of 3. A 3 × 3 block ends with a ring of 1 student, and a 4 × 4 block ends with an ordinary 2 × 2 ring.

> **Note:** In an interview, ask about the degenerate shapes before you write a loop: "what happens when the block has an odd number of rows?" and "is a single row a ring?". Here the statement answers both: a single row is read left to right, a single column top to bottom, and a single student never moves.

The shape of the solution, before we know the details:

```
read n, m, k and the grid -> for each ring: read it into a list -> turn the list -> write it back -> print the grid
```

### Questions about the input

- How big is the block? **From 1 × 1 up to 500 × 500**, so up to `2.5 · 10^5` students.
- Can `n` and `m` be odd, or different? **Yes,** any pair from 1 to 500.
- How big is `k`? **From 0 to `10^9`.** It fits in a 32-bit `int`, but it is huge compared to the grid.
- What are the codes? **Integers from 0 to 99**, and codes can repeat. They are just labels; we never add them.

### Questions about the output

- What is printed? **The whole block**, `n` lines of `m` codes, after the turn.
- Is there always an answer? **Yes.** Even `k = 0` prints the block unchanged.
- How big is the output? Up to `2.5 · 10^5` numbers of 1 or 2 digits, about 750 KB, so build it in 1 string and print once.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's turn a few blocks by hand.

**Example 1:** Sample 1, the 3 × 5 block above with `k = 5` → `14 13 12 11 6 / 15 8 9 7 1 / 10 5 4 3 2`.

**Why this example?** It has 2 rings of very different sizes, 12 and 3, so `k mod L` is different for each (5 and 2). And the inner ring is a single row, the shape that breaks the "4 sides" loop.

**Example 2:** `2 × 2` block `1 2 / 3 4` with `k = 10^9` → unchanged.

**Why this example?** The ring has 4 cards and `10^9` is a multiple of 4, so every card makes 250000000 full trips and ends at home. A solution that really performs `10^9` steps would be correct here but would never finish. It shows that `k` itself is not the amount of work.

**Example 3:** a single column `5 6 7 8` with `k = 3` → `6 7 8 5`.

**Why this example?** The whole block is 1 column, so the only ring is read top to bottom, and a step moves every card down with the bottom card going to the top. It checks that a 1-column ring is listed once, not twice.

**Example 4:** a 3 × 3 block `1 2 3 / 4 5 6 / 7 8 9` with `k = 1` → `4 1 2 / 7 5 3 / 8 9 6`.

**Why this example?** The centre student is a ring of 1. It must keep 5, and `k mod 1 = 0` says exactly that. The outer ring `1 2 3 6 9 8 7 4` turns 1 step: `4 1 2 3 6 9 8 7`, written back clockwise.

Let's do Example 1 by hand, from ring 0.

**Ring 0, reading.** Start at the top-left student `(0, 0)` and go right along row 0: `1 2 3 4 5`. Then down column 4, starting just below the corner: `10 15`. Then left along row 2, starting just left of the corner: `14 13 12 11`. Then up column 0, stopping just below the start: `6`. The list is

```
place:  0  1  2  3  4  5  6  7  8  9 10 11
card :  1  2  3  4  5 10 15 14 13 12 11  6
```

**Ring 0, turning.** After 1 step, the card in place `p` moves to place `p + 1`, and the card in place 11 moves to place 0. After 5 steps, the card that was in place `p` sits in place `(p + 5) mod 12`. Turn it around: **the new card in place `p` is the old card from place `(p - 5) mod 12`**. So place 0 gets the old place 7 (`14`), place 1 gets old place 8 (`13`), and so on:

```
place:  0  1  2  3  4  5  6  7  8  9 10 11
card : 14 13 12 11  6  1  2  3  4  5 10 15
```

In list terms, the last 5 cards `14 13 12 11 6` moved to the front, and the other 7 cards slid 5 places further on.

**Ring 0, writing back.** Walk the same 12 places in the same order and drop the new cards in. Places 0 to 4 are row 0, so row 0 becomes `14 13 12 11 6`. Place 5 is `(1, 4)` and gets `1`. Place 6 is the corner `(2, 4)` and gets `2`. Places 7, 8, 9 and 10 are `(2, 3)`, `(2, 2)`, `(2, 1)` and `(2, 0)`, and get `3`, `4`, `5` and `10`. Place 11 is `(1, 0)` and gets `15`. Notice how the corner cards slid around the corners: `5` went from the top-right corner down to `(2, 1)`, and `1` went from the top-left corner to the right column.

**Ring 1.** Top-left is `(1, 1)`. Right along row 1 from column 1 to column 3: `7 8 9`. Down the right column from row 2 to row 1: nothing, because top = bottom = 1. And here is the trap: there is no bottom row and no left column to walk, because they would be the same students again. The list is `7 8 9`, `L = 3`, `5 mod 3 = 2`, and the new list is `8 9 7` (the last 2 cards `8 9` moved to the front).

Putting it together:

```
14 13 12 11  6
15  8  9  7  1
10  5  4  3  2
```

which is the expected output.

Observations:

- **A ring is a circular list.** Reading it in a fixed order turns a 2D problem into a 1D one, and the same order is used to write it back.
- **A ring of `L` cards repeats every `L` steps.** So only `s = k mod L` steps matter, and `s < L`.
- **The rings are independent.** No card leaves its ring, so each ring can be turned on its own and in any order.
- **Every ring has its own length.** In a block with height `h` and width `w`, a full ring has `2(h + w) - 4` students, a single row has `w`, a single column has `h`. So `k mod L` must be computed per ring.

**A wrong turn first.** The lesson of this chapter used 4 loops for a spiral, so the hand writes them by itself: top row, right column, bottom row, left column, with no checks. On Example 1, ring 1 has top = bottom = 1 and left = 1, right = 3. The top row gives `(1,1) (1,2) (1,3)`. The right column from row 2 to row 1 gives nothing. But the bottom row, walked from column 2 down to column 1, gives `(1,2) (1,1)` again, and the left column gives nothing. The list is `7 8 9 8 7` with `L = 5`. Turning it by `5 mod 5 = 0` writes back `7 8 9 8 7`, with places 3 and 4 overwriting places 1 and 0, and the row stays `7 8 9`. **But this gives the wrong answer!** The row should be `8 9 7`. **Lesson: the bottom row exists only when `top < bottom`, and the left column only when `left < right`. The same 2 checks that stop a spiral print from printing a cell twice are needed here.**

**A second wrong turn.** How many rings are there? "Each ring eats 2 rows and 2 columns, so `min(n, m) / 2` rings." On a 3 × 5 block that is `3 / 2 = 1` ring, and the middle row `7 8 9` is never turned. **But this gives the wrong answer!** The output would show `7 8 9` in the middle instead of `8 9 7`. When `min(n, m)` is odd, the last ring is thin: a row, a column or 1 student. **Lesson: the number of rings is `(min(n, m) + 1) / 2`, which rounds up.**

**A third wrong turn, about direction.** It is easy to write `new[p] = old[(p + s) % L]`. On Example 1, ring 1 with `s = 2`: place 0 gets old place 2 (`9`), place 1 gets old place 0 (`7`), place 2 gets old place 1 (`8`): `9 7 8`. **But this gives the wrong answer!** That is 2 steps anticlockwise. Ask yourself where the card from place 0 ends up: clockwise moves it forward, to place `s`, so place `s` receives old place 0, which means place `p` receives old place `p - s`. **Lesson: decide the direction with 1 card, not with a formula you half remember.**

### Brute force

The plain way follows the story: blow the whistle `k` times, and each time move every ring 1 step.

```
repeat k times:
    for each ring (as a list of places):
        last = card at the last place
        for p = L - 1 down to 1: card[p] = card[p - 1]
        card[0] = last
```

It is clearly correct: it does exactly what the PT teacher does. Moving from the back to the front means no card is overwritten before it is copied.

How slow is it? Each step touches every student, `n · m` of them. With `k = 10^9` and `n · m = 2.5 · 10^5`, that is `2.5 · 10^14` moves. Even at `10^9` simple moves per second, that is about 3 days, against a limit of 1 second. Even the smallest test with `k = 10^9`, a 2 × 2 block, needs `4 · 10^9` moves, which already runs past the limit.

A better brute force uses the observation above: do `k mod L` single steps for each ring. That is at most `L - 1` steps of `L` moves each, `O(L^2)` per ring. For small blocks it is fast and plainly correct, which makes it a good checker, but for a 500 × 500 block the outer ring alone has 1996 students, and the sum over all rings is about `3 · 10^8` moves, still too slow in many languages.

Where is the waste? We move every card 1 place at a time, `s` times, when we already know where it ends: `s` places further on. One jump per card is enough.

### Optimal

For each ring `t`, from 0 to `(min(n, m) + 1) / 2 - 1`:

**Step 1: list the places.** With `top = t`, `left = t`, `bottom = n - 1 - t`, `right = m - 1 - t`:

1. Row `top`, columns `left` to `right`.
2. Column `right`, rows `top + 1` to `bottom`.
3. Only if `top < bottom`: row `bottom`, columns `right - 1` down to `left`.
4. Only if `left < right`: column `left`, rows `bottom - 1` down to `top + 1`.

Let's check the 4 shapes. A full ring with `h = bottom - top + 1 ≥ 2` and `w = right - left + 1 ≥ 2` gets `w + (h - 1) + (w - 1) + (h - 2) = 2(h + w) - 4` places, the true count. A single row (`h = 1`) gets `w + 0`, and both checks keep the extra loops off. A single column (`w = 1`) gets `1 + (h - 1) = h`: the first loop gives the top cell and the second loop gives the rest, while check 4 stops the left column. A single student gets 1 place.

**Step 2: read the cards** of those places into `ring`, in that order. `L = len(ring)`.

**Step 3: turn.** `s = k mod L`. The new list is `moved[p] = ring[(p - s + L) mod L]`. In slices: `moved = ring[L - s:] + ring[:L - s]`, the last `s` cards moved to the front. Adding `L` before the `mod` keeps the index non-negative in C++ and Java, where `%` of a negative number is negative.

**Step 4: write back** `moved[p]` into place `p`.

Then print the grid.

Let's run it on Example 4, the 3 × 3 block with `k = 1`. Ring 0 has `top = left = 0`, `bottom = right = 2`. Places: `(0,0) (0,1) (0,2)`, then `(1,2) (2,2)`, then (since 0 < 2) `(2,1) (2,0)`, then (since 0 < 2) `(1,0)`. That is 8 places, and `2(3 + 3) - 4 = 8`. The cards are `1 2 3 6 9 8 7 4`. `s = 1 mod 8 = 1`, `moved = 4 1 2 3 6 9 8 7`. Written back, row 0 is `4 1 2`, `(1,2)` gets 3, `(2,2)` gets 6, `(2,1)` gets 9, `(2,0)` gets 8 and `(1,0)` gets 7. Ring 1 has `top = bottom = left = right = 1`: only the first loop runs, giving `(1,1)`, `L = 1`, `s = 0`, and 5 stays. The result is `4 1 2 / 7 5 3 / 8 9 6`, as expected.

> **Note:** You do not need the extra lists. You could also reverse 3 parts of the list (the classic "rotate an array in place by reversals") or use `std::rotate`. But a copy of 1 ring costs at most `2(n + m)` extra memory, and the index formula is the easiest to get right under pressure.

**C++.**

```cpp
int rings = (min(n, m) + 1) / 2;
for (int t = 0; t < rings; t++) {
    int top = t, left = t, bottom = n - 1 - t, right = m - 1 - t;
    vector<pair<int, int>> cells;
    for (int j = left; j <= right; j++) cells.push_back({top, j});
    for (int i = top + 1; i <= bottom; i++) cells.push_back({i, right});
    if (top < bottom)
        for (int j = right - 1; j >= left; j--) cells.push_back({bottom, j});
    if (left < right)
        for (int i = bottom - 1; i > top; i--) cells.push_back({i, left});
    int L = cells.size();
    int s = (int)(k % L);
    vector<int> ring(L);
    for (int p = 0; p < L; p++) ring[p] = grid[cells[p].first][cells[p].second];
    for (int p = 0; p < L; p++) grid[cells[p].first][cells[p].second] = ring[(p - s + L) % L];
}
```

The list of places is built once per ring and used twice, for reading and for writing, so the 2 walks can never disagree. `k` is read as `long long` so that `k % L` is safe even if the limits grow.

**Java.**

```java
int rings = (Math.min(n, m) + 1) / 2;
int[] ci = new int[2 * (n + m)], cj = new int[2 * (n + m)];
for (int t = 0; t < rings; t++) {
    int top = t, left = t, bottom = n - 1 - t, right = m - 1 - t;
    int L = 0;
    for (int j = left; j <= right; j++) { ci[L] = top; cj[L++] = j; }
    for (int i = top + 1; i <= bottom; i++) { ci[L] = i; cj[L++] = right; }
    if (top < bottom)
        for (int j = right - 1; j >= left; j--) { ci[L] = bottom; cj[L++] = j; }
    if (left < right)
        for (int i = bottom - 1; i > top; i--) { ci[L] = i; cj[L++] = left; }
    int s = (int) (k % L);
    int[] ring = new int[L];
    for (int p = 0; p < L; p++) ring[p] = grid[ci[p]][cj[p]];
    for (int p = 0; p < L; p++) grid[ci[p]][cj[p]] = ring[(p - s + L) % L];
}
```

Java has no cheap pair type, so the places are 2 parallel `int` arrays, allocated once with room for the outer ring (`2(n + m)` is always enough). In Java, `-3 % 8` is `-3`, the same as in C++, which is why `+ L` matters.

**Why is it correct?** Within 1 ring, 1 step sends the card at place `p` to place `(p + 1) mod L`. After `k` steps it sits at `(p + k) mod L`, and since `(p + k) mod L = (p + (k mod L)) mod L`, the turn by `s = k mod L` puts every card exactly where `k` steps would. Different rings never share a student, so turning them one after another gives the same result as turning them all at once. And the 4 loops with the 2 checks list every student of the ring exactly once, in clockwise order, as the shape check above showed.

**Complexity boxes.** The brute force is `O(k · n · m)`, and even with `k mod L` it is `O(sum of L^2)`. What could be better? Every student must be read and printed, so `O(n · m)` is the floor. The list approach touches each student a constant number of times (listed, read, written, printed), so it reaches that floor.

## Writing The Solution

If the 4 loops and the 2 checks are clear, the code is short. Sanity checks first:

- Is the number of rings `(min(n, m) + 1) / 2`, rounding up?
- Does the bottom row run only when `top < bottom`, and the left column only when `left < right`?
- Do the right column and the left column skip the corners that the rows already took (`top + 1` to `bottom`, and `bottom - 1` down to `top + 1`)?
- Is `s = k % L` computed per ring, with `L` the real length of that ring?
- Is place `p` given the old card from place `(p - s + L) % L` (clockwise), not `(p + s) % L`?
- Is the ring copied before the write-back, so no card is overwritten before it is read?
- Is the output built in 1 string and printed once?

**About the input size.** The largest tests have `2.5 · 10^5` codes in and the same out, about 745 KB each way. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the `In` class with a `BufferedReader`, and both collect the output in 1 string (or `StringBuilder`) before printing.

**Test it against the brute force.** A stress loop with random blocks up to 10 × 10 and random `k` finds the thin-ring bug at once, because about half of all random blocks have an odd `min(n, m)`. It also catches the anticlockwise slip unless `s` happens to be 0 or `L / 2` for every ring, which almost never happens with random `k`.

[[code-tabs]]

The C++ and Java programs match step by step: read the grid, then for each ring list the places, read the cards, turn by `s` and write back, then print. The C version stores the grid in 1 flat array `g[i * m + j]` and keeps each place as 1 flat index. JavaScript does the same with a plain array; `k` is at most `10^9`, so `k % L` on a JavaScript number is exact.

## Testing / Reflection

Let's run the code on Sample 1. We watch each ring being read into a list, turned by `k mod L`, and written back, and then the 3 rows being printed.

[[visual:card-rings-dry-run]]

Ring 0 reads 12 cards and turns by 5; ring 1 reads the single row `7 8 9` and turns by `5 mod 3 = 2`. The rows printed are `14 13 12 11 6`, `15 8 9 7 1` and `10 5 4 3 2`.

**Time complexity:** every student is listed once, read once, written once and printed once, so the time is `O(n · m)`. The value of `k` does not matter at all: `k = 10^9` costs the same as `k = 1`. For a 500 × 500 block that is about `10^6` simple operations, against `2.5 · 10^14` for the step-by-step brute force.

**Space complexity:** `O(n · m)` for the grid, plus `O(n + m)` for the list of 1 ring.

Interesting observations:

- **Rings turn a grid problem into an array problem.** The same trick (list it, solve on the list, write it back) works for spirals, for sums of rings and for turning the outer frame of a picture.
- **`k mod L` is the whole speed-up.** A cycle of length `L` repeats every `L` steps, so huge counts shrink to less than `L`. You saw the same idea when rotating an array by a huge `k`.
- **Each ring needs its own `L`.** Taking `k mod` the outer length and using it for every ring is a subtle bug: the inner rings are shorter.
- **The thin ring is the only special case,** and 2 small checks handle it with no extra code path.
- **Direction is decided by 1 card.** Clockwise means the card at place 0 goes to place `s`.

How we tested it:

- The brute force with `k mod L` single steps checked every small test.
- Blocks with an odd `min(n, m)` (3 × 5, 5 × 3, 3 × 7, 3 × 500, 500 × 5, 499 × 499) end in a thin ring and catch the 4-sides loop and the `min(n, m) / 2` count.
- A 3 × 3 block keeps its centre and checks the ring of 1 student.
- Single-row and single-column blocks (1 × 7, 4 × 1, 1 × 500, 500 × 1) check a ring with no corners at all.
- `k = 0`, `k = 10^9` on a 2 × 2 block, and `k = 16` on a 4 × 6 block (a multiple of both ring lengths, 16 and 8) check that a full number of trips leaves the ring alone.
- Codes laid out as `(row · m + col) mod 100` make neighbours differ, so any card in the wrong place shows.
- `k` near `10^9` on 500 × 500 blocks catches the step-by-step simulation.

Common mistakes:

- Walking 4 sides of a ring that is 1 row or 1 column, which lists its students twice.
- Counting `min(n, m) / 2` rings and forgetting the thin middle one.
- `new[p] = old[(p + s) % L]`, which turns the rings anticlockwise.
- Using 1 value of `k mod L` for all rings, or the formula `2(h + w) - 4` for a thin ring, where it gives the wrong length.
- `(p - s) % L` without `+ L` in C++ or Java, which gives a negative index.
- Writing back into the grid while still reading the same ring from it.

Related problems in this chapter: `spiral-kth-cell` (the same 4 boundaries, used to walk to 1 cell), `layer-sums-rings` (the same rings, summed instead of turned) and `rotate-anticlockwise-in-place` (turning the whole grid by 90°, which moves every ring by a quarter of its own length).

Interview follow-ups:

- **What if odd-numbered rings turn anticlockwise?** Use `s` for even `t` and `L - s` (mod `L`) for odd `t`; the rest of the code stays.
- **What if you must use `O(1)` extra memory?** Rotate the ring in place with 3 reversals on the list of places: reverse all `L` places, then the first `s`, then the rest. The places can be computed from the index, so no list is stored.
- **How does a 90° turn of a square relate to this?** On an `n × n` block, ring `t` has side `w = n - 2t` and length `4(w - 1)`; a 90° clockwise turn moves every card `w - 1` places along its ring. So rotating the matrix is this problem with a different `s` for each ring.
- **What if there are many queries "after `k` steps, which card is at `(i, j)`?"** Find the ring of `(i, j)`, its place `p` in that ring with a formula (no list), and answer `old[(p - s + L) mod L]`, again with a formula. Each query is `O(1)`.

**Revision card:** ring `t` = top row, right column, bottom row if `top < bottom`, left column if `left < right`; `(min(n, m) + 1) / 2` rings; `s = k mod L` per ring; place `p` gets `old[(p - s + L) % L]`; `O(n · m)` whatever `k` is.

**When a huge number of steps moves things around a cycle, reduce it by the cycle length first, and when you walk a rectangle's border, check that it still has a bottom and a left side.**
