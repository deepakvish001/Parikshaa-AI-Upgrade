## Problem

**Given the heights `h[1..n]` of brick columns standing side by side on a roof, each 1 unit wide, find how much rainwater stands on the roof. Column `i` holds `min(L, R) - h[i]`, where `L` is the tallest column in `1..i` and `R` the tallest in `i..n`. Print the total.**

```
Input:
8
3 0 2 0 4 1 0 2

Output:
10
```

Columns 2, 3 and 4 sit between a wall of 3 on the left and a wall of 4 on the right. The water there rises to 3, the lower wall, so they hold `3 + 1 + 3 = 7`. Columns 6 and 7 sit between a wall of 4 and a wall of 2, so the level is 2 and they hold `1 + 2 = 3`. The total is 10.

## Understand The Problem

Let's not jump to code. Picture the row from the side, as a bar chart. Water fills every dip, and it stays only where it has a wall on **both** sides. That is the whole physics of the problem, and the formula in the statement says it exactly:

- **`L`, the left wall of column `i`:** the tallest column from the left edge up to `i`, the column itself included.
- **`R`, the right wall of column `i`:** the tallest column from `i` to the right edge, the column itself included.
- **The level:** `min(L, R)`. Water rises until it can spill over the lower of the 2 walls, exactly like the sheet between 2 poles in `container-max-water`.
- **The water above column `i`:** `min(L, R) - h[i]`. Because both `L` and `R` include `h[i]` itself, the level is never below `h[i]`, so this is never negative. A column that is the tallest on one side holds 0.

Here is Sample 1, column by column:

| column | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| h | 3 | 0 | 2 | 0 | 4 | 1 | 0 | 2 |
| L | 3 | 3 | 3 | 3 | 4 | 4 | 4 | 4 |
| R | 4 | 4 | 4 | 4 | 4 | 2 | 2 | 2 |
| level | 3 | 3 | 3 | 3 | 4 | 2 | 2 | 2 |
| water | 0 | 3 | 1 | 3 | 0 | 1 | 2 | 0 |

The water row adds up to 10.

Unlike `container-max-water`, **every column matters here.** In that problem 2 poles made 1 tank and the poles between them were ignored. Here every column is both a floor (its own height) and possibly a wall for its neighbours.

> **Note:** In an interview, draw the bar chart and pour the water by hand before you say any algorithm. Ask: "Does water beyond the first and last column count?" Here it does not: it runs off the roof. That 1 answer decides whether the outer columns can hold water, and it is the source of 2 of the wrong solutions below.

The shape of the solution, before we know it:

```
read n and h[1..n] -> for each column find L and R somehow -> add min(L, R) - h[i] -> print the total
```

### Questions about the input

- How many columns? **From 1 to 2 · 10^5.** With 1 or 2 columns there is no dip, so the answer is 0.
- How tall can a column be? **From 0 to 10^9.** A height of 0 is bare roof.
- Sorted? **No.** The order is the order on the roof, and it matters.
- Can heights repeat? **Yes.** Equal walls are common, and they need care when we decide which side to move.

### Questions about the output

- How many numbers? **Exactly 1:** the total water.
- Can it be 0? **Yes:** heights that only rise, only fall, a single peak, or all equal.
- How big? The level is at most `10^9`, and at most `n - 2` columns can hold water. So the total is below `2 · 10^5 · 10^9 = 2 · 10^14`. **The total needs 64 bits:** `long long` in C++, `long` in Java. Sample 3 already gives `3 · 10^9`, past the `int` limit of `2,147,483,647`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's pour water on a few roofs first.

**Example 1:** Sample 1, `h = 3 0 2 0 4 1 0 2` → `10`.

**Why this example?** It has 2 pools with different levels, 3 on the left of the tallest column and 2 on its right. A method that uses one level for the whole roof gets it wrong. It also has a column inside a pool (`h = 2` in column 3) that holds less water than its neighbours.

**Example 2:** `h = 5 4 3 2 1` → `0`.

**Why this example?** No column has a taller column on its right, so every drop runs off the right edge. It checks that we never count water above the outer walls: column 5 has nothing to its right, and column 1 nothing to its left.

**Example 3:** `h = 2 7 1 4 0 3` → `6`.

**Why this example?** The tallest column, 7, is near the left. To its right, column 3 holds `4 - 1 = 3` and column 5 holds `3 - 0 = 3`. The level on the right of the 7 is never 7, because the right walls (4 and 3) are lower. A method that fills everything to the tallest column would add a lot of water that is not there.

**Example 4:** `h = 0 3 0 0 3 0` → `6`.

**Why this example?** Bare roof at both ends holds nothing, even though it is lower than everything else. Only the 2 cells between the 3s hold water, `3 + 3 = 6`.

Let's start from index 0 and do Example 1 by hand, column by column, the slow way: for each column, look left for its tallest wall, look right for its tallest wall, take the lower one.

- Column 1, `h = 3`: left part `3` → `L = 3`. Right part `3 0 2 0 4 1 0 2` → `R = 4`. Level 3, water `3 - 3 = 0`.
- Column 2, `h = 0`: `L = max(3, 0) = 3`, `R = 4`. Level 3, water 3.
- Column 3, `h = 2`: `L = 3`, `R = 4`. Water `3 - 2 = 1`.
- Column 4, `h = 0`: `L = 3`, `R = 4`. Water 3.
- Column 5, `h = 4`: `L = 4`, `R = 4`. Water 0.
- Column 6, `h = 1`: `L = 4`, `R = max(1, 0, 2) = 2`. Water `2 - 1 = 1`.
- Column 7, `h = 0`: `L = 4`, `R = 2`. Water 2.
- Column 8, `h = 2`: `L = 4`, `R = 2`. Water 0.

The total is `0 + 3 + 1 + 3 + 0 + 1 + 2 + 0 = 10`.

Observations:

- **The water of a column depends only on 2 maxima,** the one to its left and the one to its right. Nothing else about the row matters.
- **`L` only grows as we move right.** `L` of column `i + 1` is the larger of the `L` of column `i` and `h[i + 1]`. It is a running maximum.
- **`R` only grows as we move left,** in the same way from the other end.
- **The level is the lower of the 2 walls.** So for each column, only the lower side really matters. If we somehow knew which side is lower, we would need only that side's maximum.
- **The tallest column splits the roof.** Left of it, the right wall is at least the tallest column, so the level is just `L`. Right of it, the level is just `R`.

**A wrong turn first.** "Water rises to the tallest column, so each column holds `max(h) - h[i]`." On Example 1 that gives `1 + 4 + 2 + 4 + 0 + 3 + 4 + 2 = 20`. **But this gives the wrong answer!** The answer is 10. To the right of the 4, the right wall is only 2, so the water there spills over the 2. On Example 2 it is worse: it prints 10 for a roof that holds nothing, because it fills the slope as if the roof had a wall of 5 beyond the last column. **Lesson: water needs a wall on both sides. One global maximum is a wall on one side only.**

**A second wrong turn.** "Take the tallest column strictly left of `i` and strictly right of `i`, and add `min(left, right) - h[i]`." That is the textbook formula with 1 detail changed: the column itself is not included. Now column 1 of Example 1 has no columns on its left, so its left wall counts as 0, and it adds `min(0, 4) - 3 = -3`. Column 5, the peak, adds `min(3, 2) - 4 = -2`. **But this gives the wrong answer!** The total comes out as 3, not 10. The outer walls and the peaks have no water above them, and here they subtract water. **Lesson: either include the column in both maxima, or clamp each column's water at 0. A negative amount of water is a sign of a broken formula, not a small detail.**

### Brute force

The hand run is already an algorithm: for every column, scan left for the tallest, scan right for the tallest, add the difference.

```
water = 0
for i = 1 .. n:
    L = max of h[1..i]
    R = max of h[i..n]
    water += min(L, R) - h[i]
print water
```

It is clearly correct: it is the formula of the statement, computed literally, with a 64-bit total.

How slow is it? Each column scans the whole row, `n` steps, so the total is `n^2` steps. For `n = 2 · 10^5` that is `4 · 10^10` steps. Our C++ version takes about 7.6 seconds already at `n = 10^5`, and about 4 times that at `2 · 10^5`. The limit is 1 second.

Where is the waste? Column `i + 1` scans almost the same left part as column `i`, just 1 column longer. The left maximum of `i + 1` is the left maximum of `i` with 1 more number. We recompute it from scratch every time.

### Better

Since `L` is a running maximum, compute all of them once, from left to right, and all the `R` values once, from right to left:

```
pre[1] = h[1];  pre[i] = max(pre[i - 1], h[i])
suf[n] = h[n];  suf[i] = max(suf[i + 1], h[i])
water = sum over i of min(pre[i], suf[i]) - h[i]
```

For Example 1: `pre = 3 3 3 3 4 4 4 4` and `suf = 4 4 4 4 4 2 2 2`, which are exactly the `L` and `R` rows of the table. The minimum row is `3 3 3 3 4 2 2 2`, and the water is `0 3 1 3 0 1 2 0`, total 10.

This is O(n) time, 3 passes. It uses 2 extra arrays of `n` numbers, so O(n) extra space. For this problem that is completely fine, and in a contest it is often the version to write first, because it is hard to get wrong. Our C reference uses it (with `pre` kept as 1 running variable).

But can we drop the arrays? The observation about "only the lower side matters" says yes.

### Optimal

Put a left finger `l` on column 1 and a right finger `r` on column `n`. Keep `left_max`, the tallest column seen from the left so far (`h[1..l]`), and `right_max`, the tallest seen from the right (`h[r..n]`).

**The key question: for which column do we already know the answer?** Look at the 2 columns under the fingers.

- **If `h[l] < h[r]`:** column `r` is a wall of height `h[r]` standing to the right of column `l`. So the true right wall of column `l` is at least `h[r]`, which is more than `h[l]`. What about the left wall? It is `left_max` after we include `h[l]`. And `left_max` is at most `h[r]` too (we will see why in a moment). So the level of column `l` is exactly `left_max`, and its water is `left_max - h[l]`. We add it, and column `l` is settled. Move `l` right.
- **Otherwise, `h[l] ≥ h[r]`:** the same story mirrored. Column `l` is a wall at least as tall as `h[r]` on the left of column `r`, so the level of column `r` is `right_max` (after including `h[r]`). Add `right_max - h[r]` and move `r` left.

We stop when the fingers meet. The column where they meet is a tallest column of the roof, and it holds 0, so it needs no step of its own.

**Why is `left_max ≤ h[r]` when we move the left finger?** Here is the invariant: **every column the fingers have already passed is at most as tall as the taller of the 2 columns under the fingers.** At the start nothing is passed, so it is true. A finger leaves its column only when that column is the lower one (or tied), so the column it leaves is at most as tall as the other finger's column, which stays put. And the taller of the 2 finger columns never gets shorter, because the finger standing on it does not move in that step. So the invariant stays true after every step. Now, when we settle column `l` with `h[l] < h[r]`, the taller finger column is `h[r]`. Every passed column on the left is at most `h[r]`, and `h[l] < h[r]` too, so `left_max ≤ h[r] ≤ R`. Therefore `min(L, R) = L = left_max`.

Put shortly: **the lower side is settled by its own running maximum, because a taller wall is guaranteed on the other side.** It is the same "drop the limiting end" idea as in `container-max-water`: the lower column is the bottleneck, so it is the one we can finish.

Let's walk Example 1, `h = 3 0 2 0 4 1 0 2`, with positions 1 to 8:

| step | l | r | h[l] | h[r] | side | max after update | water here | total |
|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 8 | 3 | 2 | right | `right_max = 2` | 0 | 0 |
| 2 | 1 | 7 | 3 | 0 | right | `right_max = 2` | 2 | 2 |
| 3 | 1 | 6 | 3 | 1 | right | `right_max = 2` | 1 | 3 |
| 4 | 1 | 5 | 3 | 4 | left | `left_max = 3` | 0 | 3 |
| 5 | 2 | 5 | 0 | 4 | left | `left_max = 3` | 3 | 6 |
| 6 | 3 | 5 | 2 | 4 | left | `left_max = 3` | 1 | 7 |
| 7 | 4 | 5 | 0 | 4 | left | `left_max = 3` | 3 | 10 |

The fingers meet at column 5, the tallest column (4), and the total is 10. In steps 1 to 3 the right finger works, because column 1 (height 3) is taller than everything on the right side: it guarantees the left wall, and `right_max = 2` decides. In step 4 the right finger reaches the 4, which is taller than the 3, so now the left side is the lower one and the left finger works.

**A third wrong turn.** Someone writes the 2-finger loop but settles the finger on the **taller** column, with the feeling that "the taller side is the safe one". Take Example 3, `h = 2 7 1 4 0 3`. Step 1: `h[1] = 2` is lower than `h[6] = 3`, so this version settles column 6 (0 water) and moves `r`. Then the left finger is on the taller side every time: column 1 holds 0, column 2 (the 7) holds 0, and column 3 is settled with `left_max = 7`, so it adds `7 - 1 = 6`. Column 4 adds `7 - 4 = 3`. The total is 9. **But this gives the wrong answer!** The answer is 6. Column 3 really sits between a 7 and a 4, so its level is 4, not 7: the left maximum was used for a column whose right side is the lower one. **Lesson: the side you settle must be the one whose level you know for sure, and that is the lower side.** Comparing `left_max` and `right_max` instead of `h[l]` and `h[r]` also works, as long as you then settle the side with the smaller maximum; just do not mix the 2 versions.

> **Note:** With 2 pointers, write the invariant in 1 sentence before you code. Here: "the column under the other finger is a wall at least as tall as everything settled so far". If the sentence is true at the start and each step keeps it true, the code is correct. If you cannot write it, test against the brute force before you trust the loop.

**C++.**

```cpp
int l = 0, r = n - 1;
long long leftMax = 0, rightMax = 0, water = 0;
while (l < r) {
    if (h[l] < h[r]) {
        leftMax = max(leftMax, h[l]);
        water += leftMax - h[l];
        l++;
    } else {
        rightMax = max(rightMax, h[r]);
        water += rightMax - h[r];
        r--;
    }
}
```

The maximum is updated **before** the water is added, so `leftMax - h[l]` is never negative: if `h[l]` is a new maximum, the column holds 0. That 1 ordering detail is what keeps the outer walls and the peaks at 0.

**Java.**

```java
int l = 0, r = n - 1;
long leftMax = 0, rightMax = 0, water = 0;
while (l < r) {
    if (h[l] < h[r]) {
        leftMax = Math.max(leftMax, h[l]);
        water += leftMax - h[l];
        l++;
    } else {
        rightMax = Math.max(rightMax, h[r]);
        water += rightMax - h[r];
        r--;
    }
}
```

`water` is a `long`. The heights are kept in a `long[]` too, so every subtraction is 64-bit; with an `int` total, the roof of Sample 3 already wraps around.

**Complexity boxes.** The brute force is O(n^2). Sorting does not help: the water depends on where the walls stand. O(n) with O(n) space comes from 2 running maxima (the Better version). O(n) with O(1) space comes from the 2 fingers, each step settling 1 column. O(n) is the best possible, because every column's height has to be read.

## Writing The Solution

Sanity checks first:

- Do the fingers start at both ends, and does the loop run while `l < r`?
- Is the finger on the **lower** column the one that moves?
- Is the maximum updated with `h[l]` (or `h[r]`) **before** the water is added, so no column adds a negative amount?
- Is the total 64-bit, and are the subtractions done in 64-bit?
- Does `n = 1` work? The loop does not run, and 0 is printed.
- On a tie, `h[l] = h[r]`, does exactly 1 finger move? (Our code moves `r`.)

**About the input size.** Up to 2 · 10^5 numbers, so C++ uses `ios::sync_with_stdio(false)` with `cin.tie(nullptr)`, and Java uses the `In` class instead of `Scanner`. The output is 1 number.

**Test it against the brute force.** A stress test with random rows of 1 to 8 columns and heights 0 to 4 finds the no-clamp mistake and the global maximum mistake in the first few tries, because almost every random row has a slope at one end. It also checks the tie rule thoroughly, since small heights repeat a lot. It cannot find the `int` overflow; for that the hidden tests have rows with walls of `10^9` at both ends.

[[code-tabs]]

The C++, Java, Python and JavaScript references are the 2-finger version, line for line the same. The C reference is the Better version with a suffix-max array and a running prefix maximum, which gives the same answers and shows the O(n) space approach in full. JavaScript numbers hold whole numbers exactly up to about `9 · 10^15`, and our largest total is about `2 · 10^14`.

## Testing / Reflection

Let's run the code on Sample 1. Watch which finger moves: first the right one, while column 1 guards the left side, then the left one, once the right finger stands on the 4.

[[visual:school-roof-dry-run]]

The right finger adds 0, 2 and 1, the left finger adds 0, 3, 1 and 3, and the fingers meet on the column of height 4. The total is 10.

**Time complexity:** O(n). Each step settles 1 column and moves 1 finger, so the loop runs `n - 1` times with O(1) work. For `n = 2 · 10^5` that is about `2 · 10^5` steps, against about `4 · 10^10` for the brute force.

**Space complexity:** O(1) besides the heights: 2 fingers, 2 maxima and the total. The Better version uses O(n) for the 2 arrays.

Interesting observations:

- **Running maxima are prefix sums with `max` instead of `+`.** The Better version is the prefix-sum pattern of the previous chapters, with a different operation.
- **Only the lower side matters.** That single fact is what lets 2 fingers replace 2 arrays.
- **The fingers always meet on a tallest column.** A finger never moves off a column that is taller than the other finger's column, so a global maximum is never passed.
- **Water levels form "steps".** Left of the tallest column the level is the running maximum from the left; right of it, the running maximum from the right. The level never goes down towards the tallest column.
- **The outer columns never hold water.** Their own height is their left (or right) wall, so their level is their height.

How we tested it:

- The brute force checked every small test.
- Rows with the tallest column near the left end and low columns beyond the right wall catch the global maximum mistake.
- Every row whose first or last column is not 0 catches the no-clamp mistake, which subtracts water above the outer walls.
- Heights that only rise, only fall, or form 1 mountain check that the answer can be 0.
- Rows of `9 0 9 0 ...` check many separate pools.
- Walls of `10^9` at both ends of 2 · 10^5 columns give about `2 · 10^14`, which catches `int`.
- 2 · 10^5 columns catch the O(n^2) scan.

Common mistakes:

- Filling everything up to the global maximum.
- Leaving the column itself out of `L` and `R` and forgetting to clamp at 0.
- Adding the water **before** updating the maximum, which gives negative water on a new maximum.
- Moving the finger on the taller column.
- Keeping the total in a 32-bit `int`.

Related problems in this chapter: `container-max-water` (2 poles and the poles between ignored; the same "drop the lower side" move), `two-strings-backspace-compare` (2 pointers walking from the back, another way of not building extra arrays) and `squares-of-sorted-signed` (2 fingers at the ends, filling the answer from the larger side).

Interview follow-ups:

- **What if the roof is 2D, a grid of heights?** Water can now escape in 4 directions, and the 2-finger trick no longer works. The usual method starts from all boundary cells in a min-heap and grows inward, O(R · C · log(R · C)).
- **What if heights change, 1 column at a time, and you must answer after each change?** Recomputing is O(n) per change. A segment tree over maxima helps to find walls, but the total is harder; discuss the trade-off.
- **What if you must also print how many separate pools there are?** Walk the level array and count maximal runs of columns with water above 0.
- **What if the roof's edges have walls of height `E`?** Then start `left_max` and `right_max` at `E` instead of 0, and the outer columns can hold `E - h[i]`.
- **Can you do it in 1 pass with a stack?** Yes: a monotonic stack fills water layer by layer, horizontally. It is O(n) time and O(n) space; it is worth knowing, but the 2 fingers are simpler here.

**Revision card:** level of column `i` = `min(tallest in 1..i, tallest in i..n)`; Better: prefix max and suffix max arrays; Optimal: fingers at both ends, settle the lower side with its own running max (update the max first), move it; 64-bit total; never the global maximum, never negative water.

**When a value depends on the best wall on each side, you only need the lower side, and a taller wall on the other side is enough proof to settle a column for good.**
