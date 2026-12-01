## Problem

**Given `n` points (diyas) on a grid, print the smallest squared distance `(x1 − x2)² + (y1 − y2)²` between two different points. Write it as `closestPair(pts)`.**

```text
Input           Output
8               5
0 0  5 1  9 9  2 7  6 3  10 0  3 3  8 6
```

(The input has one point per line; here they are written in one line to save space.) The closest diyas are `(5, 1)` and `(6, 3)`: `1² + 2² = 5`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here ask "do you want the distance or the squared distance?" (squared: an exact integer, no square roots) and "can two points coincide?" (yes: then the answer is 0).

Let's break the statement into its **key parts**:

- The input is `n` **points** with integer coordinates.
- We want the **closest pair**: the smallest squared distance over all pairs.
- Points can **coincide**; then the answer is **0**.
- `n` is up to **40000**, so all pairs (about `8 · 10^8`) are too many.
- Coordinates are up to `10^6` in size: a squared distance reaches **`8 · 10^12`**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long closestPair(vector<pair<long long, long long>> pts) {
    // returns the smallest (x1 - x2)^2 + (y1 - y2)^2 over all pairs of different points
}
```

We don't know the inside yet. But we know the output is one number, and that it is a minimum over pairs: the job is to avoid looking at most pairs.

### Questions about the input

- Are the points sorted? **No.**
- Can two points be the same? **Yes.** Then the answer is 0.
- Can `n` be 2? **Yes**: one pair, print its squared distance.
- How big are the coordinates? Up to `10^6` in absolute value, so differences up to `2 · 10^6`.
- Are the coordinates negative sometimes? **Yes**, down to `−10^6`. Squares of differences are never negative, so signs cause no trouble as long as the type is wide enough.

### Questions about the output

- Is the answer an integer? **Yes**: sums of squares of integers. We never take a square root, so there is no rounding at all.
- How big can it be? `(2 · 10^6)² + (2 · 10^6)² = 8 · 10^12`. That needs **64 bits**. In `int`, even one square `(46341)²` already overflows.

### Questions about the method

These two questions are worth asking out loud, because each one kills a tempting shortcut:

- Is a "nearest neighbour in x" enough? **No.** Two points next to each other in x can be far apart in y, and the closest pair can have many points between them in x order.
- Does sorting by distance from some point help? **No**, distances to a fixed point say little about distances between two other points.

> **Note:** Comparing **squared** distances is the same as comparing distances, because `d → d²` is increasing for `d ≥ 0`. So we can do the whole problem in exact integers. This is a habit worth keeping in every geometry problem: avoid `sqrt` until the very end, and here we never need it at all. The same trick keeps the strip test exact: instead of `|x − midx| < sqrt(best)`, we test `(x − midx)² < best`, and instead of `|dy| < sqrt(best)`, we test `dy² < best`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
(3, 4), (0, 0)   ->   9 + 16 = 25
```

**Why this example?** The smallest input: one pair. The answer is 25 = 5², and we print 25, not 5: the statement asks for the squared distance.

```text
(0, 0), (1, 1000), (2, 0), (3, 1000)   ->   (0, 0) and (2, 0): 4
```

**Why this example?** Sorted by x the order is `0, 1, 2, 3`, and each neighbour in that order is about 1000 away. The closest pair `(0, 0)`, `(2, 0)` is **not** adjacent in x order. Any "check neighbours only" idea fails here.

```text
(7, 7), (7, 7), (1, 2)   ->   0
```

**Why this example?** Two diyas at the same spot. The answer is 0, and the code must not skip pairs with equal coordinates.

We will use the first sample, eight diyas, for the hand run: its closest pair lies across the middle, which is the interesting case. Its eight points also make a full binary split, 8 into 4 and 4, then into pairs, so every kind of step appears.

Some observations:

- Draw a vertical line through the middle x, so that half the points are on the left and half on the right. The closest pair is **inside the left half**, **inside the right half**, or **crosses the line** (one point on each side).
- The first two cases are the same problem on half the points: **recursion**.
- For the third case, let `best` be the better of the two half answers. A crossing pair can only beat `best` if both of its points are within `sqrt(best)` of the line (horizontally). So we only need to look at a narrow **strip** around the line.
- Inside the strip, if we go through the points in **y order**, a point only needs to be compared with the points just above it whose y gap is still smaller than `sqrt(best)`. We will see that there are only a few of them.

### Which tool and why

"The minimum over all pairs" with `n` far too big for all pairs, and points that can be split into halves by a line: that is **divide and conquer**, the same tool as counting inversions with merge sort. Split, solve the halves recursively, and do the "pairs that cross the split" in linear time. In merge sort counting, the crossing pairs are counted during the merge; here they are checked in the strip, and the merge by y gives us the strip already sorted. The recursion depth is only about `log2(40000) ≈ 16`, so the stack is never a worry.

### Brute force

Check every pair:

```python
best = None
for i in range(n):
    for j in range(i + 1, n):
        d = (x[i] - x[j]) ** 2 + (y[i] - y[j]) ** 2
        best = d if best is None else min(best, d)
```

It is correct and it is our `brute.py`. But with `n = 40000` there are `40000 · 39999 / 2 ≈ 8 · 10^8` pairs. In Python that is many minutes; even in C++ it is close to a second, too slow for a 1-second limit once input reading is added. And unlike some problems where the brute force is "almost fast enough", here there is no trick to rescue it: every pair really has to be looked at, because the brute force has no way to know which pairs are hopeless.

### Optimal

Sort the points by x once. Then `closest(pts)`, for a list sorted by x, returns two things: the best squared distance inside `pts`, **and** `pts` sorted by y (we will need the y order in the strip).

1. **Base case:** at most 3 points. Check all pairs directly, sort these few points by y, return.
2. **Split:** `mid = n // 2`, and the line is `midx = pts[mid].x`. Recurse on `pts[:mid]` and `pts[mid:]`, getting `bl`, `br` and two y-sorted lists.
3. **Combine:** `best = min(bl, br)`. Merge the two y-sorted lists into one (exactly the merge of merge sort).
4. **Strip:** keep the points with `(x − midx)² < best`, in y order. For each strip point, compare it with the next strip points **while** `dy² < best`; update `best`.
5. Return `best` and the merged list.

Why return the y-sorted list instead of sorting the strip at each level? Sorting the strip directly also works and is simpler to write: the strip has at most `n` points, so the combine step becomes `O(n log n)`, and the total becomes `O(n log² n)`. For `n = 40000` that is still fast in C++. But the merge costs nothing extra, because the two halves come back already sorted by y: one linear merge, as in merge sort, and the strip comes out in y order by itself. It is the cleaner design, and it keeps the recurrence at `O(n log n)`.

Why stop at 3 points in the base case, and not at 1? With 1 point there are no pairs and `best` would be "infinity", which is fine, but then a group of 2 or 3 would split into a group of 1, and the combine step would do all the work through the strip. Stopping at 3 is simpler: those few pairs are checked directly, and a split never leaves a group with no pair at all on both sides.

```python
def closest(pts):                  # pts sorted by x
    if len(pts) <= 3:
        check all pairs; return best, pts sorted by y
    mid = len(pts) // 2
    midx = pts[mid][0]
    bl, left = closest(pts[:mid])
    br, right = closest(pts[mid:])
    best = min(bl, br)
    merged = merge left and right by y
    strip = [p for p in merged if (p[0] - midx) ** 2 < best]
    for a in range(len(strip)):
        for b in range(a + 1, len(strip)):
            dy = strip[b][1] - strip[a][1]
            if dy * dy >= best:
                break
            best = min(best, (strip[b][0] - strip[a][0]) ** 2 + dy * dy)
    return best, merged
```

Let's run it by hand on the first sample. Sorted by x: `(0,0) (2,7) (3,3) (5,1) | (6,3) (8,6) (9,9) (10,0)`. The line is `midx = 6`.

```text
closest(all 8), midx = 6
  closest(left 4: (0,0) (2,7) (3,3) (5,1)), midx = 3
    closest((0,0) (2,7)): base, 4 + 49 = 53
    closest((3,3) (5,1)): base, 4 + 4 = 8
    best = 8; strip: (x - 3)^2 < 8, so x in 1..5: (5,1) (3,3) (2,7) by y
      (5,1)-(3,3): dy^2 = 4 < 8, d = 4 + 4 = 8
      (5,1)-(2,7): dy^2 = 36 >= 8, stop
      (3,3)-(2,7): dy^2 = 16 >= 8, stop
    left returns 8
  closest(right 4: (6,3) (8,6) (9,9) (10,0)), midx = 9
    closest((6,3) (8,6)): base, 4 + 9 = 13
    closest((9,9) (10,0)): base, 1 + 81 = 82
    best = 13; strip: (x - 9)^2 < 13, so x in 6..12: (10,0) (6,3) (8,6) (9,9) by y
      (10,0)-(6,3): d = 16 + 9 = 25;  (10,0)-(8,6): dy^2 = 36, stop
      (6,3)-(8,6): d = 4 + 9 = 13;    (6,3)-(9,9): dy^2 = 36, stop
      (8,6)-(9,9): d = 1 + 9 = 10, best = 10
    right returns 10
  best = min(8, 10) = 8; strip: (x - 6)^2 < 8, so x in 4..8:
    by y: (5,1) (6,3) (8,6)
    (5,1)-(6,3): dy^2 = 4 < 8, d = 1 + 4 = 5, best = 5
    (5,1)-(8,6): dy^2 = 25 >= 5, stop
    (6,3)-(8,6): dy^2 = 9 >= 5, stop
  returns 5
```

The answer is 5, found in the top-level strip: `(5, 1)` is in the left half and `(6, 3)` in the right half, so neither half could see this pair on its own. Notice also how few comparisons the strips needed: the `break` on `dy² ≥ best` stops each inner loop almost at once.

The calls form a tree, exactly like merge sort's:

```text
                 closest(8)            strip around x = 6
               /            \
       closest(4)           closest(4)  strips around x = 3 and x = 9
        /     \              /     \
  base(2)  base(2)     base(2)  base(2)
```

Four base cases and three combine steps: seven frames in all, which is what the dry run below shows.

Now the two-columns example from our edge tests, where the order of the strip decides everything. Eight diyas on `x = 0` at `y = 0, 100, ..., 700`, and eight on `x = 1` at `y = 1, 150, 250, ..., 750`. The split puts the `x = 0` column on the left and the `x = 1` column on the right, with `midx = 1`. Inside each column the closest pair is 100 or more apart in y, so `best = 10000` after the halves. The strip holds all 16 diyas. In **y order** it starts `(0, 0), (1, 1), (0, 100), (1, 150), ...`, and the very first comparison, `(0, 0)` with `(1, 1)`, gives `1 + 1 = 2`. After that `best = 2`, and every later inner loop stops at once because every y gap is at least 49. The correct answer, 2, costs a handful of comparisons.

### Why the strip needs only a few comparisons

This is the heart of the method. Take a strip point `P`. Which strip points `Q` above it can have `dy² < best` and still be checked? They all lie in a rectangle of width `2 · sqrt(best)` (the strip) and height `sqrt(best)` (above `P`). Split that rectangle into 8 squares of side `sqrt(best) / 2`: 4 on the left of the line, 4 on the right. Any two points **in the same half** are at least `sqrt(best)` apart, because `best` is at most the best answer inside each half. Two points in one small square would be at most `sqrt(best) / sqrt(2)` apart, which is less. So each small square holds at most one point (points that coincide are the one exception, and they give an answer of 0 immediately, which makes `best = 0` and the strip empty from then on). So at most 8 points lie in the rectangle, `P` included: each strip point is compared with at most 7 others.

Here is the picture, with `δ = sqrt(best)`:

```text
            line x = midx
                 |
   +----+----+---+----+----+     height δ (above P)
   |    |    |   |    |    |
   +----+----+---+----+----+
   |    |  P |   |    |    |
   +----+----+---+----+----+
   <------ δ ----><---- δ --->
   left half      right half
   4 squares of side δ/2 on each side: at most one point each
```

In practice the inner loop stops after one or two steps most of the time, because `best` is usually far smaller than the spread of the points.

That bound is why the strip costs `O(n)` per level, not `O(n²)`. It holds **only because the strip is in y order**: the points right after `P` in y order are the ones inside that rectangle. In x order there is no such bound.

### Why the recursion is fast

At every level of the recursion, the work outside the recursive calls is: one merge (`O(n)`), one pass to build the strip (`O(n)`), and the strip checks (`O(n)` by the bound above). So the running time follows

```text
T(n) = 2 · T(n / 2) + O(n)
```

which is the merge sort recurrence: `T(n) = O(n log n)`. The first sort by x adds another `O(n log n)`. With `n = 40000` that is under a million basic steps per level times 16 levels: fast in every language.

A wrong turn worth seeing: "sort by x and compare each point with its neighbour in that order". On `(0, 0), (1, 1000), (2, 0), (3, 1000)` every x-neighbour pair is about 1000 apart, and the answer `4` is never seen. **Lesson: closeness in one coordinate says nothing about closeness in the plane. A correct method must explain why it never misses a pair.**

A second wrong turn is subtle: keep the strip in **x order** (skip the merge by y) and compare each strip point with the next 7. The "at most 7" fact was proved for the y order. In x order, a whole column of points on one side of the line can sit between the two points of the close pair. Our edge test has 8 points on the line `x = 0` (100 apart in y) and the pair `(0, 0)`, `(1, 1)`: in x order those two are 8 places apart, the window of 7 never reaches, and the code answers 2501 instead of 2. **Lesson: when a bound is proved under an assumption (the y order), the code must create that assumption, not just hope for it.**

A third wrong turn is the type. `dx * dx` with `int dx = 2000000` is `4 · 10^12`, far above `2^31 − 1`. The product wraps around, sometimes to a small or negative number, and a far pair looks like the closest one. The second sample, two opposite corners, catches it at once. **Lesson: the input fits in `int`; the squares do not.**

A fourth wrong turn is about the split itself: "split at `midx`, put every point with `x < midx` on the left and the rest on the right". If many points share the x value `midx`, one side can get almost all of them, the halves stop shrinking, and the recursion can even loop forever on a column of equal x. Splitting by **index** in the x-sorted list (`pts[:mid]` and `pts[mid:]`) always makes two halves of nearly equal size, and points with x equal to `midx` may sit on both sides. The strip test `(x − midx)² < best` includes them all, so nothing is missed. **Lesson: in divide and conquer, split by count, not by value, so that the halves really halve.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the list sorted by x **before** the first call? Yes.
- Does the base case handle 2 and 3 points, and return them **sorted by y**? Yes.
- Is `midx` read **before** the recursive calls change the order of the halves? Yes: in C++, Java and C the recursion sorts the array in place by y, so `midx` must be saved first.
- Is the strip test `(x − midx)² < best` with a strict `<`? Yes; a point at distance exactly `sqrt(best)` cannot improve `best`.
- Does the inner loop `break` when `dy² ≥ best`? Yes, and `best` may shrink during the loop, which only makes it stop earlier.
- Are all squares in **64-bit**? Yes.

[[code-tabs]]

Language notes:

- **C++** sorts the whole array by x once, then the recursion sorts each range by y **in place**: the base case sorts its 2 or 3 points, and the combine step uses `std::merge` into a scratch array and copies back. One scratch array of size `n` is allocated once and shared by all levels, because two calls on the same level never touch the same range. The strip is a small vector built at each level.
- **Java** keeps the coordinates in two parallel `long[]` arrays, `xs` and `ys`, plus two scratch arrays, so it never creates objects in the recursion. The base case uses a tiny insertion sort by y.
- **C** does the same with an array of structs and `qsort` for the first sort; its comparator returns `(a > b) − (a < b)` to avoid overflow.
- **Python** and **JavaScript** build new lists with slicing at each level. That costs `O(n log n)` extra copying in total, which is fine for 40000 points.
- **JavaScript** numbers are exact up to `2^53 ≈ 9 · 10^15`, and our squares stay below `10^13`, so plain `Number` is safe here.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each frame is either a small group checked directly or a combine step that merges two halves and searches the strip around the line.

[[visual:closest-diyas-dry-run]]

### What is the time complexity?

The first sort is `O(n log n)`. The recursion has about `log2 n` levels; each level does `O(n)` work in total (merges, strips, and at most 7 comparisons per strip point). So the time complexity is `O(n log n)`.

### What is the space complexity?

The merge needs a scratch array of `n` points, and the strip at most `n` more: `O(n)`. The recursion depth is `O(log n)`, about 16 here.

### Interesting observations

- The method is "merge sort plus a strip". The merge by y is not there to sort for its own sake; it is what makes the strip cheap.
- If two points coincide, `best` becomes 0 at the bottom of the recursion, every strip is empty (`(x − midx)² < 0` is never true), and the rest is just merging.
- The answer is at most the squared distance of any pair you pick, for example the first two points in x order. Some solutions start `best` with that value instead of infinity; it changes nothing.
- Pigeonhole gives an upper bound for full tests. Split the box of side `2 · 10^6` into `199 · 199 = 39601` equal squares, fewer than 40000. Two diyas must share a square, so the answer is at most twice the square of the side, about `2 · 10050² ≈ 2 · 10^8`. This is the strip argument used the other way around: many points in a small space force a small answer.
- There is also a well-known sweep-line solution: go through the points in x order and keep the last `sqrt(best)`-wide band in a balanced tree ordered by y. It has the same `O(n log n)` time, but it needs an ordered set, which Python does not have built in. The divide and conquer needs only arrays.

### Common mistakes

- Comparing only neighbours in x order.
- A strip in x order with a fixed window.
- `int` for the squares.
- Taking `sqrt` and comparing doubles: correct by luck for small numbers, but pointless and risky.
- Forgetting the pairs inside the base case when it has 3 points.
- Reading `midx` after the left recursion has already reordered the array by y.
- Splitting by x value instead of by index: a column of equal x never gets smaller.

### A quick stress test

Generate random sets of 2 to 60 points in a small box (coordinates from `−10` to `10`, so coincident points and ties are common), and compare with `brute.py`. Add the shapes that break wrong ideas: points on one horizontal line, two columns side by side, a jittered grid, and two far clusters at opposite corners.

### Counting the work on a real test

On a random test with 40000 diyas in a box of side `2 · 10^6`, the answer is a few hundred, so `sqrt(best)` is about 20 once the recursion is a few levels up. A strip of width 40 around the line holds only a handful of the diyas of that level. So the strips cost almost nothing, and the time is dominated by the sorting and the merging: about `40000 · 16` element moves, well under a second even in Python. The worst case for the strip is a crowded column near the line (our "column" tests), and even then the 7-neighbour bound keeps it linear per level.

### How the tests catch each wrong solution

- **`int` squares:** the second sample (opposite corners) and every test with far-apart points.
- **Neighbours only:** the `(0, 0), (1, 1000), (2, 0), (3, 1000)` edge test, the two-columns test, and the column-heavy random tests.
- **Strip in x order:** the two-columns tests, small and big, built exactly for it.
- **All pairs:** correct, but the 40000-point tests need about `8 · 10^8` pair checks.

### Edge cases our tests check

Two points; three points with a duplicate; all points at one spot; points on a line; a slanted line of equal gaps; huge coordinates in all four corners; two columns where the close pair is far apart in x order; 40000 random points; a jittered grid with many near-equal distances; crowded columns; and two far clusters.

### Interview follow-ups

- "Print the pair, not only the distance." Carry the two points along with `best`.
- "Points in 3D." The same divide and conquer works with a slab instead of a strip; the constant (how many neighbours to check) grows, but it stays a constant.
- "Many queries: after each new point, print the current closest distance." Use the sweep idea with a balanced tree, or a grid of cells of side `sqrt(best)`: a new point only needs to check the 9 cells around it.
- "Expected linear time." The randomised grid method: shuffle the points, keep a hash grid with cell size `sqrt(best)`, and rebuild it whenever `best` shrinks. It runs in expected `O(n)`.
- "The `k` closest pairs, not just one." For small `k`, run the same method but keep the `k` best distances in a max-heap of size `k`, and use the `k`-th best as the strip width. The packing argument still bounds the work, with a constant that grows with `k`.

**Reflection: divide and conquer pays off when the "crossing" part of the problem can be solved in linear time. Here a packing argument shows that only a few neighbours in y order matter, and the merge from merge sort hands us that y order for free.**
