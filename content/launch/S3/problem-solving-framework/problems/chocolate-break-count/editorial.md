## Problem

**Each box holds `k` rectangular chocolate pieces. 1 break takes 1 piece and snaps it along 1 full grid line into 2 pieces. For each box, print the smallest and the largest number of breaks that turn every piece into 1 × 1 squares.**

```
Input:
2
1
2 3
3
1 1
2 2
1 4

Output:
5 5
6 6
```

The 2 × 3 piece needs 5 breaks however you break it. The second box needs 0 + 3 + 3 = 6 breaks. In both boxes the smallest and the largest number are the same.

## Understand The Problem

We use Polya's 4 steps again: **understand**, **plan**, **carry out**, **look back**. This problem is a good test of step 2, because the answer comes from trying strategies by hand and noticing something strange. But first, step 1.

In our own words: Kabir runs the prize counter at a school carnival in Kochi. Chocolate slabs come in boxes, and in each box the slab is already broken into `k` rectangular pieces, the `j`-th one with `r_j` rows and `c_j` columns of squares. For the prize jar he needs single squares. A break is: pick up 1 piece, snap it along 1 straight grid line from edge to edge, and get 2 smaller rectangles. He may not stack pieces and break them together. For every box we print 2 numbers: the fewest breaks he could need, and the most.

Break the statement into parts:

- **1 break, 1 piece.** Stacking is not allowed, so 1 break never splits 2 pieces.
- **A break goes along a full line.** The result is always 2 rectangles.
- **The box starts with `k` pieces.** Some breaking was already done before the box reached Kabir.
- **2 answers per box.** The minimum and the maximum over all ways to break.

Now the limits, which are part of understanding:

- A side `r` or `c` is up to 10^9. 1 piece can have up to 10^9 · 10^9 = 10^18 squares. That is far past the 32-bit `int` limit 2147483647, but below the 64-bit limit, about 9.22·10^18.
- The squares in 1 box add up to at most 4·10^18, so a box total also fits in 64 bits.
- Up to 10000 boxes and 40000 pieces in all. So we can spend a little time per piece, but we can never touch every square: 1 piece alone has up to 10^18 of them.

Questions about the output:

- How many lines? **1 per box**, each with the minimum, a space, and the maximum.
- Can a box need 0 breaks? Yes, when all its pieces are already 1 × 1.

> **Note:** The limits rule out a whole family of ideas before we have any idea. With 10^18 squares in 1 piece, anything that follows the breaks 1 by 1, even very fast, cannot finish.

The shape of the solution, before we know it:

```
for each box: for each piece: work out something small -> combine -> print min and max
```

## Coming Up With The Solution

Step 2 is the plan. Here Polya's advice "try small cases by hand" is the whole solution, so let's really do it.

**Example 1:** a single 2 × 3 piece → `5 5`.

**Why this example?** It is the smallest piece where we have real choices: we can break along a row line or along 1 of 2 column lines. Let's try 3 strategies and count.

- **Rows first.** Break between the 2 rows: 1 break, giving 2 pieces of 1 × 3. Each 1 × 3 needs 2 breaks. Total 1 + 2 + 2 = 5.
- **Columns first.** Break off 1 column: 1 break, giving 2 × 1 and 2 × 2. The 2 × 1 needs 1 break. The 2 × 2 needs 1 break into 2 pieces of 2 × 1, and each of those needs 1 more. Total 1 + 1 + 3 = 5.
- **Squares 1 at a time.** Break off 1 × 1 squares from the edge, 1 by 1. Count them: still 5.

3 very different plans, and all give 5. That is suspicious, and suspicious is good.

**Example 2:** a box with pieces 1 × 1, 2 × 2 and 1 × 4 → `6 6`.

**Why this example?** It has a piece that needs nothing (1 × 1), a square, and a strip. The 1 × 1 needs 0 breaks. The 2 × 2 needs 3 (1 break into 2 halves, then 1 break for each half). The 1 × 4 needs 3 (any order of the 3 lines). Total 6. Again, no choice changed anything.

**Example 3:** a single 3 × 3 piece → `8 8`.

**Why this example?** After Example 1 we want to try hard to find a difference. Plan A: cut the 3 rows apart (2 breaks), then each 1 × 3 row into squares (2 breaks each, 6 in all): 8. Plan B: cut off 1 column (1 break, leaving 3 × 1 and 3 × 2), finish the 3 × 1 (2 breaks), cut the 3 × 2 into 2 columns (1 break) and finish those (2 + 2): 1 + 2 + 1 + 4 = 8. A greedy plan that always breaks the biggest piece in the middle also ends at 8. 3 plans, 1 answer.

**Example 4:** 1 piece of 1000000000 × 1000000000 → `999999999999999999 999999999999999999`.

**Why this example?** We cannot play it by hand, and no program can play it break by break. Whatever the rule is, it must work without following the breaks. And the answer needs 64 bits.

Edge cases from step 2:

- A 1 × 1 piece: 0 breaks.
- A strip 1 × `c`: `c - 1` breaks, 1 per line between squares.
- A box where every piece is 1 × 1: the answer is `0 0`.
- Sides like 46341 or 65536: their product just passes the `int` range, and 65536 · 65536 = 2^32 even wraps to exactly 0 in 32 bits.
- Huge pieces, 4 to a box, with almost 4·10^18 squares.

### Brute force

Let's build a checker that does not believe our suspicion. For an `r × c` piece, try every possible first break: each of the `r - 1` row lines and each of the `c - 1` column lines. Each first break gives 2 smaller pieces; solve them the same way. The minimum for `r × c` is `1 +` the best sum over all first breaks, and the maximum is `1 +` the worst sum.

```
best(r, c):
    if r == 1 and c == 1: return (0, 0)
    for every first break into pieces P and Q:
        candidate = 1 + best(P) + best(Q)
    return (smallest candidate, largest candidate)
box answer = sum of best(r_j, c_j) over its pieces
```

With memory of the results (`lru_cache` in Python), this is fast enough for sides up to a few dozen. It is clearly correct: it tries every way to start, and by the same rule every way to continue. And it computes the minimum and the maximum separately, so if they ever differ, it will show it.

Let's print its table for small pieces, as `(min, max)`:

```
r\c    1       2       3       4        5
1    (0,0)   (1,1)   (2,2)   (3,3)    (4,4)
2    (1,1)   (3,3)   (5,5)   (7,7)    (9,9)
3    (2,2)   (5,5)   (8,8)   (11,11)  (14,14)
4    (3,3)   (7,7)   (11,11) (15,15)  (19,19)
```

Every minimum equals its maximum, and every value is `r · c - 1`. The experiment confirms the suspicion. Now we need a reason.

### Optimal

The observation is about the number of pieces, not about their shapes. Watch what 1 break does to the **count of pieces**: it takes 1 piece away and puts 2 back. So every break adds exactly 1 piece. No break adds 0 or 2; stacking is not allowed, so there is no other kind of break.

Now count. A box starts with `k` pieces. When Kabir is done, every square is its own piece, so the box has `S = r_1 · c_1 + ... + r_k · c_k` pieces. The count went from `k` to `S` in steps of exactly 1. So the number of breaks is `S - k`. Always. Not "at least", not "at most": exactly. That is why the minimum and the maximum are equal.

Here is a second proof, by induction, for 1 piece. Claim: an `r × c` piece always needs `r · c - 1` breaks. For 1 × 1 it needs 0, which is `1 - 1`. For a bigger piece, the first break, wherever it is, makes 2 pieces with `A` and `B` squares, where `A + B = r · c`. Both are smaller, so by the claim they need `A - 1` and `B - 1` breaks. In total `1 + (A - 1) + (B - 1) = A + B - 1 = r · c - 1`. The first break did not matter, so no choice matters.

A quantity that changes in a fixed way at every move, whatever the move, is called an **invariant** (here, "pieces minus breaks" never changes). Once you find one, the question "which order is best?" disappears.

So the answer for a box is `S - k`, printed twice. Per piece, that is `r · c - 1`, and the box answer is the sum.

```
for each box:
    need = 0
    for each piece (r, c): need = need + r * c - 1
    print need, need
```

On Example 1: 6 squares, 1 piece, 6 - 1 = 5. On Example 2: 1 + 4 + 4 = 9 squares, 3 pieces, 9 - 3 = 6. Both match.

> **Note:** When different strategies keep giving the same answer, stop looking for the best strategy and look for what never changes. Count something simple (pieces, people, coins) before and after 1 move.

**Wrong turn 1: "halving is fastest".** A natural belief is that the fastest way is to break every piece in half, then the halves in half, and so on, like a tournament. Someone then counts the rounds: about `log2 r + log2 c` per piece. **But this gives the wrong answer!** On sample 1 it prints `3 5` and `4 6`. The 2 × 3 piece takes 2 rounds of halving for the 3 columns and 1 for the 2 rows, so the program claims 3 breaks. But a round on 2 pieces is 2 breaks, because 1 break splits only 1 piece. The tournament picture counts rounds, not breaks. Our invariant shows that no strategy beats `r · c - 1`.

**Wrong turn 2: actually break it, recursively.** Another program follows the breaks: split the piece in half, count the breaks of both halves the same way, add 1. It prints the right numbers on small pieces. But it makes 1 call per break, and a 10^9 × 10^9 piece has about 10^18 breaks. Even at 10^8 calls a second, that is centuries. It runs out of time on the first big test.

**Wrong turn 3: the area in `int`.** In C++, `int r, c; long long area = r * c;` looks safe. It is not: `r * c` is made in 32 bits first, and only the wrapped value is copied. On sample 3 that program printed `-1486618625` for a box whose answer is 999999999999999999. Read `r` and `c` as `long long`, or write `1LL * r * c`.

**C++.** `long long r, c, need`. `r * c` is then a 64-bit multiply; 10^18 fits. Build the output in 1 string.

**Java.** `long r = Long.parseLong(...)`, and the same for `c`. With 2 `int`s, `r * c` would wrap exactly like in C++. Read with `BufferedReader` and `StringTokenizer`, and collect the lines in a `StringBuilder`.

**Python.** Integers are exact at any size; just read fast.

**JavaScript.** 10^18 is far past 2^53, so a `number` product would be rounded. Use `BigInt` for `r`, `c` and `need`.

## Writing The Solution

Step 3 is to carry out the plan. Write the pseudocode, then translate. A clean way to think about it is 1 small helper: `breaks_for_piece(r, c) = r · c - 1`. The box answer is the sum of the helper over its pieces. Our references put that 1 line inline, but the structure is the same.

Sanity checks before typing:

- Are `r`, `c` and `need` 64-bit before the multiplication?
- Is `need` reset to 0 at the start of every box?
- Do we read exactly `k` pieces per box, so the next box starts at the right place?
- Do we print the same number twice, with 1 space?

1 more care point is the input. The pieces of all boxes come in 1 long stream, and only the `k` before each box says where it ends. If a program reads 1 pair too few or too many, every later box is read from the wrong place, and all the remaining answers are wrong even though the formula is right. Reading all tokens and walking with 1 position counter, as our Python code does, keeps this simple.

[[code-tabs]]

The C++ code reads `q`, then for each box reads `k` and `k` pairs into `long long`, adds `r * c - 1` for each, and appends 1 line. Java does the same with `long` and a `StringBuilder`. Python reads all tokens at once and walks through them with a position `pos`.

## Testing / Reflection

Step 4 is to look back. First, let's watch the code on sample 1.

[[visual:breaks-dry-run]]

Box 1 has 1 piece, 2 × 3: 6 squares, so 5 breaks, and the box prints `5 5`. Box 2 starts again from 0. The 1 × 1 piece adds 0. The 2 × 2 piece adds 3, so the total is 3. The 1 × 4 piece adds 3 more: 6. The box prints `6 6`.

Edge cases from step 2, by hand:

- `1 × 1`: `1 · 1 - 1 = 0`. A box of only such pieces prints `0 0`.
- `1 × 7`: `7 - 1 = 6`, 1 per line between squares.
- 4 pieces of 10^9 × 10^9: `4 · 10^18 - 4 = 3999999999999999996`. It fits in 64 bits.
- `65536 × 65536`: `4294967295` breaks. With `int` sides, the area wraps to 0 and the program would print -1.

Notice that samples 1 and 2 would not catch the `int` area: their sides are tiny and every product fits. Only sample 3 does. That is why the edge cases from step 2 matter: each one was chosen to break 1 specific wrong idea.

Now the stress test. We compare the fast program with the brute force, which tries every first break and computes the minimum and the maximum on its own:

```
for i in $(seq 1 300); do
  echo "$i 4 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Each test has 4 boxes of 1 to 4 pieces with sides up to 7. All 300 agreed. The halving program failed on the first seed.

> **Note:** Here the brute force did more than check the code. Its table of `(min, max)` showed us the invariant before we proved it. Running a slow, honest program on small inputs is a real way to discover an idea, not only to test one.

**Time complexity:** O(total number of pieces). Each piece is 1 multiplication.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **Every move changes the count by exactly 1.** Then the number of moves is fixed: end count minus start count.
- **"Minimum and maximum" can be a trick question.** If they are equal, the problem is a counting problem in disguise.
- **The pieces already separated are a free head start.** Each one saves exactly 1 break compared with a whole slab of the same squares.

How we tested it:

- The brute force, which never assumes the answer is fixed, checked every small test.
- Tests with sides near 10^9 catch an `int` area and stop any break-by-break program.
- Tests with sides 46341 and 65536 sit just past the `int` range.
- Thin strips, 1 × 1 boxes and boxes with many pieces check the counting.

Common mistakes:

- Counting rounds of halving instead of breaks.
- Following the breaks one by one.
- `int` sides with a `long long` area.
- Forgetting to reset `need` for each box.

Related problems in this chapter: `handshake-count` (count the pairs with a formula instead of listing them) and `equalise-by-increments` (look at what 1 move changes, not at the whole state).

Interview follow-ups:

- **What if Kabir may stack pieces and break a stack with 1 break?** Now the halving idea becomes the right one: a stack is split all at once, so 1 break can double the number of pieces, and the answer drops to roughly `log2(r · c)` breaks. Stacking breaks the invariant, because 1 break can now add many pieces.
- **What if he wants pieces of 1 × 2 instead of single squares?** If every piece has an even side, so that it can be cut into 1 × 2 pieces, the same counting gives `r · c / 2 - 1` breaks per piece: start 1 piece, end `r · c / 2` pieces.
- **What if a break may also split a piece into 3 at once, along 2 parallel lines?** Then a move adds 1 or 2 pieces, the count is no longer fixed, and the minimum and maximum really differ.

**Revision card:** 1 break turns 1 piece into 2, so it adds exactly 1 piece. A box with `k` pieces and `S` squares always needs `S − k` breaks: minimum = maximum. Per piece `r · c − 1`, area in 64 bits, never follow the breaks.

**When every move changes a count by exactly 1, the number of moves is fixed: count the start, count the end, and subtract.**
