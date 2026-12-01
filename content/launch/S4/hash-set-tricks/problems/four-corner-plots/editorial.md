## Problem

**Given `n` distinct points with whole-number coordinates, count the rectangles with sides parallel to the axes and area more than 0 whose 4 corners are all among the points.**

```
Input:
7
1 1
1 4
5 1
5 4
5 7
8 4
8 7

Output:
2
```

The rectangle with corners `(1, 1)`, `(5, 1)`, `(1, 4)`, `(5, 4)` is fully pegged, and so is the one with corners `(5, 4)`, `(8, 4)`, `(5, 7)`, `(8, 7)`. Every other rectangle you can draw through these pegs misses at least 1 corner.

## Understand The Problem

Let's pin down what a plot is, because each word in the definition removes a family of wrong answers.

- **Sides run east-west and north-south.** In coordinates: the sides are parallel to the x axis and the y axis. A square turned by 45 degrees does not count, even if its 4 corners are pegs.
- **Area more than 0.** The 2 x values of the plot differ, and so do the 2 y values. 3 pegs on 1 line are not a "thin plot".
- **A peg at each of the 4 corners.** Pegs inside the plot or on its sides do not matter; they neither help nor hurt.
- **Count different plots.** 2 plots are the same when they have the same 4 corners. We must not count 1 plot twice because we found it in 2 ways.

An axis-parallel rectangle is described by 2 x values `x1 < x2` and 2 y values `y1 < y2`. Its corners are then `(x1, y1)`, `(x2, y1)`, `(x1, y2)` and `(x2, y2)`. Here are the pegs of Sample 1 on a small map (north is up):

```
y=7   .   P   P
y=4   P   P   P
y=1   P   P   .
     x=1 x=5 x=8
```

The plot `x1 = 1, x2 = 5, y1 = 1, y2 = 4` has all 4 corners pegged. The plot `x1 = 5, x2 = 8, y1 = 4, y2 = 7` too. The plot `x1 = 1, x2 = 5, y1 = 4, y2 = 7` is missing `(1, 7)`.

> **Note:** "Count each rectangle once" is the part people get wrong most often. Before writing any loop, decide which **1** description of a rectangle you will search for, and check that every rectangle has exactly 1 such description.

The shape of the solution, before we know it:

```
read n and the pegs -> put the pegs in a fast "is there a peg here?" structure -> try each pair of pegs as 1 fixed kind of diagonal -> count the pairs whose other 2 corners exist
```

### Questions about the input

- How many pegs? **From 1 to 2000.**
- How big are the coordinates? **From 0 to 10^9,** both `x` and `y`. They are never negative.
- Can 2 pegs share a point? **No,** all pegs are different. 2 pegs may share an `x` or a `y`, of course.
- Are the pegs in any order? **No,** they come in any order, so the code must not assume sorted input.

### Questions about the output

- What do we print? **1 number,** the count of plots.
- How big can it be? A full grid has the most plots. With 2000 pegs, a grid of 44 columns and 45 rows uses 1980 of them and has `C(44, 2) · C(45, 2) = 946 · 990 = 936540` plots. That fits in an `int`, but we keep the count in 64 bits by habit.
- What about the keys? We will turn each peg into 1 number, `x · 1000000001 + y`. That is up to about `10^18`, which needs 64 bits: `long long` in C++, `long` in Java. This is where a careless program breaks.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand.

**Example 1:** Sample 1 → `2`.

**Why this example?** It has 2 plots that share a corner, `(5, 4)`, and a near miss, the plot from `(1, 4)` to `(5, 7)` with 1 corner missing. Sharing a corner shows that pegs are reused across plots; the near miss shows that 3 corners are not enough.

**Example 2:** Sample 2, pegs `(0, 0)`, `(3, 0)`, `(6, 0)`, `(0, 5)`, `(6, 5)` → `1`.

**Why this example?** 3 pegs stand on the line `y = 0`. A program that allows a "rectangle" with `y1 = y2` counts flat plots of area 0 there. The peg `(3, 0)` also sits on a side of the real plot and must not change the answer.

**Example 3:** Sample 3, a full 3 by 3 grid → `9`.

**Why this example?** In a full grid, every choice of 2 columns and 2 rows is a plot: `3 · 3 = 9`. It is the easiest place to see double counting: a program that accepts both diagonals of each plot prints `18`.

**Example 4:** pegs `(0, 5)`, `(5, 0)`, `(5, 10)`, `(10, 5)` → `0`.

**Why this example?** The 4 pegs are the corners of a square, but a square standing on its tip, with slanted sides. It is not a plot, and a program that only checks "4 pegs, 2 pairs of equal distances" would wrongly count it.

Let's count Example 1 by hand, the slow way: list every way to choose 2 x values and 2 y values, and check the 4 corners.

The x values are `1, 5, 8`; the y values are `1, 4, 7`.

- `x = 1, 5` with `y = 1, 4`: corners `(1, 1)`, `(5, 1)`, `(1, 4)`, `(5, 4)`. All pegged. **Plot.**
- `x = 1, 5` with `y = 1, 7`: `(1, 7)` missing.
- `x = 1, 5` with `y = 4, 7`: `(1, 7)` missing.
- `x = 1, 8` with any 2 y values: `(1, 7)` or `(8, 1)` is missing every time.
- `x = 5, 8` with `y = 1, 4` or `y = 1, 7`: `(8, 1)` missing.
- `x = 5, 8` with `y = 4, 7`: corners `(5, 4)`, `(8, 4)`, `(5, 7)`, `(8, 7)`. All pegged. **Plot.**

Total: `2`. This works, but choosing 2 x values and 2 y values from all distinct coordinates is up to `C(2000, 2)^2`, about `4 · 10^12` choices. Far too many. We need a smarter way to name a plot.

Observations:

- **2 opposite corners decide the plot.** If you know the lower-left corner `(x1, y1)` and the upper-right corner `(x2, y2)`, the other 2 corners are forced: `(x1, y2)` and `(x2, y1)`.
- **Each plot has exactly 1 lower-left corner and 1 upper-right corner.** So if we only ever try pairs where the second peg is strictly to the east **and** strictly to the north of the first, each plot is found exactly once, through that diagonal.
- **Strict inequalities keep area 0 out.** `x1 < x2` and `y1 < y2` mean the plot has positive width and height.
- **The real work is 2 membership questions per pair.** "Is `(x1, y2)` a peg? Is `(x2, y1)` a peg?" That is exactly what a hash set answers in O(1).

**A wrong turn first.** Many people write "try every pair of pegs `p < q` with different x and different y, and check the other 2 corners". On Example 3 that prints `18`, not `9`. **But this gives the wrong answer!** A plot has 2 diagonals: lower-left to upper-right, and upper-left to lower-right. Both pass the test, so every plot is counted twice. Dividing by 2 at the end does fix it, but it is fragile: change the condition a little and the factor changes. **Lesson: when you count shapes through a part of them, name the part so that each shape has exactly 1 of it.** Here: the lower-left/upper-right diagonal.

**A second wrong turn.** Someone fixes the double count with "`x2 >= x1` and `y2 >= y1`, and `p ≠ q`". On Example 2 that prints `7`. **But this gives the wrong answer!** For 2 pegs on 1 horizontal line, `(x1, y1)` and `(x2, y1)`, the "other corners" `(x1, y1)` and `(x2, y1)` are the 2 pegs themselves, which of course exist. So every pair of pegs on a common line counts as a flat plot. **Lesson: "area more than 0" means strict `<` on both axes.**

### Brute force

Fix the diagonal, and look for the other 2 corners in the plain list of pegs.

```
count = 0
for each peg (x1, y1):
    for each peg (x2, y2):
        if x2 > x1 and y2 > y1:
            if (x1, y2) is in the list and (x2, y1) is in the list:
                count += 1
print count
```

It is correct by the observations above: each plot is found through its 1 lower-left/upper-right diagonal, and flat pairs are skipped.

How slow is it? There are `n^2` ordered pairs. Up to `n · (n - 1) / 2`, about `2 · 10^6`, can pass the "east and north" test: that happens when the pegs climb from south-west to north-east, so every pair is a diagonal. Each such pair scans the list of `n = 2000` pegs: about `4 · 10^9` steps. The C++ version runs for more than 5 seconds against a 1 second limit.

Where is the waste? The question "is there a peg at `(x1, y2)`?" is asked by walking the whole list, `2 · 10^6` times. A set answers it in O(1).

### Optimal

**Store the pegs in a hash set,** then each corner check is O(1).

How do we put a point into a hash set? There are 3 common ways:

- **A pair as the element:** `set<pair<long long, long long>>` in C++ (a sorted tree, O(log n) per lookup) or a `record Point(long x, long y)` in Java (whose `equals` and `hashCode` compare both fields).
- **A string key** like `"5,4"`. It works everywhere but builds a new string for every lookup, which is slow.
- **1 number per point:** `key = x · B + y`, with `B` larger than every `y`. This is the fastest, and it is the one we use.

Why is the number key unique? Every `y` is between 0 and `10^9`, so with `B = 10^9 + 1` the value `y` is the remainder of the key divided by `B`, and `x` is the quotient. Different points give different `(x, y)`, so different keys. It is the same as writing `x` and `y` side by side in base `B`. The largest key is `10^9 · (10^9 + 1) + 10^9`, about `10^18`. A 64-bit signed integer holds up to about `9.2 · 10^18`, so it fits.

**The algorithm:**

```
B = 1000000001
have = { x * B + y for every peg }
count = 0
for each pair of pegs (x1, y1), (x2, y2):
    if x2 > x1 and y2 > y1 and (x1 * B + y2) in have and (x2 * B + y1) in have:
        count += 1
print count
```

A small speed-up: sort the pegs by `x`. Then a peg with a larger `x` can only come later in the list, so the inner loop can start after `p`. That halves the pairs we look at. It is not needed for the time limit, but it is free.

Let's walk Example 1. After sorting, the pegs are `(1, 1), (1, 4), (5, 1), (5, 4), (5, 7), (8, 4), (8, 7)`.

| lower-left | upper-right candidates (east and north) | both corners pegged? |
|---|---|---|
| (1, 1) | (5, 4), (5, 7), (8, 4), (8, 7) | (5, 4): yes, `(1, 4)` and `(5, 1)`. Others: no |
| (1, 4) | (5, 7), (8, 7) | no: `(1, 7)` is missing |
| (5, 1) | (8, 4), (8, 7) | no: `(8, 1)` is missing |
| (5, 4) | (8, 7) | yes: `(5, 7)` and `(8, 4)` |
| (5, 7) | none | - |
| (8, 4) | none | - |
| (8, 7) | none | - |

9 diagonals are tried and 2 pass. Pegs on the same vertical line, like `(1, 1)` and `(1, 4)`, are never tried as a diagonal, because `x2 > x1` fails.

Let's also run Example 3, the full grid with x values `2, 4, 9` and y values `1, 3, 10`. Take `(2, 1)` as the lower-left corner. The pegs strictly east and north of it are the 4 pegs with `x` in `4, 9` and `y` in `3, 10`, and for each of them both other corners are on the grid. So `(2, 1)` gives 4 plots. `(2, 3)` gives 2 (upper-right corners `(4, 10)` and `(9, 10)`), `(4, 1)` gives 2, and `(4, 3)` gives 1. Total `4 + 2 + 2 + 1 = 9`, and no plot was found twice.

**Another correct way: count by columns.** Group the pegs by `x`. A plot has a left side and a right side, and both are vertical segments with the same pair of y values `(y1, y2)`. So walk the columns from west to east. For each column, list every pair `y1 < y2` of its pegs. For each pair, add to the answer the number of earlier columns that had the same pair, then add 1 to that number. The pair `(y1, y2)` is again a key, `y1 · B + y2`, in a hash map from key to count.

On Example 3, column `x = 2` has the pairs `(1, 3)`, `(1, 10)`, `(3, 10)`. Nothing came before, so they add 0, and each pair now has count 1. Column `x = 4` has the same 3 pairs; each adds 1, so the answer is 3, and each count becomes 2. Column `x = 9` adds 2 for each pair: the answer is `3 + 6 = 9`. Same result, different route. This way costs the sum of (pegs in a column)^2, which is at most about `n^2 / 2` as well, and it shines when there are many pegs but few pegs per column. We keep the diagonal version as the main solution because it uses a plain set and has no special cases.

> **Note:** In Java, `long key = x * 1000000001 + y;` with `int x` is still wrong. The multiplication happens in `int`, wraps around, and only the wrapped result is widened to `long`. Write `(long) x * 1000000001 + y`, or read `x` and `y` as `long` from the start. In C++, `x * 1000000001LL` or `long long` variables do the same job.

**C++.**

```cpp
const long long B = 1000000001LL;
unordered_set<long long> have;
for (auto& p : pts) have.insert(p.first * B + p.second);
sort(pts.begin(), pts.end());
long long ans = 0;
for (int p = 0; p < n; p++) {
    long long x1 = pts[p].first, y1 = pts[p].second;
    for (int q = p + 1; q < n; q++) {
        long long x2 = pts[q].first, y2 = pts[q].second;
        if (x2 > x1 && y2 > y1 && have.count(x1 * B + y2) && have.count(x2 * B + y1)) ans++;
    }
}
```

The `&&` checks run left to right and stop at the first false one, so the cheap comparisons come first and the set is asked only for real diagonals.

**Java.**

```java
final long B = 1000000001L;
HashSet<Long> have = new HashSet<>();
for (long[] pt : pts) have.add(pt[0] * B + pt[1]);
Arrays.sort(pts, (u, v) -> u[0] != v[0] ? Long.compare(u[0], v[0]) : Long.compare(u[1], v[1]));
long ans = 0;
for (int p = 0; p < n; p++) {
    long x1 = pts[p][0], y1 = pts[p][1];
    for (int q = p + 1; q < n; q++) {
        long x2 = pts[q][0], y2 = pts[q][1];
        if (x2 > x1 && y2 > y1 && have.contains(x1 * B + y2) && have.contains(x2 * B + y1)) ans++;
    }
}
```

Here the coordinates are `long` from the moment they are read, so `pt[0] * B` is a 64-bit product. The `HashSet<Long>` boxes each key; with at most 2000 pegs and about `2 · 10^6` lookups that is comfortable.

**Why is it correct?** Every plot has 1 lower-left corner `(x1, y1)` and 1 upper-right corner `(x2, y2)` with `x1 < x2` and `y1 < y2`, and both are pegs. Our loops try that pair (after sorting, the peg with the smaller `x` comes first), see that `(x1, y2)` and `(x2, y1)` are in the set, and count it. Any other pair of corners of the same plot shares an `x` or a `y`, or has the second peg south-east of the first, so it fails `x2 > x1 and y2 > y1`. So each plot is counted exactly once. In the other direction, a counted pair has 4 pegged corners and positive width and height, so it is a real plot.

**Complexity boxes.** The brute force is O(n^3). The hash set makes each pair O(1), so O(n^2) in all, about `2 · 10^6` cheap steps. Could we do better? For special shapes of input, yes (see the follow-ups), but the number of plots itself can be close to `10^6`, and in the worst case we look at each candidate diagonal once. O(n^2) for `n = 2000` is well inside the limits.

## Writing The Solution

Checks before you trust the code:

- Is `B` larger than every `y`? `B = 10^9 + 1` is; `B = 10^9` would make `(x, 10^9)` and `(x + 1, 0)` share a key.
- Is the key computed in 64 bits, including the multiplication?
- Are both comparisons strict, `x2 > x1` and `y2 > y1`?
- Is each plot reached through 1 diagonal only?
- Does the code work when `n < 4`? The loops simply find nothing and print `0`.
- Does the inner loop skip the peg itself? With `q > p` it does; with 2 full loops, `x2 > x1` already rejects `q = p`.

**About the input size.** At most 2000 lines of 2 numbers, under 40 KB. Fast input is still a good habit: `ios::sync_with_stdio(false)` and `cin.tie(nullptr)` in C++, the `In` class in Java. The heavy part is the `2 · 10^6` pair checks, and they are cheap.

**Which set?** In C++ you could also store `pair<long long, long long>` in a `set`, the sorted tree from the lesson. Each lookup is then O(log n), about 11 comparisons of pairs for 2000 pegs, so `2 · 10^6` diagonals cost about `4 · 10^7` steps: still fast. `unordered_set<pair<...>>` does not compile without your own hash function, which is one more reason the number key is popular. In Java, a `HashSet<Point>` with `record Point(long x, long y)` is the cleanest choice; a `HashSet<long[]>` is a trap, because arrays use identity for `equals`, so `contains(new long[]{x, y})` is always false and the program prints 0.

**Stress test it.** A brute force with the plain list is 10 lines. Compare it with the fast version on random tests with 5 to 30 pegs in a tiny square like `0..5`, where plots are frequent. Add tests with all pegs on 1 or 2 lines for the flat case. And add 1 hand-made test with coordinates near `10^9` to make sure the key does not overflow; random small tests will never find that bug.

[[code-tabs]]

The C++ and Java programs match line by line. The C version has no hash set, so it uses another tool from this chapter's lesson: sort the keys once and find a corner with binary search, O(log n) per lookup, still fast enough for `2 · 10^6` lookups. The JavaScript version cannot use the number key, because a `Number` is exact only up to `2^53`, about `9 · 10^15`, and our keys reach `10^18`. It keeps a `Map` from each `x` to a `Set` of the `y` values on that line, which is a pair key in 2 levels.

## Testing / Reflection

Let's run the code on Sample 1 and watch each peg take its turn as the lower-left corner.

[[visual:pegged-plots-dry-run]]

`(1, 1)` finds its plot with `(5, 4)`, and `(5, 4)` finds its plot with `(8, 7)`. Every other diagonal misses a corner, and the answer is `2`.

**Time complexity:** O(n^2) pair checks, each O(1) on average with a hash set, plus O(n log n) for sorting. For `n = 2000` that is about `2 · 10^6` checks, against about `4 · 10^9` steps for the list search.

**Space complexity:** O(n) for the pegs and the set.

Interesting observations:

- **A shape is often fixed by a small part of it.** A rectangle by 1 diagonal, a square by 1 side and a direction, a circle by 3 points. Searching for that part and checking the rest is a common counting pattern.
- **Pick the part so each shape has exactly 1.** The lower-left/upper-right diagonal is unique; "any diagonal" is not.
- **A pair becomes 1 number with `x · B + y`.** It needs `B` larger than every `y`, non-negative coordinates (or a shift to make them so), and 64-bit arithmetic.
- **The lookups dominate.** The loops are simple; what matters is that "is this point a peg?" is O(1).
- **Sorting is a free speed-up here, not the idea.** It lets the inner loop start after `p`, but the correctness comes from the strict diagonal rule, which works in any order.
- **Strictness is geometry.** `<` versus `≤` is the difference between a rectangle and a segment.

How we tested it:

- The brute force checked every small test.
- Sample 3 and the random grids catch counting each plot twice.
- Sample 2 and tests with all pegs on 1, 2 or 3 lines catch flat plots.
- Tests with 3 corners of a plot and a decoy peg whose 32-bit wrapped key equals the key of the missing corner catch a key computed in `int` arithmetic.
- A plot with corners at 0 and `10^9` checks the largest keys.
- A full grid of 1980 pegs gives the largest count, 936540.
- 2000 pegs on a rising band, where almost every pair is a diagonal, make the O(n^3) search run for seconds.

Common mistakes:

- Counting each plot through both diagonals.
- Using `≥` and counting flat plots.
- Computing the key in 32-bit arithmetic, or with `B = 10^9`.
- Assuming the pegs are sorted when they are not.
- Using a list instead of a set for the corner check.

Related problems in this chapter: `distinct-cells-on-walk` (a point as a key in a set), `most-stalls-in-one-line-of-sight` (a direction as a key) and `distinct-directions-between-posts` (all pairs of points, each pair turned into a key).

Interview follow-ups:

- **What if `n` is `10^5` but there are only a few distinct x values?** Group the pegs by column. For each column, every pair `(y1, y2)` of its pegs is a "vertical side". Count how many earlier columns had the same pair, with a map from the pair to a count: each match is 1 plot. The work is the sum of (column size)^2.
- **What if we count squares only?** Fix the lower-left corner and the side length from the diagonal: the pair is a square diagonal only when `x2 - x1 = y2 - y1`. The rest is the same.
- **What if the rectangles may be tilted?** Then 2 points no longer fix the shape. A known trick: group pairs of points by their midpoint and length; 2 pairs with the same midpoint and length are the diagonals of a rectangle.
- **What if coordinates can be negative?** Shift them by `10^9` first, so they are all non-negative, and widen `B` to `2 · 10^9 + 1`. The key still fits in 64 bits.
- **What if we want the plot with the largest area, not the count?** Use the same loops and keep the maximum of `(x2 - x1) · (y2 - y1)` over the counted diagonals. The area can reach `10^18`, so it needs 64 bits too. If no plot exists, decide with the interviewer what to print, for example 0.
- **What if pegs are added 1 at a time and you must report the count after each?** A new peg `(x, y)` can be the lower-left, upper-right, upper-left or lower-right corner of new plots; count each role with the same set, in O(n) per new peg.

**Revision card:** lower-left `(x1, y1)` and upper-right `(x2, y2)` with `x1 < x2`, `y1 < y2`; check `(x1, y2)` and `(x2, y1)` in a hash set of keys `x · (10^9 + 1) + y` in 64 bits; O(n^2); never `≥`, never both diagonals, never an `int` key.

**To count shapes, name each shape by exactly 1 small part of it, try every possible part, and let a hash set check the rest in O(1).**
