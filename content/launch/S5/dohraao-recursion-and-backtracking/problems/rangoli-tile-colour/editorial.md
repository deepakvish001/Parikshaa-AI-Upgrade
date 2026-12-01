## Problem

**The level-0 pattern is one dark tile. The level-`k` pattern is four level-`(k − 1)` patterns in a square, and the bottom-right one has its colours swapped. For each question `(k, r, c)`, print the colour of the tile in row `r`, column `c`, without building the pattern.**

```text
Input    Output
3        L
2 4 3    D
1 1 2    D
2 3 2
```

In the level-2 pattern, row 4 is `D L L D`, so column 3 is `L`. Row 1 of level 1 is `D D`, so column 2 is `D`. Row 3 of level 2 is `D D L L`, so column 2 is `D`.

## Understand The Problem

Let's not jump to code. This is a revision problem, so first let's ask which tool from the module it needs. The pattern of level `k` is **made of smaller copies of itself**. That is the signal for the leap of faith: solve the problem for level `k` by trusting the answer for level `k − 1`.

> **Note:** In an interview, ask your questions before you write code. Here three questions decide everything: "are rows and columns counted from 0 or from 1?", "which quarter is swapped?" and "how big can `r` and `c` get?"

Let's break the statement into its **key parts**:

- The level-`k` pattern has **`2^k` rows and `2^k` columns**.
- It is cut into **four quarters**, each a level-`(k − 1)` pattern of `2^(k − 1)` rows and columns.
- Three quarters are **plain copies**. Only the **bottom-right** one is **swapped**.
- Rows and columns are counted **from 1**.
- `k` goes up to **60**, so a side can be `2^60`. **We cannot build the pattern.**
- There are up to **`10^4` questions**, each with its own `k`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
char tileColour(int k, long long r, long long c) {
    // level 0: one dark tile
    // half = 2^(k - 1), the side of a quarter
    // find the quarter of (r, c), and the position inside it
    // ask the smaller pattern, and swap the colour if it is the bottom-right quarter
}
```

We don't know every line yet. But we know the function takes a level and a position and returns one letter.

### Questions about the input

- Can `k` be 0? **Yes.** Then the pattern is one tile, so `r = c = 1`, and the answer is `D`.
- How big is `k`? **Up to 60.**
- How big are `r` and `c`? **Up to `2^60`**, which is `1152921504606846976`. That needs **64 bits**.
- Is the position always inside the pattern? **Yes**, `1 ≤ r, c ≤ 2^k`.
- How many questions? **Up to `10^4`.**

### Questions about the output

- What do we print? **One letter per question**, `D` or `L`, on its own line.
- Can the answer depend on other questions? **No.** Each question is separate.

> **Note:** The answer is a single letter, but the numbers on the way are huge. The middle line of a level-60 pattern is at `2^59`. Always ask how big every value in your code gets, not only the input and the output.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at the level-3 pattern, with the four quarters marked:

```text
         c: 1 2 3 4 | 5 6 7 8
r = 1       D D D D | D D D D
r = 2       D L D L | D L D L
r = 3       D D L L | D D L L
r = 4       D L L D | D L L D
            --------+--------
r = 5       D D D D | L L L L
r = 6       D L D L | L D L D
r = 7       D D L L | L L D D
r = 8       D L L D | L D D L
```

The top-left, top-right and bottom-left quarters are each the level-2 pattern. The bottom-right quarter is the level-2 pattern with `D` and `L` swapped. Let's try three questions on it.

```text
k = 3, r = 2, c = 7   ->  top-right quarter, position (2, 3) of level 2   ->  D
```

**Why this example?** The tile is in a plain copy, but the column is in the second half. Column 7 of level 3 is column `7 − 4 = 3` of the copy. Row 2 stays row 2. The colour is the same as in the copy.

```text
k = 3, r = 6, c = 7   ->  bottom-right quarter, position (2, 3) of level 2 is D, swapped   ->  L
```

**Why this example?** Same position inside the quarter as the first example, but now in the swapped quarter. Both the row and the column move by 4, and the colour turns over.

```text
k = 1, r = 1, c = 1   ->  top-left quarter, position (1, 1) of level 0   ->  D
```

**Why this example?** It is the smallest step: one more call reaches level 0. It shows that level 0 is the only base case we need: a level-1 question always goes one step down to the single dark tile.

Some observations:

- A tile of level `k` is in **exactly one** quarter. So each call makes **one** call, not four.
- The quarter of a tile depends only on **two yes/no answers**: is `r` in the bottom half (`r > half`), and is `c` in the right half (`c > half`)?
- Inside its quarter, the position is **`r − half`** if the row is in the bottom half, else `r`; the same for `c`.
- The colour is swapped **only when both answers are yes**.
- Every call lowers `k` by one. After at most `k` calls we reach level 0. So the search always ends.

### Brute force

The most direct idea is to build the whole pattern from the rule and read the tile:

```python
def build(k):
    if k == 0:
        return [["D"]]
    small = build(k - 1)
    swapped = [["L" if x == "D" else "D" for x in row] for row in small]
    top = [row + row for row in small]
    bottom = [small[i] + swapped[i] for i in range(len(small))]
    return top + bottom
```

Then the answer is `build(k)[r - 1][c - 1]`, because Python lists start at index 0 and our rows start at 1.

It is correct, and it is a good way to check small cases. But look at the size:

```text
k     tiles in the pattern
5     1024
10    1048576
20    1099511627776
60    about 1.3 * 10^36
```

At `k = 10` the grid already has a million tiles. At `k = 20` it needs about a trillion: no computer holds that. The time and the space are both `O(4^k)`. We need the colour of one tile without writing down the others.

### Optimal

Let's use the **leap of faith**. Assume `tileColour(k − 1, r', c')` already returns the right colour for any tile of the level-`(k − 1)` pattern. We don't ask how. We only decide which quarter `(r, c)` is in, where it sits inside that quarter, and whether the quarter is swapped.

Let `half = 2^(k − 1)`. Then:

- **`k == 0`:** the pattern is one dark tile. Return **`D`**. This is the base case.
- **Otherwise:** `nr = r − half` if `r > half`, else `r`. `nc = c − half` if `c > half`, else `c`. Ask `inner = tileColour(k − 1, nr, nc)`.
- **If `r > half` and `c > half`:** the tile is in the swapped quarter. Return the **other** colour of `inner`.
- **Otherwise:** return **`inner`** unchanged.

```python
def tile_colour(k, r, c):
    if k == 0:
        return "D"
    half = 1 << (k - 1)
    flip = r > half and c > half
    nr = r - half if r > half else r
    nc = c - half if c > half else c
    inner = tile_colour(k - 1, nr, nc)
    if flip:
        return "L" if inner == "D" else "D"
    return inner
```

Is the leap safe? The new position must be a real tile of the level-`(k − 1)` pattern. If `r ≤ half`, then `1 ≤ r ≤ 2^(k − 1)`, fine. If `r > half`, then `half + 1 ≤ r ≤ 2^k`, so `1 ≤ r − half ≤ 2^(k − 1)`, fine too. The same holds for `c`. The smaller call gets a valid question, so by faith it gives the right colour, and our answer is right too.

Now let's draw the recursion tree for the first question of the sample, `k = 2, r = 4, c = 3`. Each call makes **one** call, so the tree is a single path:

```text
tileColour(2, 4, 3)      half 2, 4 > 2 and 3 > 2: bottom-right, swap; ask (1, 2, 1)
  tileColour(1, 2, 1)    half 1, 2 > 1 but 1 <= 1: bottom-left, no swap; ask (0, 1, 1)
    tileColour(0, 1, 1)  base case: returns D
  tileColour(1, 2, 1)    no swap: returns D
tileColour(2, 4, 3)      swap D: returns L
```

Let's also list the stack frames step by step, from the bottom frame to the top one. This is what the computer really keeps in memory:

```text
step 1  [tc(2,4,3)]                          half 2: bottom-right, ask (1, 2, 1)
step 2  [tc(2,4,3), tc(1,2,1)]               half 1: bottom-left, ask (0, 1, 1)
step 3  [tc(2,4,3), tc(1,2,1), tc(0,1,1)]    base case: D
step 4  [tc(2,4,3), tc(1,2,1)]               inner D, no swap: returns D
step 5  [tc(2,4,3)]                          inner D, swap: returns L
```

Check it against the picture: row 4 of level 2 is `D L L D`, and column 3 is `L`. The second question, `(1, 1, 2)`, goes to the top-right quarter of level 1 and then to level 0: no swap anywhere, so `D`. The third, `(2, 3, 2)`, goes bottom-left (no swap), then top-right (no swap), then the base: `D`. So the printed lines are `L`, `D` and `D`.

> **Note:** time = calls × work per call. The pattern has `4^k` tiles, but we make only `k + 1` calls, each `O(1)`. At every step we throw away three quarters of the pattern. That is why it is so fast.

Let's do one more hand run on the deepest case, the bottom-right corner of level 60, `r = c = 2^60`. It is in the bottom-right quarter at every level:

```text
tileColour(60, 2^60, 2^60)  ->  swap, ask (59, 2^59, 2^59)
tileColour(59, 2^59, 2^59)  ->  swap, ask (58, 2^58, 2^58)
...
tileColour(1, 2, 2)         ->  swap, ask (0, 1, 1)
tileColour(0, 1, 1)         ->  D
```

61 frames, the most this problem allows. On the way back up, the colour is swapped 60 times. An even number of swaps gives back `D`. The same reason makes the corner `(4, 16, 16)` of the second sample `D`. A frame here holds a few numbers, so 61 frames are nothing for any stack: we don't need a big-stack thread or a loop.

Let's also hand run the first question of the second sample, `(3, 6, 7)`, because it mixes all three kinds of quarter. We write the level, the position, the quarter and what the frame will do with the answer:

```text
level  r  c  half  quarter        position inside  on the way back
3      6  7  4     bottom-right   (2, 3)           swap
2      2  3  2     top-right      (2, 1)           keep
1      2  1  1     bottom-left    (1, 1)           keep
0      1  1  -     base case      -                D
```

Now read the last column from the bottom up: `D`, keep, keep, swap. One swap in total, so the answer is `L`. Look at the picture of level 3 above: row 6, column 7 is `L`. Writing such a table takes a minute, and it is the fastest way to find a wrong subtraction in your own code.

The last question of that sample, `(10, 1000, 999)`, makes 11 calls and swaps 7 times, so it is `L`. Our hidden tests also ask about levels 31, 32 and 33, whose middle lines sit around `2^32`, just past what 32 bits can hold. Code with an `int` shift picks the wrong quarter there at the very first call.

Now the wrong turns. There are four, and each one is a mistake learners really make.

**Wrong turn 1: forgetting the swap.** Someone sees "four copies" and moves `(r, c)` into the quarter but never swaps. Every call then passes the answer up unchanged, and the base case says `D`. So every answer is `D`. The first sample already catches it: `(2, 4, 3)` must be `L`. **Lesson: a self-similar rule is "copies plus a change". Write the change down as its own line.**

**Wrong turn 2: swapping in the wrong quarters.** Someone writes `r > half || c > half`. Then the top-right and bottom-left quarters are swapped too. Try `(1, 1, 2)`: the tile is in the top-right quarter, and this code says `L`, but row 1 is all `D`. **Lesson: before you code a condition, point at each of the four quarters in the picture and say "swap" or "no swap" out loud.**

**Wrong turn 3: the middle line on the wrong side.** Someone writes `r >= half` for "in the bottom half". Row `half` is the **last row of the top half**, not the first of the bottom half. It moves to row `half − half = 0`, which does not exist. In the level-1 pattern this code turns `(1, 1)` into `L`. **Lesson: test the mapping on the first row of the bottom half, `r = half + 1`. It must become row 1.**

**Wrong turn 4: the shift in 32 bits.** `1 << (k - 1)` looks right, and for small `k` it is. But in C++ and Java the literal `1` is an `int`, so the shift happens in 32 bits **before** the value goes into your 64-bit variable. In Java, `1 << 31` is `-2147483648`, and `1 << 32` is `1` again, because Java uses only the last 5 bits of the shift count. In C++ a shift by 32 or more is undefined behaviour. Writing `long half = 1 << (k - 1);` does not help, because the damage is done on the right side. **Lesson: make the 1 itself 64-bit: `1LL << (k - 1)` in C++ and C, `1L << (k - 1)` in Java.** Python integers have no size limit, and in JavaScript we use `BigInt`, because a normal `Number` is exact only up to `2^53`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `half` computed in **64 bits**? Yes, `1LL << (k - 1)` / `1L << (k - 1)`.
- Are `r` and `c` read as **64-bit** numbers? Yes, `long long` / `long`, and `BigInt` in JavaScript.
- Is the swap only for the **bottom-right** quarter? Yes, `r > half && c > half`.
- Does row `half + 1` map to **row 1**? Yes, `r − half`.
- Does `k = 0` return `D` before computing `half`? Yes. `1 << -1` would be a bug.
- Is the depth safe? At most 61 frames.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step. Look at how `k`, `r` and `c` shrink on the way down, and how the colour comes back up, swapped or not.

[[visual:rangoli-tile-dry-run]]

### What is the time complexity?

Each question makes `k + 1` calls of `O(1)` work, so `O(k)`. For all questions the time complexity is `O(t · k)`: at most `10^4 · 61`, about `6 · 10^5` calls. The brute force is `O(4^k)` per question.

### What is the space complexity?

The stack holds at most `k + 1` frames, so `O(k)`, at most 61. No grid is ever built.

### Interesting observations

- The level-`k` pattern is the **top-left corner of every bigger pattern**, because the top-left quarter is a plain copy. So the colour of `(r, c)` does not depend on `k` at all, as long as the tile exists. Our brute force uses this: it builds only the largest level it needs.
- The answer is `L` exactly when the number of swaps on the path is odd. A swap happens at a level when `r` and `c` are both in the second half there. In binary, that means `r − 1` and `c − 1` both have a 1 bit at that place. So the answer is **`L` when `(r − 1) & (c − 1)` has an odd number of 1 bits**. For `(6, 7)`: `5 & 6 = 101 & 110 = 100`, one bit, so `L`. This is a nice check of your recursion, but the recursion is the idea this chapter wants.
- Each call makes at most one call, so the recursion turns into a loop easily: keep `k`, `r`, `c` and a swap counter, and go down level by level.
- The bottom-right corner `(2^k, 2^k)` is `D` for even `k` and `L` for odd `k`: it swaps at every level.

### How to test it yourself

Build the level-10 pattern with the brute force. It has about a million tiles and takes a second. Compare `tileColour(k, r, c)` with the grid for every `k` up to 10 and many random tiles. This finds wrong turns 1, 2 and 3. It does **not** find the 32-bit shift, because that breaks only for `k > 31`, where the brute force cannot go. For that one, use the bit rule from the observations as a second judge: compare against it for random tiles of levels 30 to 60.

### Common mistakes

- No swap at all, or a swap in the wrong quarters.
- `r >= half` instead of `r > half`.
- `1 << (k - 1)` with an `int` 1: wrong for `k > 31`.
- Computing `half` before checking `k == 0`.
- Reading `r` and `c` into an `int`, or into a JavaScript `Number`.
- Trying to build the pattern for large `k`.

### Edge cases our tests check

`k = 0`; every tile of levels 1, 2 and 3; the rows and columns around the middle line of level 10; the first row and the first column, which are all `D`; the bottom-right corners, which swap at every level; levels 31, 32 and 33, where a 32-bit shift first breaks; tiles of level 60 at the corners and the middle; and `10^4` questions in one test.

### Interview follow-ups

- "How many `L` tiles are in the level-`k` pattern?" Three copies plus a swapped copy: `L(k) = 3 · L(k − 1) + (4^(k − 1) − L(k − 1))`. Solve it with the same leap of faith.
- "What if a different quarter is swapped, or two quarters?" Only the swap condition changes; the moving of `(r, c)` stays the same.
- "Write it without recursion." Use the loop from the observations.
- "Count the `D` tiles in row `r` of level `k`." A row in the top half is two plain copies of a smaller row, so the count doubles. A row in the bottom half is one plain copy and one swapped copy, so it has exactly `2^(k − 1)` dark tiles. Try to prove that second claim yourself with the leap of faith.

**Reflection: when a picture is built from smaller copies of itself, find the one copy that holds your tile, carry the change that copy adds, and trust the smaller call. You never need the whole picture, only the path through it.**
