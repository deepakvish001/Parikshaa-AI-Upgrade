## Problem

**An `n` by `m` camp (up to `10^9` by `10^9`) is numbered 1, 2, 3, ... in a clockwise spiral that starts at the top-left tent. Answer `q` questions: for a row `r` and a column `c`, print the number on that tent.**

```
Input:
3 4 4
1 1
2 3
3 2
2 1

Output:
1
12
8
10
```

The camp is:

```
1  2  3  4
10 11 12 5
9  8  7  6
```

The outer ring holds 1 to 10, so `(3, 2)` on its bottom row is 8 and `(2, 1)` on its left side is 10. What is left inside is the single row `11 12`, so `(2, 3)` is 12.

## Understand The Problem

Let's not jump to code. If the camp were small, we could fill it exactly as the lesson's spiral walk does, with 4 boundaries `top`, `bottom`, `left` and `right`, and then read the answers. But `n` and `m` go up to `10^9`, so the camp has up to `10^18` tents. We cannot store them, and we cannot even walk past them. **We need a formula: from `(r, c)` straight to its number.**

The spiral has a structure that makes this possible. It goes around the outer border once, then around the border of what is left, and so on, like peeling an onion. Call the outer border **ring 0**, the next one **ring 1**, and so on. Here is a 5 by 6 camp, first with its numbers and then with the ring of each tent:

```
1  2  3  4  5  6
18 19 20 21 22 7
17 28 29 30 23 8
16 27 26 25 24 9
15 14 13 12 11 10
```

| ring | c=1 | c=2 | c=3 | c=4 | c=5 | c=6 |
|---|---|---|---|---|---|---|
| r=1 | 0 | 0 | 0 | 0 | 0 | 0 |
| r=2 | 0 | 1 | 1 | 1 | 1 | 0 |
| r=3 | 0 | 1 | 2 | 2 | 1 | 0 |
| r=4 | 0 | 1 | 1 | 1 | 1 | 0 |
| r=5 | 0 | 0 | 0 | 0 | 0 | 0 |

Ring 0 holds 1 to 18, ring 1 holds 19 to 28, and ring 2, a single row of 2 tents, holds 29 and 30. **Every ring is numbered completely before the next one starts.** So the number of a tent is "how many tents are on the rings outside it" plus "how far along its own ring it is", plus 1.

> **Note:** The ring of a tent is simply its distance to the nearest edge of the camp. The tent `(3, 3)` above is 2 rows below the top edge, 2 rows above the bottom edge, 2 columns from the left edge and 3 from the right edge, so it is on ring `min(2, 2, 2, 3) = 2`.

The shape of the solution, before we know it:

```
read n, m, q -> for each (r, c): ring d -> tents before ring d -> offset on ring d -> print the sum + 1
```

### Questions about the input

- How big is the camp? **Up to `10^9` rows and `10^9` columns.** Either can also be 1.
- How many questions? **Up to `3 · 10^4`.** Each one is a real tent: `1 ≤ r ≤ n` and `1 ≤ c ≤ m`.
- Can the same tent be asked twice? **Yes.** Each copy gets its own line.

### Questions about the output

- How big can an answer be? **Up to `n · m = 10^18`.** An `int` holds only up to `2,147,483,647`, about `2 · 10^9`. A signed 64-bit integer holds up to about `9.2 · 10^18`, so **every answer and every step of the formula must be 64-bit:** `long long` in C++, `long` in Java. Even a single offset on the outer ring, up to about `4 · 10^9`, does not fit in an `int`.
- Is there 1 answer per question? **Yes,** every tent has exactly 1 number.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few questions by hand.

**Example 1:** Sample 1, the 3 by 4 camp, questions `(1, 1), (2, 3), (3, 2), (2, 1)` → `1, 12, 8, 10`.

**Why this example?** It has a tent on each of 3 different sides of ring 0 (top, bottom and left), and an inner ring that is a single row. A formula that assumes every ring has 4 real sides fails on such a ring.

**Example 2:** the 5 by 3 camp, questions `(3, 2), (4, 2), (2, 2), (5, 1)` → `14, 15, 13, 9`.

```
1  2  3
12 13 4
11 14 5
10 15 6
9  8  7
```

**Why this example?** Ring 1 here is a single column of 3 tents, numbered 13, 14, 15 from the top down. Its tents are on the left edge and on the right edge of the ring at the same time, which is exactly where the order of the 4 cases matters.

**Example 3:** the `10^9` by `10^9` camp, questions `(1, 1)`, `(10^9, 1)`, `(500000000, 500000000)`, `(500000001, 500000000)` → `1`, `2999999998`, `999999999999999997`, `1000000000000000000`.

**Why this example?** It is the largest camp. The answers pass `2^31 - 1` and reach `10^18`, so any `int` on the way breaks them. The centre of an even square is a ring of 2 by 2 tents, and the last tent of the whole spiral, `10^18`, is its bottom-left tent.

**Example 4:** a 1 by 5 camp, any question `(1, c)` → `c`.

**Why this example?** With 1 row the spiral is just the row, from left to right. The whole camp is a single ring of height 1, the smallest kind of "ring that is a single row".

Let's start from the first question and answer Example 1 by hand.

- `(1, 1)`: distances to the 4 edges are `0, 0, 2, 3`, so the ring is 0. No tents come before ring 0. The tent is the first one on the top side, offset 0. Number `0 + 0 + 1 = 1`.
- `(2, 3)`: distances `1, 2, 1, 1`, ring 1. Ring 0 has `4 + 2 + 3 + 1 = 10` tents (top row 4, right column 2 more, bottom row 3 more, left column 1 more), so ring 1 starts at 11. Ring 1 is 1 row by 2 columns; `(2, 3)` is its second tent, offset 1. Number `10 + 1 + 1 = 12`.
- `(3, 2)`: ring 0. Walk ring 0: the top side has offsets 0 to 3, the right side 4 and 5, then the bottom row from the right: `(3, 4)` is 5, `(3, 3)` is 6, `(3, 2)` is 7. Number `0 + 7 + 1 = 8`.
- `(2, 1)`: ring 0, on the left side going up. After the bottom row ends at `(3, 1)` with offset 8, `(2, 1)` has offset 9. Number 10.

Observations:

- **The ring is a distance.** `d = min(r - 1, c - 1, n - r, m - c)`: rows above, columns to the left, rows below, columns to the right.
- **Ring `d` is a smaller camp.** It spans rows `d + 1` to `n - d` and columns `d + 1` to `m - d`: `h = n - 2d` rows and `w = m - 2d` columns.
- **The tents before ring `d` are a frame.** They are the whole camp minus the inner block of `h` by `w` tents: `n · m - (n - 2d)(m - 2d)`.
- **The offset needs 4 cases,** one per side of the ring, and each is a short formula in `h`, `w` and the position inside the ring.

**A wrong turn first.** Ring 0 has `2n + 2m - 4` tents (2 rows of `m`, 2 columns of `n`, minus the 4 corners counted twice). It is tempting to say "`d` rings, each of `2(n + m) - 4` tents" and use `d · (2(n + m) - 4)` as the count before ring `d`. On the 7 by 7 camp, the centre `(4, 4)` is on ring 3, and this gives `3 · 24 = 72` tents before it, so the answer 73. **But this gives the wrong answer!** The camp has only 49 tents, and the centre is the last one, 49. Each ring is 2 rows and 2 columns smaller than the one outside it, so it has 8 tents fewer: 24, 16, 8, and the true count is `24 + 16 + 8 = 48`. The formula is right for ring 1 by luck, because only ring 0 comes before it. **Lesson: when you add up rings, write the size of ring `k` with `k` in it, `2(n - 2k) + 2(m - 2k) - 4`, before you add.**

**A second wrong turn.** Someone writes the 4 sides in the order top, left, bottom, right, with tests like `rr == 1`, then `cc == 1`, then `rr == h`, else right. On a normal ring that works: each corner gets the same offset from both sides it touches. On Example 2, `(3, 2)` is on ring 1, which is 3 tall and 1 wide. Inside the ring it is at `rr = 2, cc = 1`. The test `cc == 1` fires, and the left-side formula counts from the bottom up: offset `2(w - 1) + (h - 1) + (h - rr) = 0 + 2 + 1 = 3`, number `12 + 3 + 1 = 16`. **But this gives the wrong answer!** The answer is 14. On a ring 1 column wide, the left side and the right side are the same column, and the spiral goes down it, not up. **Lesson: on a ring 1 tent wide or 1 tent tall, 2 sides fall on the same tents. Order the checks the way the spiral walks: top, right, bottom, left.**

### Brute force

The plainest way follows the spiral: for each question, walk the spiral with the 4 boundaries and count tents until you reach `(r, c)`.

```
for each question (r, c):
    top = 1, bottom = n, left = 1, right = m, num = 0
    repeat:
        walk the top row from left to right: num += 1 at each tent, stop at (r, c)
        top += 1
        walk the right column from top to bottom ... right -= 1
        if top <= bottom: walk the bottom row from right to left ... bottom -= 1
        if left <= right: walk the left column from bottom to top ... left += 1
    print num
```

It is clearly correct: it is the definition of the numbering, done tent by tent. The checks `top <= bottom` and `left <= right` stop the walk from going back over a row or column that was already used, which is what makes single-row and single-column rings come out right.

How slow is it? A question about a tent with number `k` takes about `k` steps. In a 10^4 by 10^4 camp a random tent has a number around `5 · 10^7` on average, and there are up to `3 · 10^4` questions: about `1.5 · 10^12` steps. In a 10^9 by 10^9 camp a single question near the centre takes `10^18` steps. Our C++ version runs for more than 10 seconds on every large test, against a 1 second limit.

**A smarter walk, still too slow.** Instead of walking tent by tent, skip whole rings: while `(r, c)` is not on the current ring, add the ring's size and shrink the 4 boundaries. That is O(d) per question, at most `5 · 10^8` rings in a `10^9` by `10^9` camp. Times `3 · 10^4` questions it is still about `10^13` steps. The rings have to be skipped all at once.

Where is the waste? The walk counts tents one by one although their count has a formula. The ring of a tent is a distance, the tents before a ring form a frame of known size, and the position on a ring is a few subtractions. Nothing needs to be walked.

### Optimal

Do the 3 steps with formulas.

**Step 1: the ring.** `d = min(r - 1, c - 1, n - r, m - c)`.

**Step 2: the tents before ring `d`.** Rings 0 to `d - 1` together are the camp minus the inner `(n - 2d)` by `(m - 2d)` block:

```
before = n·m - (n - 2d)(m - 2d) = 2d(n + m) - 4d²
```

Both forms are equal (expand the product). We can check it by adding the rings too: ring `k` has `2(n - 2k) + 2(m - 2k) - 4 = 2(n + m) - 4 - 8k` tents, and adding that for `k = 0` to `d - 1` gives `d(2(n + m) - 4) - 8 · d(d - 1)/2 = 2d(n + m) - 4d²`. On the 5 by 6 camp, `before` for ring 1 is `2 · 11 - 4 = 18` and for ring 2 it is `4 · 11 - 16 = 28`, matching the picture: ring 1 starts at 19 and ring 2 at 29.

**Step 3: the offset on ring `d`.** Let `h = n - 2d`, `w = m - 2d`, and let `rr = r - d`, `cc = c - d` be the position inside the ring, counted from 1. Walk the 4 sides in spiral order:

- **Top side** (`rr == 1`), left to right: `off = cc - 1`.
- **Right side** (`cc == w`), top to bottom: `off = (w - 1) + (rr - 1)`.
- **Bottom side** (`rr == h`), right to left: `off = (w - 1) + (h - 1) + (w - cc)`.
- **Left side** (everything else), bottom to top: `off = 2(w - 1) + (h - 1) + (h - rr)`.

The answer is `before + off + 1`.

Let's walk Example 2, `(3, 2)` in the 5 by 3 camp. `d = min(2, 1, 2, 1) = 1`. `before = 2 · 1 · 8 - 4 = 12`. The ring is `h = 3` by `w = 1`, and `rr = 2`, `cc = 1`. Not the top side. `cc == w`, so the right side: `off = 0 + 1 = 1`. Number `12 + 1 + 1 = 14`. Correct, because the right side came first.

And the largest one, `(500000001, 500000000)` in the `10^9` camp: `d = min(500000000, 499999999, 499999999, 500000000) = 499999999`. `before = 4d(10^9 - d) = 4 · 499999999 · 500000001 = 10^18 - 4`. The ring is 2 by 2, `rr = 2`, `cc = 1`: not the top, not the right side (`w = 2`), but the bottom side: `off = 1 + 1 + 1 = 3`. Number `10^18 - 4 + 3 + 1 = 10^18`.

> **Note:** Do the corners agree? The top-right corner `(1, w)` is on the top side with `off = w - 1` and on the right side with `off = (w - 1) + 0`: the same. The bottom-right corner gets `(w - 1) + (h - 1)` from both the right and the bottom formulas, and the bottom-left corner gets `2(w - 1) + (h - 1)` from both the bottom and the left formulas. Only the top-left corner `(1, 1)` must be the top side, because the left formula would give the full ring length instead of 0. So the order is free on the corners, except that top must come before left.

**C++.**

```cpp
long long d = min({r - 1, c - 1, n - r, m - c});
long long before = 2 * d * (n + m) - 4 * d * d;
long long h = n - 2 * d, w = m - 2 * d;
long long rr = r - d, cc = c - d;
long long off;
if (rr == 1) off = cc - 1;
else if (cc == w) off = (w - 1) + (rr - 1);
else if (rr == h) off = (w - 1) + (h - 1) + (w - cc);
else off = 2 * (w - 1) + (h - 1) + (h - rr);
long long ans = before + off + 1;
```

`n`, `m`, `r` and `c` are read as `long long`, so every product is done in 64 bits. `min({...})` with braces takes the minimum of a list. The largest middle value is `2 · d · (n + m)`, about `2 · 10^18`, which still fits below `9.2 · 10^18`.

**Java.**

```java
long d = Math.min(Math.min(r - 1, c - 1), Math.min(n - r, m - c));
long before = 2 * d * (n + m) - 4 * d * d;
long h = n - 2 * d, w = m - 2 * d;
long rr = r - d, cc = c - d;
long off;
if (rr == 1) off = cc - 1;
else if (cc == w) off = (w - 1) + (rr - 1);
else if (rr == h) off = (w - 1) + (h - 1) + (w - cc);
else off = 2 * (w - 1) + (h - 1) + (h - rr);
long ans = before + off + 1;
```

In Java, `long before = 2 * d * (n + m)` is only safe because `d`, `n` and `m` are already `long`. If they were `int`, the right side would be computed in `int` and wrap around first, and only the wrong result would be widened to `long`. The same happens to the offset: with `n = m = 10^9`, the tent `(10^9, 1)` has the offset `3 · 10^9 - 3`, and a version with `int` prints `-1294967298` instead of `2999999998`. Nothing crashes, and nothing warns.

**Why is it correct?** The spiral numbers ring 0 completely, then ring 1, and so on, because after each full lap the 4 boundaries have each moved in by 1. So the tents numbered before `(r, c)` are all the tents of rings 0 to `d - 1`, which is the frame `n · m - h · w`, plus the tents of ring `d` that come before `(r, c)` on its lap. Ring `d` is walked like the border of an `h` by `w` camp: top row left to right (`w` tents), then right column down (`h - 1` more), then bottom row right to left (`w - 1` more, if `h > 1`), then left column up (`h - 2` more, if `w > 1`). The 4 formulas count exactly the tents before `(r, c)` on that walk. When `h = 1` every tent passes the top test, and when `w = 1` every tent below the first passes the right-side test, so the bottom and left formulas, which assume a real bottom row and a real left column, are never used on those rings.

**Complexity boxes.** The walk is O(n · m) per question. Can we be faster than O(1) per question? No: we must at least read the question and print the answer. O(1) per question is what the formula gives, so O(q) in all, and it does not depend on the size of the camp at all.

## Writing The Solution

The formula is 10 lines. Sanity checks first:

- Is `d` the minimum of all 4 distances, `r - 1, c - 1, n - r, m - c`, with 1-based `r` and `c`?
- Is `before` computed with `n + m`, not `n · m`, and with `- 4d²`?
- Are `h` and `w` the size of ring `d`, `n - 2d` and `m - 2d`, not of the whole camp?
- Are `rr` and `cc` 1-based inside the ring, `r - d` and `c - d`?
- Is the order of checks top, right, bottom, left?
- Is every variable 64-bit, including `n`, `m`, `r`, `c` when they are read?
- Is the answer `before + off + 1`, with the `+ 1` because numbering starts at 1?

**About the input size.** `3 · 10^4` questions of 2 numbers up to `10^9` is about 660 KB of input. That is small for C++ with `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and for Java with the `In` class; Java reads `n`, `m`, `r`, `c` with `nextLong()`. The output is up to `3 · 10^4` lines of up to 19 digits, collected in 1 string.

**Test it against the brute force.** The formula has 4 cases and 2 kinds of thin rings, so a stress test is worth more than any amount of staring. Fill every camp with `n` and `m` from 1 to 30 by the spiral walk, then ask the formula about every single tent and compare. That checks every ring of every shape, including all rings of height 1 and width 1. It finds the "left before right" order on the first camp with `m` odd and `n ≥ m + 2`, and the "same ring size" count on the first camp with a ring 2 or deeper. It cannot find `int` overflow; for that the hidden tests use camps of `10^9` by `10^9`.

[[code-tabs]]

The C++ and Java code match line by line: read `n`, `m`, `q`, then for each question compute `d`, `before`, `h`, `w`, `rr`, `cc`, the offset and the answer. Python's integers never overflow, so its version is the same formula with no type worries. The C version uses `long long` and `%lld`. JavaScript's `Number` holds whole numbers exactly only up to about `9 · 10^15`, below our `10^18`, so the JavaScript version does all the arithmetic with `BigInt` (the `n` suffix: `2n * d * (n + m)`).

## Testing / Reflection

Let's run the code on Sample 1. For each question we see the ring and the tents before it, then the size of the ring, the offset and the answer.

[[visual:spiral-tent-dry-run]]

The answers are `0 + 0 + 1 = 1`, `10 + 1 + 1 = 12`, `0 + 7 + 1 = 8` and `0 + 9 + 1 = 10`.

**Time complexity:** O(1) per question, O(q) in all, whatever the size of the camp. For `3 · 10^4` questions that is a few hundred thousand simple operations; the walk would need up to `10^18` steps for a single question.

**Space complexity:** O(1) besides the output. Nothing about the camp is stored.

Interesting observations:

- **A spiral is a stack of rings.** Each ring is the border of a smaller camp, and the rings are numbered one after another. This turns "where am I in the spiral" into "which ring, then where on the ring".
- **The ring index is a distance to the border.** `min(r - 1, c - 1, n - r, m - c)` is the same idea as "how many layers must be peeled off before this tent is on the outside".
- **Counting a frame is easier as a difference.** `n · m - (n - 2d)(m - 2d)` needs no sum at all, and it is easy to check on a picture.
- **Thin rings are the edge case.** When the innermost ring is a single row or a single column, 2 of its "sides" are the same tents. The order of the checks decides which formula they get.
- **Big boards need 64 bits everywhere.** Not just the answer: an offset on the outer ring, or the product `2d(n + m)`, passes `2^31 - 1` long before the answer reaches `10^18`.

How we tested it:

- The brute force, filling the camp, checked every small test, and every tent of camps like 1 by 7, 7 by 1, 2 by 2, 5 by 5, 6 by 6, 7 by 3, 3 by 7, 4 by 9 and 9 by 4.
- Camps with an odd number of columns and more rows than columns, asked about their middle column, catch the "left before right" order on single-column rings.
- Questions about the corners of deep rings catch the "same ring size" count.
- `10^9` by `10^9` camps, with questions near the centre, push the answers to about `10^18` and catch `int` anywhere in the formula.
- Camps of `10^4` by `10^4`, `5000` by `5000` and `2000` by `3000` with `3 · 10^4` questions catch the tent-by-tent walk.

Common mistakes:

- Counting every outer ring as long as ring 0.
- Checking the left side before the right side, or the bottom side before the top side, so thin rings get the wrong formula.
- Using `int` for `n`, `m`, `d` or the products, so an offset or `2d(n + m)` wraps around.
- Forgetting the `+ 1` (numbers start at 1, offsets at 0), or mixing 0-based and 1-based positions inside the ring.
- Using `h` and `w` of the whole camp instead of the ring.

Related problems in this chapter: `spiral-kth-cell` (the reverse question: given a number, which tent has it), `layer-sums-rings` (the same rings, adding up their numbers) and `diagonal-sort-matrix` (another grid split into independent lines, there the diagonals named by `i - j`).

Interview follow-ups:

- **What if the question is the reverse: which tent has the number `k`?** Find the ring by solving `before(d) < k ≤ before(d + 1)` (a binary search over `d`, or the quadratic formula), then walk the 4 cases backwards from the offset `k - before(d) - 1`.
- **What if the spiral goes anticlockwise, down column 1 first?** Mirror the camp: swap the roles of rows and columns. The anticlockwise spiral of an `n` by `m` camp is the clockwise spiral of the `m` by `n` transposed camp, so ask about `(c, r)` in an `m` by `n` camp.
- **What if the spiral starts in the centre and goes outward?** Then the outer rings come last. If the outward spiral is exactly the inward spiral walked backwards, the number is `n · m + 1` minus the inward number. Check the direction of each side on a small camp first.
- **What if many questions ask about the same ring?** The formula is already O(1); caching would not help. But if you must print a whole ring, walk it with the 4 boundaries once.
- **What if `n · m` can exceed `9.2 · 10^18`?** Then even 64 bits are not enough: use 128-bit integers in C++ (`__int128`), `BigInteger` in Java, or ask for the answer modulo a prime.

**Revision card:** `d = min(r - 1, c - 1, n - r, m - c)`; `before = 2d(n + m) - 4d²` (the frame `n · m - (n - 2d)(m - 2d)`); ring `h = n - 2d` by `w = m - 2d`, `rr = r - d`, `cc = c - d`; check top, right, bottom, left; answer `before + off + 1`; 64-bit everywhere; O(1) per question.

**When a board is too big to walk, look for its layers: count the whole layers with a formula, and walk only the few cases inside the one layer that holds your cell.**
