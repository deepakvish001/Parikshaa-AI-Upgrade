## Problem

**2 rectangles have their sides along the axes. The first goes from `(x1, y1)` to `(x2, y2)`, the second from `(x3, y3)` to `(x4, y4)`, with every coordinate from −10^9 to 10^9. Print the area of the part inside both, or 0 if they only touch or do not meet.**

```text
Input:  0 0 4 3
        2 1 6 5
Output: 4
```

At first this looks like a geometry problem with many cases: one room left of the other, above it, inside it, crossing it, touching it. You could try to list every picture, but there are a lot of them, and missing one is easy. The clean way is to **split the problem by axis**. A rectangle is just an x-interval and a y-interval together. If we know how much 2 intervals on a line overlap, we know everything. Then one condition with `&&` decides if there is any area, and a 64-bit product gives it.

## Understand The Problem

Let us ask the usual questions before we write code.

**Input.** 2 lines with 4 whole numbers each. The starter has already read all 8 into 64-bit variables.

- Which corner is which? `(x1, y1)` is the bottom-left corner and `(x2, y2)` the top-right one. So `x1 < x2` and `y1 < y2` always. The same holds for the second room.
- Can the numbers be negative? **Yes**, from −10^9 up to 10^9. The plan is measured from a fixed point on the site, and rooms can lie on either side of it.
- Can the 2 rooms be the same? **Yes.** Then the overlap is the whole room.
- Can one room be inside the other? **Yes.** Then the overlap is the smaller room.

**Output.** One whole number: the shared area in square millimetres. It is 0 when the rooms touch only along a wall or at a corner, or when they are apart.

**Process.** Find the shared part on the x axis, then on the y axis. If both have a positive length, the shared part is a rectangle and its area is width × height. Otherwise there is no area.

> **Note:** Touching is not overlapping. If the first room ends at `x = 4` and the second starts at `x = 4`, they share a wall but no floor. The shared width is 4 − 4 = 0, so the area is 0. The statement agrees: touching gives 0.

## Coming Up With The Solution

**Start with one line.** Forget the rooms for a moment. Take 2 intervals on a number line, `[a1, a2]` and `[b1, b2]`. How long is the part they share?

Draw a few on paper:

- `[0, 4]` and `[2, 6]`: they share `[2, 4]`, length 2.
- `[0, 10]` and `[3, 5]`: the second is inside the first. They share `[3, 5]`, length 2.
- `[0, 2]` and `[5, 7]`: there is a gap. They share nothing.
- `[0, 2]` and `[2, 4]`: they meet at the single point 2. Length 0.

Look at where the shared part starts and ends. It starts where **both** intervals have started, so at the later start: `max(a1, b1)`. It ends where the **first** of them ends, so at the earlier end: `min(a2, b2)`. Its length is:

`length = min(a2, b2) − max(a1, b1)`

Check it on the 4 drawings:

| Intervals | Later start | Earlier end | Length |
|---|---|---|---|
| [0, 4] and [2, 6] | 2 | 4 | 2 |
| [0, 10] and [3, 5] | 3 | 5 | 2 |
| [0, 2] and [5, 7] | 5 | 2 | −3 |
| [0, 2] and [2, 4] | 2 | 2 | 0 |

The first 2 rows are right. The 3rd row gives −3. That is not a length at all. It is the size of the **gap**: the earlier interval ends at 2 and the later one starts at 5, so there are 3 units of empty space between them. The 4th row gives 0, which matches "they only touch".

So the formula tells us 2 things at once. If the result is positive, it is the shared length. If it is 0 or negative, the intervals share no length, and a negative result even says how far apart they are.

> **Note:** One formula covers every picture on a line: apart, touching, crossing from the left, crossing from the right, one inside the other. You do not need a separate `if` for each. You need only one `if` at the end, to throw away the results that are not positive.

**Now the rooms.** A point is inside a room when its x is inside the room's x-interval **and** its y is inside the room's y-interval. So a point is inside both rooms when its x is inside both x-intervals and its y is inside both y-intervals. That means the shared part of 2 rooms is just:

- the shared x-interval, of length `w = min(x2, x4) − max(x1, x3)`,
- times the shared y-interval, of length `h = min(y2, y4) − max(y1, y3)`.

If `w > 0` **and** `h > 0`, the shared part is a real rectangle with area `w × h`. If either one is 0 or less, there is no shared floor at all, and the answer is 0.

Let us test this on examples.

**Example 1:** `0 0 4 3` / `2 1 6 5` → `4`

Why this example? It is the first sample, and the most usual picture: 2 rooms crossing at a corner. On x: `min(4, 6) − max(0, 2) = 4 − 2 = 2`. On y: `min(3, 5) − max(0, 1) = 3 − 1 = 2`. Both positive, so the area is 2 × 2 = 4. Draw it and count the squares: the shared part is the box from (2, 1) to (4, 3), which really has 4 unit squares.

**Example 2:** `-5 -5 0 0` / `0 0 5 5` → `0`

Why this example? It is the second sample. The rooms meet only at the corner (0, 0). On x: `min(0, 5) − max(−5, 0) = 0 − 0 = 0`. On y also 0. A width of 0 means no area. It also shows that negative coordinates need no special care: the same `min` and `max` work.

**Example 3:** `0 0 2 2` / `5 4 7 9` → `0`

Why this example? This is the trap. On x: `min(2, 7) − max(0, 5) = 2 − 5 = −3`. On y: `min(2, 9) − max(0, 4) = 2 − 4 = −2`. Both are gaps. If we forget the check and multiply anyway, we get (−3) × (−2) = 6, a positive number that looks like a real area. But the rooms are far apart. 2 negatives multiply to a positive, so **the sign of the product tells us nothing**. We must check `w` and `h` themselves.

**Example 4:** `0 0 4 4` / `1 6 3 9` → `0`

Why this example? Here the x-intervals overlap: `min(4, 3) − max(0, 1) = 3 − 1 = 2`. But the second room is above the first: `min(4, 9) − max(0, 6) = 4 − 6 = −2`. Only one axis has a gap. Checking just `w > 0` would multiply 2 × (−2) and print −4. Both checks are needed, joined with `&&`.

**Example 5:** `0 0 10 10` / `3 3 5 6` → `6`

Why this example? The second room is inside the first. On x: `min(10, 5) − max(0, 3) = 5 − 3 = 2`. On y: `min(10, 6) − max(0, 3) = 6 − 3 = 3`. Area 6, which is exactly the area of the small room. The formula did not need to know that one room was inside the other.

Here are all 5 examples in one table:

| Rooms | w | h | w > 0 && h > 0 | Area |
|---|---|---|---|---|
| sample 1 | 2 | 2 | true | 4 |
| sample 2 | 0 | 0 | false | 0 |
| example 3 | −3 | −2 | false | 0 |
| example 4 | 2 | −2 | false | 0 |
| example 5 | 2 | 3 | true | 6 |

**How big can the numbers get?** Each coordinate is between −10^9 and 10^9. The largest shared width is when both rooms span the whole range: 10^9 − (−10^9) = 2 × 10^9. That still fits in a 32-bit `int`, just barely, since the limit is about 2.147 × 10^9. But the area can be (2 × 10^9) × (2 × 10^9) = 4 × 10^18. That needs 64 bits. A 64-bit signed number goes up to about 9.2 × 10^18, so 4 × 10^18 is safe.

> **Note:** The size of the inputs does not tell you the size of the answer. Every input here fits in an `int`, yet the product of 2 of them can be 10^9 times bigger than `int` allows. Look at what you **multiply**, not only at what you read.

In C and C++ we use `long long` for everything. In Java, `long`. In Python, whole numbers never overflow. In JavaScript, a normal `Number` stores whole numbers exactly only up to about 9 × 10^15 (that is 2^53), so `w` and `h` are fine as `Number`, but the product must be done with `BigInt`.

**Observations.**

- A rectangle is 2 intervals. Many rectangle problems become easy when you treat x and y separately.
- The shared length of 2 intervals is `min(ends) − max(starts)`. If it is not positive, there is no overlap.
- The check must be on `w` and `h`, never on their product.
- The answer is 0 in 3 different ways: a gap on x, a gap on y, or only touching. One condition `w > 0 && h > 0` handles all 3.

### Brute force

Counting unit squares one by one would be the most literal method, but with coordinates up to 10^9 it would take far too long. A more useful independent check is to solve each axis by spelling out every way 2 intervals `[a1, a2]` and `[b1, b2]` can sit, with plain comparisons and no `min` or `max`:

```text
shared(a1, a2, b1, b2):
    IF a2 ≤ b1 OR b2 ≤ a1 THEN RETURN 0          (apart, or touching)
    IF b1 ≤ a1 AND a2 ≤ b2 THEN RETURN a2 − a1   (a inside b)
    IF a1 ≤ b1 AND b2 ≤ a2 THEN RETURN b2 − b1   (b inside a)
    IF a1 < b1 THEN RETURN a2 − b1               (a starts first, b ends last)
    RETURN b2 − a1                               (b starts first, a ends last)

PRINT shared(x1, x2, x3, x4) × shared(y1, y2, y3, y4)
```

This is an `else-if` ladder of 5 cases. It is longer, and each case must be thought about on its own, but it shares no formula with the optimal solution, so it is a good checker. Because each `shared` already returns 0 for no overlap, the product needs no extra check here.

### Optimal

```text
READ x1, y1, x2, y2
READ x3, y3, x4, y4
w ← min(x2, x4) − max(x1, x3)
h ← min(y2, y4) − max(y1, y3)
IF w > 0 AND h > 0 THEN area ← w × h ELSE area ← 0
PRINT area
```

4 lines of real work. In C there is no built-in `min` for whole numbers, so the C reference writes each one as a ternary, like `right = x2 < x4 ? x2 : x4`. The result is the same.

**A wrong turn: no check at all.** Printing `w × h` directly works whenever the rooms do overlap, so it passes the first sample. But on 2 rooms with a gap on both axes, 2 negative lengths give a positive "area". On `0 0 2 2` / `5 4 7 9` it prints 6.

**Another wrong turn: checking only the width.** `if (w > 0) area = w × h` forgets that the rooms can be one above the other. On `0 0 4 4` / `1 6 3 9` the width is 2 and the height is −2, so it prints −4. A negative area is a sure sign that a check is missing.

**A third wrong turn: an `int` product.** Reading into `int` is fine, since every coordinate fits. But `w * h` in `int` overflows when the overlap is bigger than about 46,000 × 46,000. For 2 rooms of 100,000 × 100,000 the true area is 10^10, and the `int` product prints a wrong number. Make `w` and `h` 64-bit **before** you multiply them.

**A fourth wrong turn: `min` and `max` swapped.** Writing `max(x2, x4) − min(x1, x3)` gives the width of the box around both rooms, not the part they share. On the first sample it gives 6 × 5 = 30 instead of 4. When you are unsure which one to use, say it in words: the shared part starts at the **later** start, so `max` of the starts.

## Writing The Solution

Check these before you submit:

- Is the width `min` of the right walls minus `max` of the left walls?
- Is the height worked out the same way with the y values?
- Do you check `w > 0 && h > 0`, both of them, before you multiply?
- Do you check `w` and `h` themselves, not the product?
- Are `w`, `h` and the area 64-bit (`long long`, `long`, or `BigInt` for the product in JavaScript)?
- Does the first sample print `4`, the touching sample print `0`, and `0 0 2 2` / `5 4 7 9` print `0`?
- Do 2 rooms that both span −10^9 to 10^9 print `4000000000000000000`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `0 0 4 3` / `2 1 6 5`.

[[visual:rooms-overlap-dry-run]]

| Step | x1 | x2 | x3 | x4 | w | h | area |
|---|---|---|---|---|---|---|---|
| read | 0 | 4 | 2 | 6 | – | – | – |
| width | 0 | 4 | 2 | 6 | 2 | – | – |
| height | 0 | 4 | 2 | 6 | 2 | 2 | – |
| area | 0 | 4 | 2 | 6 | 2 | 2 | 4 |

The width is `min(4, 6) − max(0, 2) = 2`. The height uses the y values 0, 3, 1 and 5: `min(3, 5) − max(0, 1) = 2`. Both are positive, so the area is 4, and `4` is printed.

**How the tests are built.** The hidden tests place the 2 intervals on each axis in every way: apart, touching, crossing, one inside the other, equal, and very wide. Gaps on both axes catch a missing check. A gap on only the y axis catches a check on the width alone. Rooms with large overlaps, up to the full range of 4 × 10^18, catch an `int` product. Almost any overlap catches swapped `min` and `max`.

**What is the time complexity?** O(1): 2 `min`, 2 `max`, 2 subtractions, one condition and one product, whatever the numbers. The brute force is O(1) as well, a ladder of at most 5 comparisons per axis.

**What is the space complexity?** O(1): a few 64-bit boxes.

**Interesting observations.**

- The same formula works in any number of dimensions. For 2 boxes in 3-D, find the shared length on x, y and z, check all 3 are positive, and multiply.
- The negative result of `min(ends) − max(starts)` is the gap between the intervals. So with one more line you could also print how far apart the rooms are on each axis.
- 2 rooms overlap at all exactly when `w > 0 && h > 0`. By De Morgan's law, they do **not** overlap when `w <= 0 || h <= 0`: a gap on x **or** a gap on y is enough to keep them apart.
- Writing `>= 0` instead of `> 0` would also give the right answers, because a 0 width already makes the product 0. We use `> 0` because it says what we mean: there is real floor to share.

**Common mistakes.**

- Multiplying without any check, so 2 gaps make a positive area.
- Checking only one axis.
- Checking the product (`w * h > 0`) instead of `w` and `h`.
- Multiplying in `int`.
- Swapping `min` and `max`.

> **Note:** When a problem is about rectangles with sides along the axes, first solve it for intervals on a line. Most of the thinking happens there, and the rectangle answer is usually just "do it for x, do it for y, combine".

**Related problems.** `king-moves-count` also works one axis at a time: it counts the rows and the columns the king can reach and multiplies them. `metro-zone-fare` turns positions on a line into zone numbers, and then also needs `abs` for trips that go the other way.

**Interview follow-up.** What is the area covered by **at least one** of the 2 rooms? Add the 2 room areas and take away the overlap once, since it was counted twice: `area1 + area2 − overlap`. Each room area can also reach 4 × 10^18, so the sum can reach 8 × 10^18, still below the 64-bit limit of about 9.2 × 10^18, but only just. With 3 rooms the same idea needs more terms: add the 3 areas, take away the 3 pairwise overlaps, and add back the part shared by all 3.

**Treat each rectangle as 2 intervals: `w = min(x2, x4) − max(x1, x3)`, `h = min(y2, y4) − max(y1, y3)`, and print `w × h` in 64-bit only when `w > 0 && h > 0`, else 0.**
