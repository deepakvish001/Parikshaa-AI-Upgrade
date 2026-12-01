## Problem

**A combo is 1 paratha (`n` kinds, prices `p`) and 1 drink (`m` kinds, prices `d`). All `n · m` combos are listed from the cheapest to the dearest, equal prices taking separate places. Print the price at place `k`, and how many combos have exactly that price.**

```
Input:
3 3 4
40 20 30
15 5 10

Output:
35 2
```

The 9 combos cost `25 30 35 35 40 45 45 50 55`. Place 4 holds the second 35. Two combos cost 35: paratha 20 with drink 15, and paratha 30 with drink 5. So we print `35 2`.

## Understand The Problem

The board has a place for **every pair** of a paratha and a drink. That is the key fact, so let's write the board of Sample 1 as a table. Sort both menus first: parathas `20 30 40`, drinks `5 10 15`. The cell in row `i`, column `j` is `p[i] + d[j]`:

| paratha \ drink | 5 | 10 | 15 |
|---|---|---|---|
| 20 | 25 | 30 | 35 |
| 30 | 35 | 40 | 45 |
| 40 | 45 | 50 | 55 |

The board is these 9 numbers in sorted order: `25 30 35 35 40 45 45 50 55`.

Now the words of the question:

- **Place `k`** counts from 1, the cheapest combo. Place `n · m` is the dearest.
- **Equal prices take separate places.** The two 35s are places 3 and 4. The two 45s are places 6 and 7. We are not asked for the `k`-th different price.
- **The second number** counts every combo of that price on the whole board, not only from place `k` onwards. For place 4 it is 2, because places 3 and 4 both hold 35.

> **Note:** "The k-th smallest" in a list with repeats always needs this care. The 4th place of `25 30 35 35 40` is 35, and so is the 3rd. A question that asks for the k-th distinct value would give 40 for `k = 4`. Read which one is asked before you code.

Notice also what the table shows: every row grows from left to right, and every column grows from top to bottom. For this small table, reading it row by row happens to give the sorted board. That is luck, not a rule, and a wrong turn below shows a table where it fails.

The shape of the program:

```
read n, m, k, p, d -> sort p and d -> find the smallest x with "at least k combos cost at most x" -> count the combos of exactly x -> print 2 numbers
```

### Questions about the input

- How many parathas and drinks? **Each from 1 to 10^5.** So there can be `10^10` combos.
- How big is `k`? **From 1 to `n · m`, so up to `10^10`.** That does not fit in a 32-bit `int`.
- How big is a price? **From 1 to 10^9.** A price fits in an `int`, but a combo can cost `2 · 10^9`, which does not (`2^31 - 1 ≈ 2.147 · 10^9`).
- Are the menus sorted? **No.** They come in the dhaba's own order.
- Can two items have the same price? **Yes, in either menu.** That makes many equal combos.

### Questions about the output

- How many numbers? **2, on 1 line.**
- Can the second number be 1? **Yes, when the price at place `k` appears once.**
- Can it be large? **Yes, up to `n · m = 10^10`, when every combo costs the same.** It also needs 64 bits.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at a few boards by hand.

**Example 1:** Sample 1, parathas `40 20 30`, drinks `15 5 10`, `k = 4` → `35 2`.

**Why this example?** The menus are not sorted, place 4 lands inside a group of 2 equal prices, and the table above shows its whole board. It is also the dry run.

**Example 2:** Sample 2, parathas `1000000000 999999999`, drinks `1000000000 1`, `k = 4` → `2000000000 1`.

**Why this example?** The answer is the dearest combo, `2 · 10^9`, which overflows a 32-bit `int`. Any program that adds 2 prices in an `int` breaks here.

**Example 3:** Sample 3, parathas `5 5`, drinks `7 7 7`, `k = 3` → `12 6`.

**Why this example?** Every combo costs 12. Place 3 is 12, and the second number is 6, all of them. A program that counts only from place `k` onwards prints 4.

Let's first solve Example 1 the slow way: write all 9 prices, sort them, and read place 4. That is the table above, and it gives 35. Then count the 35s: 2.

Now think about a number that we can find without writing the board. Pick a price `x` and ask: **how many combos cost at most `x`?** Call that `count(x)`. For Example 1:

| `x` | 24 | 25 | 30 | 34 | 35 | 39 | 40 | 55 |
|---|---|---|---|---|---|---|---|---|
| `count(x)` | 0 | 1 | 2 | 2 | 4 | 4 | 5 | 9 |

Observations:

- **`count(x)` never goes down as `x` grows.** A combo that costs at most `x` also costs at most `x + 1`.
- **The price at place `k` is the smallest `x` with `count(x) ≥ k`.** At `x = 34` only 2 combos fit, so places 3 and 4 cost more than 34. At `x = 35`, 4 combos fit, so place 4 costs at most 35. Together: place 4 costs exactly 35.
- **That smallest `x` is always a real combo price.** `count` only changes at real prices. If `x` were not a price on the board, then `count(x - 1) = count(x) ≥ k`, and `x` would not be the smallest.
- **The combos of exactly `P` are `count(P) - count(P - 1)`.** For `P = 35` that is `4 - 2 = 2`.

So the whole problem becomes: compute `count(x)` fast, and search for the first `x` where it reaches `k`.

**A wrong turn first.** "Both menus are sorted now, and the table grows to the right and downwards. So the board must be the table read row by row: place `k` is row `(k - 1) / m`, column `(k - 1) % m`." Try parathas `1 2` and drinks `1 10`: the table is `2 11` in row 0 and `3 12` in row 1. Reading row by row gives `2 11 3 12`, and place 2 would be 11. **But this gives the wrong answer!** The real board is `2 3 11 12`, and place 2 is 3. **Lesson: a table sorted along its rows and its columns is not sorted as a whole. Its smallest values come from the top-left corner, but in no simple order, so we need a way to count, not a formula for a cell.**

**A second wrong turn.** We have `count(x)`, so someone writes the search with "the combos that cost **less than** `x`", `count'(x)`, and looks for the first `x` with `count'(x) ≥ k`. For Example 1, `count'(35) = 2` and `count'(36) = 4`, so the search lands on 36. **But this gives the wrong answer!** 36 is not even a price on the board. **Lesson: with "less than" the first true is 1 above the answer. Write the test as "at most `x`" and keep it next to "first `x` with `count(x) ≥ k`"; then the boundary is the answer itself.**

### Brute force

The simplest program is the slow way from above: build every combo price, sort, read place `k`, and count the prices equal to it.

```
prices = [p[i] + d[j] for every i and every j]
sort prices
P = prices[k - 1]
print P, (how many prices equal P)
```

It is clearly correct: it writes the board and reads it.

How slow is it? With `n = m = 10^5` there are `10^10` prices. Just storing them as 64-bit numbers needs `8 · 10^10` bytes, 80 GB, against a 256 MB limit, and sorting them is about `3 · 10^11` comparisons. It is a fine checker for small menus.

A heap, which pops the cheapest remaining combo `k` times, does not help either: it needs `k` pops, and `k` can be `10^10`. A heap is the right tool when `k` is small, a few lakh at most; here `k` is huge, and we need a method whose cost does not grow with `k`.

Where is the waste? We do not need the order of all `10^10` prices. We need one number: the place where `count` first reaches `k`.

### Optimal

**The decision question.** "Are there at least `k` combos that cost at most `x`?" That is `count(x) ≥ k`. The price at place `k` is the smallest `x` for which the answer is yes.

**Why it is monotone.** If at least `k` combos cost at most `x`, the same combos cost at most `x + 1`, so the answer for `x + 1` is also yes. The answers go `no, no, ..., no, yes, yes, ..., yes`.

**The range `lo..hi`.**

- `lo = p[min] + d[min]`, the cheapest combo. Below it, `count` is 0, which is less than `k ≥ 1`, so no answer is below `lo`.
- `hi = p[max] + d[max]`, the dearest combo. At `hi` every combo fits, `count(hi) = n · m ≥ k`, so `hi` is surely a yes.

After sorting, these are `p[0] + d[0]` and `p[n - 1] + d[m - 1]`. The range has at most `2 · 10^9` values, so the search makes at most 31 checks.

**Counting with 2 pointers.** Sort both menus. For one paratha `p[i]`, the drinks that fit are `d[j] ≤ x - p[i]`, which is a prefix of the sorted drinks: indexes `0..j`, so `j + 1` drinks. Now go to the next paratha, `p[i + 1] ≥ p[i]`. It leaves less money for the drink, `x - p[i + 1] ≤ x - p[i]`, so its last fitting drink is at the same index or further left. **The pointer `j` only ever moves left.** So:

```
j = m - 1, cnt = 0
for i = 0 .. n - 1:
    while j >= 0 and p[i] + d[j] > x: j = j - 1
    if j < 0: stop          // no drink fits this paratha, or any dearer one
    cnt = cnt + (j + 1)
```

`i` moves right `n` times and `j` moves left at most `m` times in all, so one count is O(n + m). The early stop is not needed for correctness, but it saves time when `x` is small: once the cheapest drink is too dear for a paratha, it is too dear for every later one.

Let's count `count(35)` for Example 1, parathas `20 30 40`, drinks `5 10 15`:

- Paratha 20: `20 + 15 = 35 ≤ 35`, so `j` stays at index 2: 3 drinks. `cnt = 3`.
- Paratha 30: `30 + 15 = 45 > 35`, move left; `30 + 10 = 40 > 35`, move left; `30 + 5 = 35`: `j = 0`, 1 drink. `cnt = 4`.
- Paratha 40: `40 + 5 = 45 > 35`, `j` becomes -1: stop.

`count(35) = 4`, as in the table.

**A picture of the count.** In the sorted table, the cells with a price at most `x` form a **staircase** in the top-left corner: row 0 has the most such cells, and every row below has the same number or fewer, because its paratha is dearer. For `x = 35` the staircase is 3 cells in row 0, 1 cell in row 1 and 0 cells in row 2. The pointer `j` is the right edge of the staircase. It starts at the top-right corner and only ever steps left as we go down the rows, so it walks along the edge of the staircase once, never back. That is why one count costs at most `n + m` steps, not `n · m`.

**Another way to count.** For each paratha we could also binary search the drinks for the last `d[j] ≤ x - p[i]`. That is O(n log m) per count, also fast enough here (`10^5 · 17` steps, 31 times). The 2-pointer walk is a little faster, O(n + m), and it has no inner search to get wrong. Both are correct; what matters is that the count never looks at the `n · m` cells one by one.

**A run with big numbers.** Example 2 sorts to parathas `999999999 1000000000` and drinks `1 1000000000`. The range is `lo = 999999999 + 1 = 1000000000` to `hi = 1000000000 + 1000000000 = 2000000000`, and `k = 4 = n · m`, so we need the dearest combo. Every `mid` below `2000000000` has `count` at most 3 (the dearest combo never fits), so the search keeps going right: `lo` climbs through 1500000001, 1750000001 and so on, about 30 steps, until `mid = 2000000000` gives `count = 4`. In a 32-bit `int`, `hi` itself would already have wrapped to a negative number before the first step.

**The template.** First true: when `count(mid) ≥ k`, save `ans = mid` and look left (`hi = mid - 1`); otherwise go right (`lo = mid + 1`).

```
lo = p[0] + d[0], hi = p[n-1] + d[m-1], ans = hi
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if count(mid) >= k: ans = mid, hi = mid - 1
    else: lo = mid + 1
same = count(ans) - count(ans - 1)
print ans, same
```

The run on Example 1 (`k = 4`, range 25 to 55):

- `mid = 40`: `count = 5 ≥ 4`. Yes: `ans = 40`, `hi = 39`.
- `mid = 32`: `count = 2`. No: `lo = 33`.
- `mid = 36`: `count = 4`. Yes: `ans = 36`, `hi = 35`.
- `mid = 34`: `count = 2`. No: `lo = 35`.
- `mid = 35`: `count = 4`. Yes: `ans = 35`, `hi = 34`.
- The range is empty. `same = count(35) - count(34) = 4 - 2 = 2`. Print `35 2`.

On Example 3 every combo costs 12, so the range is just `12..12`: `count(12) = 6 ≥ 3`, `ans = 12`, and `same = count(12) - count(11) = 6 - 0 = 6`.

**Why `count(ans) - count(ans - 1)` is right.** `count(ans)` counts the combos of price at most `ans`; `count(ans - 1)` counts those of price at most `ans - 1`, that is, below `ans`, because prices are whole numbers. The difference is exactly the combos priced `ans`, wherever they stand on the board. Its smallest possible value is 1, because `ans` is a real price.

**Where 64 bits are needed.** Three places:

1. `k` itself, up to `10^10`.
2. `count(x)`, up to `n · m = 10^10`. With an `int` count, a check with 10^5 parathas and 10^5 drinks passes `2^31 - 1` after about 21500 full rows and wraps. In Java it becomes a negative number, the test `count ≥ k` fails, and the search walks the wrong way. In C++ a signed `int` overflow is undefined.
3. A combo price, `p[i] + d[j]`, up to `2 · 10^9`, and so `lo`, `hi` and `mid`.

The pointer `j` and the loop index stay below `10^5`, so they can be `int`. The term `j + 1` is an `int` too, but it is added into a 64-bit `cnt`, which is safe.

> **Note:** Another way to write the same search uses the half-open form `lo = p[0] + d[0], hi = p[n-1] + d[m-1] + 1, while (lo < hi)`, which returns `lo`. It finds the same first true. In this module every search uses the closed form with `while (lo <= hi)` and an `ans` variable, and here that form has one more small plus: `ans` already holds the price, ready for the tie count.

**C++.**

```cpp
long long countLe(const vector<long long>& p, const vector<long long>& d, long long x) {
    int j = (int)d.size() - 1;
    long long cnt = 0;   // up to 10^10 combos: needs 64 bits
    for (long long price : p) {
        while (j >= 0 && price + d[j] > x) j--;
        if (j < 0) break;
        cnt += j + 1;
    }
    return cnt;
}

// in main, after sorting p and d:
long long lo = p[0] + d[0], hi = p[n - 1] + d[m - 1];
long long ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (countLe(p, d, mid) >= k) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
long long same = countLe(p, d, ans) - countLe(p, d, ans - 1);
```

**Java.**

```java
static long countLe(long[] p, long[] d, long x) {
    int j = d.length - 1;
    long cnt = 0;   // up to 10^10 combos: needs 64 bits
    for (long price : p) {
        while (j >= 0 && price + d[j] > x) j--;
        if (j < 0) break;
        cnt += j + 1;
    }
    return cnt;
}

// in main, after Arrays.sort(p) and Arrays.sort(d):
long lo = p[0] + d[0], hi = p[n - 1] + d[m - 1];
long ans = hi;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (countLe(p, d, mid) >= k) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
long same = countLe(p, d, ans) - countLe(p, d, ans - 1);
```

In Java, `Arrays.sort` on a `long[]` is a fast dual-pivot quicksort. The prices are read as `long` from the start, so no sum is ever done in `int`.

**How many steps?** Sorting is about `2 · 10^5 · 17 ≈ 3.4 · 10^6` comparisons. Each count is at most `n + m = 2 · 10^5` pointer steps, and there are at most 31 counts in the search plus 2 for the tie, about `6.6 · 10^6` steps in all. The brute force on the same input would touch `10^10` combos.

**Complexity boxes.** Listing the board is O(n · m log(n · m)) and a heap is O(k log n). Counting with 2 pointers inside a binary search is O((n + m) · log(range)), with the range at most `2 · 10^9`, plus the 2 sorts. Could we do better? There are methods that pick the `k`-th pair sum in about O((n + m) · log) without searching on the value, but they are much harder, and 31 linear counts are already fast.

## Writing The Solution

The program is short; most bugs hide in the small decisions. Sanity checks:

- Are both menus sorted before any count?
- Does the count test `p[i] + d[j] > x` to move left, so that combos of exactly `x` are counted?
- Does `j` start at `m - 1` once per count, not once for the whole program?
- Are `k`, the count, the prices, `lo`, `hi`, `mid` and `ans` 64-bit?
- Is the search "first `x` with `count(x) ≥ k`", with `ans = mid; hi = mid - 1` on a yes?
- Is the second number `count(ans) - count(ans - 1)`?

**Input size.** Up to `2 · 10^5` prices, so C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and Java uses the small `In` class with `nextLong()`. The output is 1 line.

**Test against the brute force.** Small random menus with few different prices (so the board has long runs of equal combos), all values of `k` from 1 to `n · m`, and a comparison with "list, sort and read" catch both wrong turns and a wrong tie count at once.

Two hand checks are worth doing before you trust the program. On Example 3, the tie count must be `count(12) - count(11) = 6 - 0 = 6`; the tempting `count(12) - k + 1` gives `6 - 3 + 1 = 4`. On parathas `1 2` and drinks `1 10` with `k = 2`, the answer must be `3 1`; if your program prints `11 1`, it is reading the table row by row somewhere.

[[code-tabs]]

All 5 programs sort, search with the same template, and finish with the tie count. C sorts with `qsort` and a comparison that returns `(a > b) - (a < b)`, which never overflows. JavaScript stores the menus in `Float64Array`s, whose `sort()` is numeric, and every count and price stays below `2^53`, so the numbers are exact.

## Testing / Reflection

Let's run the code on Sample 1 and watch the search narrow the price, then the tie count.

[[visual:combo-board-dry-run]]

The search tests 40, 32, 36, 34 and 35, ends on 35, and the tie count gives 2.

**Time complexity:** O(n log n + m log m) for sorting, plus O((n + m) · log(range)) for the search, where the range is `p[max] + d[max] - p[min] - d[min] + 1`, at most `2 · 10^9`, so at most 31 counts. With `n = m = 10^5` that is under `10^7` steps.

**Space complexity:** O(n + m) for the 2 menus.

Interesting observations:

- **When you cannot list the items, count them.** "How many are at most `x`?" is often easy even when "what is the `k`-th?" is not.
- **The first `x` with `count(x) ≥ k` is always a real value.** `count` only jumps at real values, so the binary search on prices can never stop on a price that no combo has.
- **The tie size comes free.** One more count, at `ans - 1`, turns the search into a full answer about the group at place `k`.
- **2 sorted lists give a monotone pointer.** As the paratha gets dearer, the best drink can only get cheaper. The same idea counts pairs with a difference at most `x`, or a product at most `x` for positive numbers.

How we tested it:

- The brute force, listing and sorting all combos, checked every small test.
- Place `k` inside a group of equal prices, with groups before and after it, checks both `≤` in the count and the tie number.
- `k = 1` and `k = n · m` check the ends of the range.
- Prices of `10^9` check that combo prices are added in 64 bits.
- `10^5` parathas and `10^5` drinks with large `k` make the count pass `2^31 - 1` and catch an `int` count.
- `3.9 · 10^4` parathas and drinks make the pair-by-pair count take about `1.5 · 10^9` additions per check, so it gets TLE.

Common mistakes:

- Reading the sorted table row by row as if it were the sorted board.
- Counting with `<` instead of `≤`, which lands 1 above the answer.
- Forgetting to sort one of the menus; the 2-pointer count is then simply wrong.
- Keeping `k` or the count in an `int`, or adding 2 prices in an `int`.
- Printing `count(P) - k + 1` as the tie size, which forgets the equal combos before place `k`.
- Not resetting `j` to `m - 1` at the start of every count.

Related problems in this chapter: `kth-in-times-table` (the `k`-th number of a multiplication table by counting row by row), `kth-closest-height-gap` (the `k`-th smallest pair difference, counted with 2 pointers on 1 sorted list), and `kth-in-sorted-price-grid` (the `k`-th value of a grid sorted by rows and columns, counted along a staircase).

Interview follow-ups:

- **What if `k` is small, say at most `2 · 10^5`?** A heap that starts with the cheapest drink for each paratha and pops `k` times works in O(k log n), and it can even list the first `k` combos in order.
- **What if there are 3 menus, paratha, sabzi and drink?** Counting triples with sum at most `x` is harder: fix the paratha and count sabzi-drink pairs with 2 pointers, O(n · (m + r)) per check. For large menus that needs a smarter split.
- **What if the question is the `k`-th dearest combo?** That is place `n · m - k + 1` from the cheap end.
- **What if many drivers ask, `q` different values of `k`?** Each query is its own binary search, O((n + m) log(range)) each. If `q` is large, sort the queries and reuse counts, or precompute the counts at the needed prices.
- **What if prices could be 0 or negative, for a discount coupon?** Nothing changes: `lo` and `hi` still come from the ends of the sorted menus, and `mid = lo + (hi - lo) / 2` is safe because `hi - lo` is never negative inside the loop. The tie count `count(ans) - count(ans - 1)` also works unchanged, because `ans - 1` is simply the whole number just below `ans`, whatever its sign, and `count` of it is 0 or more as before. Only the sums must still be 64-bit, since a discount can make them small but a large menu can still make them large.
- **What if a paratha may be bought without a drink?** Add a drink of price 0 to the drink menu, and the same method works.

**Revision card:** decision "`count(≤ x) ≥ k`?"; count with sorted menus, `i` up and `j` down, O(n + m); monotone because a combo that fits under `x` fits under `x + 1`; first true on `p[0] + d[0] .. p[n-1] + d[m-1]`; tie = `count(P) - count(P - 1)`; 64-bit for `k`, counts and sums; O((n + m) · log(range)).

**When the list is too long to write, binary search on the value and ask how many items are at most that value: the place where the count first reaches `k` is the answer.**
