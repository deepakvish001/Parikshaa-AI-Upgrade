## Problem

**Given `n` plot prices and a band `[L, R]`, count the pairs of different plots `i < j` whose total price `a[i] + a[j]` is at least `L` and at most `R`. Do it for `t` separate villages.**

```
Input:
1
5 6 9
4 1 7 3 5

Output:
5
```

Sorted, the prices are `1 3 4 5 7`. The pairs inside the band are `1 + 5 = 6`, `1 + 7 = 8`, `3 + 4 = 7`, `3 + 5 = 8` and `4 + 5 = 9`: 5 pairs. Notice that `1 + 5` sits exactly on `L = 6` and `4 + 5` sits exactly on `R = 9`. Both ends of the band count.

## Understand The Problem

Let's not jump to the solution. A counting problem is easy to get almost right, and "almost right" here means a wrong number with no crash and no warning. So let's take the statement apart slowly.

- **A deal is 2 different plots.** Not 1 plot, not 3. A plot cannot be bought twice, so the pair `(i, i)` never counts, even if `2 · a[i]` is inside the band.
- **Order does not matter.** Plots 2 and 5 are the same deal as plots 5 and 2. We count each unordered pair once, which is what `i < j` says.
- **Equal prices are still different plots.** 4 plots that all cost 5 rupees make 6 different deals, not 1.
- **Both ends of the band are allowed.** A total of exactly `L` counts, and so does a total of exactly `R`.
- **We print a count, not the pairs.** This matters a lot: since we never print indexes, we are free to reorder the prices.
- **There are `t` villages.** Each one has its own list and its own band, and the answers do not mix.

> **Note:** In an interview, ask these questions out loud before you write anything: "Is `(i, i)` allowed? Is `(i, j)` the same as `(j, i)`? Are the ends of the band included?" Each answer changes the count. An interviewer often leaves one of them vague on purpose to see if you ask.

Here is the shape of the program before we know the idea:

```
read t
for each village:
    read n, L, R and a[1..n]
    count = number of pairs i < j with L <= a[i] + a[j] <= R
    print count
```

We do not know how to compute `count` fast yet, but we know the input, the output and the loop around it.

### Questions about the input

- How many villages? **From 1 to 10^4.**
- How many plots in one village? **From 1 to 2 · 10^5.** A village can have just 1 plot, and then it has no pair at all.
- How many plots in all villages together? **At most 2 · 10^5.** This is the key limit. Many small villages, or 1 huge village, but never more than 2 · 10^5 prices to read in total.
- Are the prices sorted? **No.** They come in any order.
- Can prices repeat? **Yes.** Equal prices are different plots.
- How big is a price? **From 1 to 2 · 10^9.** It is never 0 and never negative.
- How big can `L` and `R` be? **From 1 to 4 · 10^9,** with `L ≤ R`. The largest possible sum of 2 prices is exactly `4 · 10^9`, so the band can cover every pair.

> **Note:** These questions look small, but each answer steers the solution. "No negative prices" will let us reason with sorted order without surprises. "The sum of n is capped" decides what time is allowed. "Prices up to 2 · 10^9" decides the type of every variable.

### Questions about the output

- How many lines? **Exactly `t`,** 1 per village, in input order.
- Can the answer be 0? **Yes,** for a village with 1 plot or with no pair inside the band.
- How big can the answer get? A village with `n` plots has `n · (n − 1) / 2` pairs. For `n = 2 · 10^5` that is `19,999,900,000`, about `2 · 10^10`. **That does not fit in a 32-bit `int`,** whose largest value is `2,147,483,647`.
- How big can a sum get? `2 · 10^9 + 2 · 10^9 = 4 · 10^9`. **That does not fit in an `int` either.** Each price alone fits (2 · 10^9 is below 2,147,483,647), which is exactly what makes this trap sneaky: you can read the prices into `int` and only the addition breaks.

So the plan is: 64-bit everywhere. `long long` in C++, `long` in Java. Python integers never overflow, and JavaScript numbers are exact up to about 9 · 10^15, which is far above our largest count.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few villages by hand first.

**Example 1:** prices `4 1 7 3 5`, band `[6, 9]` → `5`.

**Why this example?** It is Sample 1. It has 5 plots, which is 10 pairs: small enough to list on paper, big enough for a pattern. Some sums fall below the band, some above, some inside, and 2 sit exactly on the ends. The prices come unsorted, as in the real input.

**Example 2:** prices `5 5 5 5`, band `[10, 10]` → `6`.

**Why this example?** Every price is equal and the band is a single value. It checks that equal prices give different pairs (6 of them, the number of ways to choose 2 plots out of 4) and that a band with `L = R` works.

**Example 3:** prices `5 6 1`, band `[10, 12]` → `1`.

**Why this example?** It is the "same plot twice" trap. `5 + 5 = 10` and `6 + 6 = 12` are inside the band, but each of them uses 1 plot twice. Only `5 + 6 = 11` is a real deal. A solution that lets a plot pair with itself prints 3.

**Example 4:** prices `2000000000 1500000000 1000000000`, band `[3000000000, 4000000000]` → `2`.

**Why this example?** The sums are 3.5 · 10^9, 3 · 10^9 and 2.5 · 10^9. All 3 are bigger than an `int` can hold. A solution with `int` sums sees negative numbers and counts the wrong pairs.

Let's start from index 0 and do Example 1 by hand, the plain way: every pair, in the input order `4 1 7 3 5`.

- `a[0] + a[1] = 4 + 1 = 5`; 5 < 6, outside.
- `a[0] + a[2] = 4 + 7 = 11`; 11 > 9, outside.
- `a[0] + a[3] = 4 + 3 = 7`; inside. Count 1.
- `a[0] + a[4] = 4 + 5 = 9`; 9 = R, inside. Count 2.
- `a[1] + a[2] = 1 + 7 = 8`; inside. Count 3.
- `a[1] + a[3] = 1 + 3 = 4`; outside.
- `a[1] + a[4] = 1 + 5 = 6`; 6 = L, inside. Count 4.
- `a[2] + a[3] = 7 + 3 = 10`; outside.
- `a[2] + a[4] = 7 + 5 = 12`; outside.
- `a[3] + a[4] = 3 + 5 = 8`; inside. Count 5.

The answer is 5. That hand run is already the brute force: 2 loops, `i` from 0 and `j` from `i + 1`, so each pair is checked once and no plot pairs with itself.

**Example 5:** 1 plot of price 7, band `[1, 100]` → `0`.

**Why this example?** It is the "no answer" case. The band is wide, but there is nothing to pair with. The program must still print a line, `0`, and must not read past the village or crash on an empty range of indexes.

Observations so far:

- **Only the multiset of prices matters.** The answer does not depend on where a price stands in the list. If we sort the prices, the number of pairs inside the band stays the same, because sorting only renames the plots.
- **The band has 2 ends, and that makes it awkward.** A pair can fail by being too small or by being too big.
- **"At most x" is a monotone question.** If a pair has sum ≤ x, then making either price smaller keeps it ≤ x. That is the kind of question sorted data and 2 pointers handle well.
- **The answer can be huge.** We must count pairs in bulk, never one by one, if we want to be fast.

### Brute force

Write down what we did by hand.

```
count = 0
for i = 0 .. n - 1:
    for j = i + 1 .. n - 1:
        if L <= a[i] + a[j] <= R:
            count += 1
```

It is clearly correct. `j` starts at `i + 1`, so each unordered pair is seen exactly once and `(i, i)` is never seen. The test uses both ends with `<=`. The sum must be 64-bit.

How slow is it? One village of `n` plots costs `n · (n − 1) / 2` checks. The sum of `n` is capped at `2 · 10^5`, but nothing stops all of it from sitting in 1 village. Then the brute force does about `2 · 10^10` checks. At roughly 10^9 simple steps per second, that is 20 seconds or more against a 1 second limit. On our judge machine the C++ brute force needs tens of seconds on the largest tests.

> **Note:** "The sum of n over all test cases is at most 2 · 10^5" does **not** save a quadratic solution. It protects a solution that is fast per element from being run 10^4 times on full arrays. It says nothing about how big 1 village can be. Always plan for the worst case: 1 test case that uses the whole budget.

The brute force is still useful. It is the checker we trust on small inputs, and it shows the true meaning of the problem.

### Optimal

What could be better than O(n^2)? The complexity boxes are: O(n log n) usually means sorting (or a heap, or binary search done `n` times); O(n) means 1 pass with O(1) work per step. Our first observation says sorting is allowed. So let's sort and see what the order gives us.

**A wrong turn first.** We just learned opposite-end pointers for "is there a pair with sum exactly K?" So let's try 1 walk for the whole band: `l` at the cheapest plot, `r` at the dearest. If `a[l] + a[r] < L`, the sum is too small, move `l` right. If `a[l] + a[r] > R`, the sum is too big, move `r` left. If it is inside the band, count it... and then what? Count 1 and move which pointer?

Try it on Example 1, sorted `1 3 4 5 7`, band `[6, 9]`:

- `1 + 7 = 8`, inside. Count 1. Move `l`, say.
- `3 + 7 = 10`, too big. Move `r`.
- `3 + 5 = 8`, inside. Count 2. Move `l`.
- `4 + 5 = 9`, inside. Count 3. Move `l`. Now `l = r`, stop.

It prints 3. **But this gives the wrong answer!** The answer is 5. It missed `1 + 5 = 6` and `3 + 4 = 7`. When `1 + 7` was inside the band, `1 + 5` and `1 + 4` might be inside too, and moving `l` threw them away. Moving `r` instead would throw away `3 + 7`-style pairs on the other side. When a pair lands inside a band, there is no safe pointer to move: the plot at `l` may have many partners in the band, and the plot at `r` may have many too.

**Lesson: 2 pointers can discard a plot only when it is useless for every partner left. With a band, "too small" and "too big" pull in opposite directions, so turn the band into questions with 1 end.**

**Step 1: split the band.** Let `count(x)` be the number of pairs `i < j` with `a[i] + a[j] ≤ x`. Every pair with sum ≤ R either has sum ≤ L − 1 or has sum from L to R, and never both. So

```
pairs with L <= sum <= R  =  count(R) - count(L - 1)
```

This works because all sums are whole numbers: "sum ≥ L" is the same as "not sum ≤ L − 1". It is the same trick as `pre[r] - pre[l - 1]` from prefix sums, and the `- 1` is there for the same reason: we want to remove what is strictly below the band, not what is at its lower end.

Check on Example 1: the sums are `4 5 6 7 8 8 9 10 11 12`. `count(9) = 7` (from 4 to 9), `count(5) = 2` (4 and 5). `7 − 2 = 5`. Correct.

**Step 2: count(x) with 2 pointers.** Sort `a`. Put `l = 0` (cheapest) and `r = n − 1` (dearest). Look at `a[l] + a[r]`.

- **If `a[l] + a[r] ≤ x`:** the plot `l` fits with `r`. But every plot between `l + 1` and `r` costs at most `a[r]`, so `l` fits with each of them too. That is `r − l` pairs in 1 step: `(l, l + 1), (l, l + 2), ..., (l, r)`. Add `r − l` to the count. Now plot `l` has been paired with every partner it can still have (everything to its right that is not already dropped), so move `l` right.
- **If `a[l] + a[r] > x`:** the plot `r` is too dear even with the cheapest plot left, `a[l]`. Every other plot left costs at least `a[l]`, so `r` is too dear with all of them. It has no partner. Move `r` left.
- **Stop when `l == r`.** Then only 1 plot is left, and a plot cannot pair with itself.

Each step moves 1 pointer by 1, so there are at most `n − 1` steps. `count(x)` is O(n) after sorting.

Let's walk `count(9)` on `1 3 4 5 7`:

| step | l | r | a[l] + a[r] | ≤ 9? | action | cnt |
|---|---|---|---|---|---|---|
| 1 | 0 | 4 | 1 + 7 = 8 | yes | add 4 − 0 = 4, l = 1 | 4 |
| 2 | 1 | 4 | 3 + 7 = 10 | no | r = 3 | 4 |
| 3 | 1 | 3 | 3 + 5 = 8 | yes | add 3 − 1 = 2, l = 2 | 6 |
| 4 | 2 | 3 | 4 + 5 = 9 | yes | add 3 − 2 = 1, l = 3 | 7 |

Now `l = r = 3`, stop. `count(9) = 7`. In step 1 the 4 pairs `1+3, 1+4, 1+5, 1+7` were counted at once, and we never looked at them separately.

**A picture that helps.** Draw a table with the sorted prices along the top and down the side, and look only at the cells above the diagonal, `i < j`: those are the pairs. Fill a cell if its sum is ≤ x. Because the prices grow to the right and downwards, the filled cells of each row form a block that starts right after the diagonal, and the blocks get shorter (never longer) as you go down. The filled part is a staircase. For `1 3 4 5 7` and `x = 9`:

| | 1 | 3 | 4 | 5 | 7 |
|---|---|---|---|---|---|
| **1** | | ✓ | ✓ | ✓ | ✓ |
| **3** | | | ✓ | ✓ | ✗ |
| **4** | | | | ✓ | ✗ |
| **5** | | | | | ✗ |

Row `1` has 4 filled cells, row `3` has 2, row `4` has 1: 7 in all. The 2 pointers walk along the edge of this staircase. "Add `r − l`, move `l` down a row" takes a whole row block at once. "Move `r` left" steps over a column that is empty from this row down. The walk never needs to look inside the staircase, which is why it is O(n) while the table has about `n^2 / 2` cells.

And `count(5)`:

| step | l | r | a[l] + a[r] | ≤ 5? | action | cnt |
|---|---|---|---|---|---|---|
| 1 | 0 | 4 | 1 + 7 = 8 | no | r = 3 | 0 |
| 2 | 0 | 3 | 1 + 5 = 6 | no | r = 2 | 0 |
| 3 | 0 | 2 | 1 + 4 = 5 | yes | add 2 − 0 = 2, l = 1 | 2 |
| 4 | 1 | 2 | 3 + 4 = 7 | no | r = 1 | 2 |

`count(5) = 2`, and the answer is `7 − 2 = 5`. It matches the hand run.

**Why no pair is skipped.** This is the part to understand, not just to trust. Keep this invariant: at any moment, every pair that has at least 1 plot outside the window `[l, r]` has already been decided, counted if its sum is ≤ x and not counted otherwise, and counted exactly once. At the start the window is everything, so nothing is decided and the invariant holds. Now look at the 2 moves.

- When we move `l` right, the plot `l` leaves the window. Its pairs with plots inside the window, `(l, l + 1) ... (l, r)`, all have sum ≤ `a[l] + a[r]` ≤ x, and we just counted all `r − l` of them. Its pairs with plots outside the window were decided before. So every pair of plot `l` is now decided.
- When we move `r` left, the plot `r` leaves the window. Its pairs with plots inside the window, `(l, r) ... (r − 1, r)`, all have sum ≥ `a[l] + a[r]` > x, so none of them count, and we add nothing. Correct again.

When the window holds 1 plot, every pair has a plot outside it, so every pair is decided. That is the whole proof. Notice where sorting was used: "every plot inside the window costs between `a[l]` and `a[r]`". Without sorting, neither move would be safe.

**Equal prices.** Do repeats break anything? Let's run Example 2, `5 5 5 5`, band `[10, 10]`. `count(10)`: `5 + 5 = 10 ≤ 10`, add 3 (l = 0, r = 3), then add 2, then add 1: 6. `count(9)`: `5 + 5 = 10 > 9`, drop `r` 3 times: 0. Answer 6. The pointers never compare plots by price to decide "same or different"; they compare positions, so 4 equal prices are 4 plots, as the statement wants.

**No plot with itself.** The loop runs `while l < r`, and the count added is `r − l`, the plots strictly to the right of `l`. In Example 3, sorted `1 5 6`, band `[10, 12]`: `count(12)`: `1 + 6 = 7 ≤ 12`, add 2, `l = 1`; `5 + 6 = 11 ≤ 12`, add 1, `l = 2 = r`, stop: 3. `count(9)`: `1 + 6 = 7 ≤ 9`, add 2, `l = 1`; `5 + 6 = 11 > 9`, `r = 1`, stop: 2. Answer `3 − 2 = 1`. The fake pairs `5 + 5` and `6 + 6` never appear.

**Big numbers.** Example 4, sorted `1000000000 1500000000 2000000000`, band `[3000000000, 4000000000]`. `count(4000000000)`: `1000000000 + 2000000000 = 3000000000 ≤ 4000000000`, add 2, `l = 1`; `1500000000 + 2000000000 = 3500000000`, fits, add 1: 3. `count(2999999999)`: `3000000000` is too big, `r = 1`; `1000000000 + 1500000000 = 2500000000` fits, add 1, `l = 1 = r`: 1. Answer `3 − 1 = 2`. Every sum here is above `2,147,483,647`. With 64-bit sums the walk is exactly the same as with small numbers; the size of the numbers changes the type, not the idea.

**Why the single walk failed, in the language of the proof.** Our invariant needs every move to finish off 1 plot: all of its pairs inside the window must be decided at the moment it leaves. With 1 end, a fitting sum decides all of `l`'s pairs (they all fit) and a failing sum decides all of `r`'s pairs (none fit). With 2 ends, a sum inside the band decides nothing: `l` with a cheaper `r` may fall below `L`, and `r` with a dearer `l` may rise above `R`. No move is safe, and that is exactly what the wrong turn ran into.

**A second wrong turn: count(L).** It is tempting to write `count(R) − count(L)`, because the band is "from L to R". On Example 1 that is `count(9) − count(6) = 7 − 3 = 4`. **But this gives the wrong answer!** `count(6)` includes the pair `1 + 5 = 6`, which sits exactly on `L` and belongs in the answer. Subtracting it removes it. **Lesson: to keep the lower end of an inclusive band, subtract everything strictly below it, which for whole numbers is `count(L − 1)`.**

> **Note:** The same `- 1` shows up in many places: `pre[r] - pre[l - 1]` for a range sum, "numbers in [L, R]" as `upto(R) - upto(L - 1)`, "subarrays with sum in a band" as `atMost(R) - atMost(L - 1)`. When you see a band, reach for "at most R minus at most L − 1" first, and check the `- 1` on a sum that sits exactly on `L`.

**Multiple villages.** Each village is sorted and counted on its own. All per-village variables, `l`, `r`, the count, the array, start fresh. The cost of a village with `n` plots is O(n log n) for the sort and O(n) for the 2 counts. Over all villages the total is O(N log N) with `N ≤ 2 · 10^5` the sum of `n`. That is a few million steps.

In code this means the counting function takes the array of the current village and nothing global. If you keep 1 big global array for speed, you must still use only its first `n` cells for this village and set `r = n − 1` from this village's `n`, not from the array's size. A count variable declared outside the village loop and never reset gives the right answer for the first village and growing nonsense after it; the samples with 3 villages catch that.

**Another way to count, and its trap.** After sorting, you could also count with binary search: for each plot `i`, the partners `j > i` with `L − a[i] ≤ a[j] ≤ R − a[i]` form 1 block of the sorted array, found with 2 binary searches. That is O(n log n) too, and correct, as long as you search only among `j > i`. If you search the whole array instead, every pair is found twice, once from each end, and the plot can find itself. Fixing that by removing the self pair and halving at the end works, but forgetting either fix is a classic slip. The 2 pointer count avoids both questions because `r − l` only ever counts plots to the right of `l`.

**Complexity boxes, revisited.** Can we do better than O(n log n)? The 2 counts are already O(n). The sort is the bottleneck. Without sorted order, there is no "everything between `l` and `r` is between `a[l]` and `a[r]`", so the pointer moves are not safe. With prices up to `2 · 10^9`, a counting sort is not possible either. For our limits O(N log N) is fast: about `2 · 10^5 · 18 ≈ 3.6 · 10^6` comparisons for the sort.

## Writing The Solution

If the 2 tables above make sense, the code is short. Sanity checks first:

- Is the array sorted before counting?
- Does `count(x)` start with `l = 0` and `r = n − 1`, and run `while l < r`, not `l <= r`?
- When the sum fits, does it add `r − l` (not `r − l + 1`, not 1) and then move `l`?
- When the sum is too big, does it move only `r`, and add nothing?
- Is the answer `count(R) − count(L − 1)`, with `L − 1`?
- Are the prices, the sum `a[l] + a[r]`, `L`, `R` and the count all 64-bit?
- Does every village start with a fresh array and a fresh count?
- Is a village with `n = 1` fine? (`l = 0`, `r = 0`, the loop never runs, both counts are 0.)

**C++.**

```cpp
long long count_upto(const vector<long long>& a, long long x) {
    int l = 0, r = (int)a.size() - 1;
    long long cnt = 0;
    while (l < r) {
        if (a[l] + a[r] <= x) {
            cnt += r - l;
            l++;
        } else {
            r--;
        }
    }
    return cnt;
}

// for each village:
sort(a.begin(), a.end());
long long ans = count_upto(a, R) - count_upto(a, L - 1);
```

`a` is a `vector<long long>`, so `a[l] + a[r]` is a 64-bit sum and cannot wrap. `l` and `r` are `int` indexes, which is fine because `n ≤ 2 · 10^5`. Note that `r` starts at `(int)a.size() - 1`: with a `size_t` index, `a.size() - 1` for an empty vector would wrap to a huge number. Our `n` is at least 1, but the cast to `int` is a good habit.

**Java.**

```java
static long countUpto(long[] a, long x) {
    int l = 0, r = a.length - 1;
    long cnt = 0;
    while (l < r) {
        if (a[l] + a[r] <= x) {
            cnt += r - l;
            l++;
        } else {
            r--;
        }
    }
    return cnt;
}

// for each village:
Arrays.sort(a);
long ans = countUpto(a, R) - countUpto(a, L - 1);
```

The prices are read into a `long[]`. This is the important line. Each price fits in an `int`, so `int[]` looks fine, but then `a[l] + a[r]` is computed in `int` and wraps for 2 prices near `2 · 10^9`: `2000000000 + 2000000000` becomes `-294967296`, which is "≤ x" for every `x`. The comparison with a `long x` comes too late; the damage is done in the addition. Sorting a `long[]` with `Arrays.sort` is also fine for our purposes.

**About input and output.****Test it against the brute force.** Before trusting the fast code, write a small loop: make a random input with a few villages of up to 8 plots and prices up to 10, run both programs, compare, repeat a few thousand times, and stop at the first difference. Small prices make equal prices and sums exactly on `L` and `R` very common, so the `count(L)` slip, the self pair and the "count 1 instead of `r − l`" slip all show up within a few tries, on an input small enough to check by hand. What such a loop will not find is overflow: with prices up to 10 every sum is tiny. Overflow needs a test made on purpose with prices near `2 · 10^9`, which is why our hidden tests have several.

 The largest tests are close to 900 KB of input. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`), and both collect the `t` answers in 1 string and print it once. With `t = 10^4` villages, printing 1 line at a time with `endl` would flush 10^4 times for nothing.

[[code-tabs]]

The C++ and Java code match step by step: read the village, sort, 2 calls to the counting function, 1 subtraction. The C version sorts with `qsort`, and its comparator returns `(x > y) - (x < y)` instead of `x - y`. That is not style: `x - y` of 2 `long long` values does not fit in the `int` that a comparator returns, so it can give the wrong sign. The JavaScript version keeps the prices in a `Float64Array`; its `sort()` is numeric (a plain array's `sort()` would compare the numbers as strings, and `"10" < "9"`). Every sum is at most `4 · 10^9` and every count at most about `2 · 10^10`, both far below `2^53`, so plain numbers stay exact.

> **Note:** Look at how short the counting function is: 10 lines. The real work was the 2 decisions before it: split the band into 2 one-sided counts, and prove that each pointer move discards a plot that has nothing left to give.

## Testing / Reflection

Let's run the code on Sample 1. The prices are sorted to `1 3 4 5 7`, then `count(9)` and `count(5)` walk their pointers, and the answer is the difference.

[[visual:plots-band-dry-run]]

`count(9)` takes 4 pairs at once with `1`, drops `7`, takes 2 pairs with `3` and 1 pair with `4`: 7. `count(5)` drops `7` and `5`, takes 2 pairs with `1`, drops `4`: 2. The answer is `7 − 2 = 5`.

**Time complexity:** O(n log n) per village for the sort, plus O(n) for each of the 2 counts. Over all villages, O(N log N) with `N ≤ 2 · 10^5` the sum of `n`. That is a few million simple steps, against about `2 · 10^10` for the brute force on 1 big village.

**Space complexity:** O(n) for the sorted prices of the current village. The counting itself needs only 3 variables.

Interesting observations:

- **Counting lets us forget the order.** Because the output is a number and not a list of indexes, sorting is free. If the question asked "which pairs", we would have to keep the original positions next to the prices.
- **2 pointers count in bulk.** One comparison accounts for `r − l` pairs at once. That is how an O(n) walk can count up to `2 · 10^10` pairs: it never touches them one by one.
- **A band is 2 one-sided questions.** "At most R minus at most L − 1" turns a hard 2-sided condition into 2 easy monotone ones. The same split works for range sums, for subarrays, and for counting numbers in an interval.
- **The invariant is the proof.** "Every pair with a plot outside `[l, r]` is already decided" explains both moves, the stopping rule, and why the self pair never shows up.
- **A capped sum of `n` limits the total, not 1 test.** O(n^2) per village is still O(N^2) in the worst case.

How we tested it:

- The brute force checked every small test, including many villages per input with random sizes.
- Bands made from 2 real pair sums put a pair exactly on `L` and on `R`, which catches `count(L)`.
- Bands around `2 · a[i]` for some plot catch counting a plot with itself.
- Single-price and few-price villages (all 5s, all 2 · 10^9, 5 distinct prices repeated) check equal prices.
- Prices between 1.5 · 10^9 and 2 · 10^9, and the band `[1, 4 · 10^9]`, make almost every sum pass `2^31 − 1`, which catches `int` sums.
- A village of 2 · 10^5 plots where every pair counts has the answer 19,999,900,000, which catches an `int` count.
- Villages of up to 2 · 10^5 plots catch the O(n^2) brute force; 10^4 villages in 1 input check that each village starts fresh.

Common mistakes:

- Subtracting `count(L)` instead of `count(L − 1)`: the sums equal to `L` disappear.
- Looping `while l <= r` or adding `r − l + 1`: each plot can pair with itself.
- Counting partners for every plot over the whole array, which counts each pair twice.
- Moving a pointer by 1 and adding 1 when the sum fits, instead of adding `r − l`: that counts too few.
- `int` prices with an `int` sum in Java or C++, or an `int` count.
- Forgetting to sort, so the pointer moves are not justified.
- Reading `L` and `R` with `nextInt` in Java: values up to `4 · 10^9` do not parse as `int`.

Related problems in this chapter: `budget-pair-count-sorted` (pairs with sum at most a budget, the one-sided count on its own), `pair-difference-count` (pairs with a given difference, where both pointers move in the same direction), `count-triplets-below` (fix 1 element and run this same count on the rest) and `three-shops-closest-prices` (3 pointers over 3 sorted lists).

Interview follow-ups:

- **Count pairs with sum exactly K?** It is `count(K) − count(K − 1)`, the same code with a band of width 1. A hash map of counts also works in O(n) without sorting.
- **Count pairs with sum strictly between L and R?** Shift the ends: `count(R − 1) − count(L)`.
- **Count triplets `i < j < k` with sum at most x?** Fix the smallest index `i`, then run `count` on the part to its right with `x − a[i]`. That is O(n^2), which is fine for `n` up to a few thousand.
- **Find the k-th smallest pair sum?** Binary search on the value `s`, and use `count(s)` to ask "how many pair sums are ≤ s?". The smallest `s` with `count(s) ≥ k` is the answer. That costs O(n log(max sum)) after sorting.
- **What if prices can be negative?** Sorting and the 2 moves still work, because the argument only uses "everything between `l` and `r` lies between `a[l]` and `a[r]`". Only the limits of `L` and `R` change.
- **What if the 2 plots must come from 2 different lists, say 1 from village A and 1 from village B?** Sort both. For "at most x", put `i` at the start of A and `j` at the end of B. If `A[i] + B[j] ≤ x`, then `A[i]` fits with `B[0..j]`: add `j + 1` and move `i`. Otherwise move `j` left. The self pair cannot happen here, so the count is `j + 1`, not `j − i`.
- **What if the plots arrive 1 at a time and we must answer after each?** Then sorting once is not possible. A balanced search tree or a Fenwick tree over compressed prices answers "how many earlier prices lie in `[L − v, R − v]`" in O(log n) per plot.

**Revision card:** sort; `count(x)`: `l = 0`, `r = n − 1`, while `l < r`: if `a[l] + a[r] ≤ x`, add `r − l` and move `l`, else move `r`; answer `count(R) − count(L − 1)`; O(n log n); 64-bit prices, sums and counts.

**When a condition has 2 ends, split it into 2 conditions with 1 end each; a one-sided count on sorted data is exactly what 2 pointers do best.**
