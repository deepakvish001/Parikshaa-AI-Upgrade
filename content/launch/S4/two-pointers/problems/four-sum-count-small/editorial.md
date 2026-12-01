## Problem

**Given the weights `w[1..n]` of `n` packets and a target `t`, count the sets of 4 different packets `i < j < k < l` whose total weight `w[i] + w[j] + w[k] + w[l]` is exactly `t`.**

```
Input:
6 10
3 1 4 1 5 2

Output:
3
```

All 6 packets together weigh 16, so a box of 4 weighs 10 exactly when the 2 packets left out weigh 6. The pairs that weigh 6 are the first `1` with `5`, the second `1` with `5`, and `4` with `2`. So there are 3 boxes.

## Understand The Problem

Let's not jump to code. This is the third counting problem of the chapter, and it brings 2 new things: the sum must be **exact**, and a box has **4** packets. Let's fix what is counted.

- **A box is a set of 4 different packets.** We count positions `i < j < k < l`, so 2 packets of the same weight are 2 different packets. In Sample 2 the five packets of 3 milligrams give 5 different boxes, not 1.
- **The total must be exactly `t`.** Not "at most", not "less than".
- **The order inside a box does not matter.** Writing every box as `i < j < k < l` counts it once.

> **Note:** "Count the quadruples" can mean sets of positions or sets of values. Ask, and then pick one example with repeats and work out both answers. Here, Sample 2 has 5 boxes of positions but only 1 set of values, `3 3 3 3`. Seeing both numbers side by side stops you from copying a "unique quadruplets" solution by habit.

Here is the shape of the solution, before we know it:

```
read n, t and w[1..n] -> count the sets i < j < k < l with w[i] + w[j] + w[k] + w[l] = t -> print 1 number
```

### Questions about the input

- How many packets? **From 1 to 1000.** With fewer than 4 there is no box.
- Are the weights sorted? **No.**
- Can weights repeat? **Yes,** often. Some tests have only 2 different weights among 1000 packets.
- How big is a weight? **From 1 to 10^9.** Never 0.
- How big is `t`? **From 1 to 4 · 10^9,** which is more than `2,147,483,647`, the largest `int`.

### Questions about the output

- What do we print? **1 number.** 0 if no box works.
- How big can the count be? At most the number of all sets of 4: `n(n - 1)(n - 2)(n - 3) / 24`. For `n = 1000` that is `41,417,124,750`, about `4 · 10^10`, when all weights are equal and `t` is 4 times that weight. **That needs 64 bits.**
- How big can one total be? Up to `4 · 10^9`. A sum of 2 weights is at most `2 · 10^9`, which still fits in an `int`, but a sum of 3 or 4 does not. Keeping every sum in 64 bits is simplest.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

**Example 1:** Sample 1, `w = 3 1 4 1 5 2` and `t = 10` → `3`.

**Why this example?** It is small (only 15 sets of 4), the weights are unsorted, and 2 packets weigh the same, so one box differs from another only by which `1` it uses. The "2 left out" trick lets us check the answer quickly by hand.

**Example 2:** Sample 2, `w = 3 3 3 3 3 2` and `t = 12` → `5`.

**Why this example?** The answer comes from 1 block of equal weights: any 4 of the five 3s. It is the case where the pair step meets a block in which the left and the right pointer stand on the same weight, which we will see is the trap of this problem.

**Example 3:** Sample 3, four packets of `10^9` and `t = 4 · 10^9` → `1`.

**Why this example?** The only box is the whole counter, and its total `4 · 10^9` is larger than an `int` holds. It checks that `t` is read as a 64-bit number and that sums are not cut.

**Example 4:** `w = 1 1 4 4 4 4 1` and `t = 10` → `18`.

**Why this example?** A box must be `1 + 1 + 4 + 4`: 2 of the three 1s and 2 of the four 4s, so `3 · 6 = 18` boxes. Both pairs are taken from inside equal blocks, so any mistake in counting a block shows up here.

Let's start from index 0 and work Example 1 by hand, the plain way: every set of 4 positions, in order. The positions are 0 to 5 and the weights `3 1 4 1 5 2`.

- `(0, 1, 2, 3)`: `3 + 1 + 4 + 1 = 9`. `(0, 1, 2, 4)`: 13. `(0, 1, 2, 5)`: `3 + 1 + 4 + 2 = 10`, counts.
- `(0, 1, 3, 4)`: `3 + 1 + 1 + 5 = 10`, counts. `(0, 1, 3, 5)`: 7. `(0, 1, 4, 5)`: 11.
- `(0, 2, 3, 4)`: 13. `(0, 2, 3, 5)`: `3 + 4 + 1 + 2 = 10`, counts. `(0, 2, 4, 5)`: 14. `(0, 3, 4, 5)`: 11.
- `(1, 2, 3, 4)`: 11. `(1, 2, 3, 5)`: 8. `(1, 2, 4, 5)`: 12. `(1, 3, 4, 5)`: 9. `(2, 3, 4, 5)`: 12.

3 boxes out of 15 sets, as expected.

Observations:

- **Only the set matters, so we may sort** for any method that needs order.
- **Fixing 2 packets leaves a pair problem:** the other 2 must weigh exactly `t - w[i] - w[j]`. That is the 2-pointer pair search from the lesson.
- **Equal weights must be counted, not skipped.** Every packet is its own choice.
- **A box splits into 2 pairs:** the first 2 packets and the last 2. If we knew, for every sum, how many "first pairs" have it, each "last pair" could look up its partner count at once.

### Brute force

```
total = 0
for i < j < k < l:
    if w[i] + w[j] + w[k] + w[l] == t: total += 1
print total
```

It is clearly correct, and it needs 64-bit sums and a 64-bit count. It does `n(n - 1)(n - 2)(n - 3) / 24` checks: about `4 · 10^10` for 1000 packets. Our C++ version did not finish in 20 seconds, against a 1 second limit.

**Complexity boxes.** We are at O(n^4).

- O(n^3): fix 2 packets and find the other 2 in O(n) with 2 pointers. The chapter's tool.
- O(n^3 log n): fix 3 packets and binary search the fourth. Worse than O(n^3), and counting equal weights still needs care.
- O(n^2): split the box into 2 pairs and count matching pair sums with a map. We will get there.
- Below O(n^2)? There are about `n^2 / 2` pairs, and the method looks at each once, so this is where it stops.

### Better

**Sort, fix the 2 smallest packets, count the other 2 with 2 pointers.** After sorting, take `i < j` as the first 2 packets of the box. The other 2 are a pair `l < r` after `j` with `w[l] + w[r] = need`, where `need = t - w[i] - w[j]`. Start with `l = j + 1` and `r = n - 1`:

- `w[l] + w[r] < need`: `w[l]` is too small even with the largest weight left, so move `l` right.
- `w[l] + w[r] > need`: `w[r]` is too big even with the smallest weight left, so move `r` left.
- `w[l] + w[r] = need`: a hit. Now be careful, because the weights may repeat.

**Counting a hit.** Suppose `w[l]` appears `cl` times in a row starting at `l`, and `w[r]` appears `cr` times in a row ending at `r`. If `w[l] ≠ w[r]`, every packet of the first run pairs with every packet of the second: `cl · cr` pairs. Then both runs are used up, so `l` jumps past its run and `r` jumps past its run.

If `w[l] = w[r]`, then everything from `l` to `r` has the same weight (the array is sorted), so it is **1 block** of `m = r - l + 1` packets. Any 2 different packets of the block make a pair: `m · (m - 1) / 2` pairs. And no other pair is left, so the loop ends.

```cpp
sort(w.begin(), w.end());
for (int i = 0; i < n; i++)
    for (int j = i + 1; j < n; j++) {
        long long need = t - w[i] - w[j];
        int l = j + 1, r = n - 1;
        while (l < r) {
            long long s = w[l] + w[r];
            if (s < need) l++;
            else if (s > need) r--;
            else if (w[l] == w[r]) {              // l..r is 1 block of equal weights
                long long m = r - l + 1;
                total += m * (m - 1) / 2;         // any 2 of the m packets
                break;
            } else {
                long long cl = 1, cr = 1;
                while (w[l + cl] == w[l]) cl++;   // the run of w[l]
                while (w[r - cr] == w[r]) cr++;   // the run of w[r]
                total += cl * cr;
                l += cl;
                r -= cr;
            }
        }
    }
```

Let's walk Sample 2. Sorted: `2 3 3 3 3 3`, positions 0 to 5, `t = 12`.

- `i = 0` (weight 2): every `j` needs the other 2 to weigh 7, but `3 + 3 = 6`. Nothing.
- `i = 1, j = 2`: `need = 6`. `l = 3, r = 5`: `3 + 3 = 6`, and `w[3] = w[5]`, so positions 3 to 5 are 1 block of `m = 3`: add `3 · 2 / 2 = 3`.
- `i = 1, j = 3`: block of positions 4 to 5, `m = 2`: add 1. `i = 1, j = 4`: only 1 packet left, nothing.
- `i = 2, j = 3`: block 4 to 5: add 1. Every later `(i, j)` has fewer than 2 packets after it.

The total is `3 + 1 + 1 = 5`. Correct.

**The equal-block wrong turn.** The general run counting is so neat that it is tempting to use it for every hit:

```cpp
total += cl * cr;   // when w[l] == w[r], cl = cr = m: this adds m * m
```

When `w[l] = w[r]`, the run starting at `l` runs all the way to `r`, and so does the run ending at `r`: both are the same `m` packets. The product `m · m` counts each pair twice and also pairs each packet with itself. On Sample 2 it adds `9 + 4 + 4 = 17` instead of 5. **But this gives the wrong answer!** **Lesson: when 2 counts come from the same group, the number of pairs is "choose 2", not "multiply". Always ask whether the 2 sides of a pair can overlap.**

**Why is no pair skipped?** It is the lesson's proof again. A normal move drops `w[l]` only when it is too small even with the largest weight left, so no pair with it can hit; the same for `w[r]`. On a hit with `w[l] ≠ w[r]`, all pairs inside the 2 runs are counted, and a packet of the left run cannot hit with any other weight (that weight would have to equal `w[r]`, which is the right run). Inside a block, all pairs are counted at once.

**How fast?** For each of the about `n^2 / 2` pairs `(i, j)`, the pointers walk at most `n` steps, so about `n^3 / 6` steps: `1.67 · 10^8` for 1000 packets. In C++ that took under half a second on our largest tests, inside the 1 second limit. In Python the same loops took about 15 seconds. That is a real lesson about limits: the same O(n^3) can pass in one language and fail badly in another. So let's look for something faster.

### Optimal

**Split each box in the middle.** Look at the box `i < j < k < l` from its third packet `k`. The first 2 packets are a pair `(i, j)` with `j < k`. The last 2 are `k` and some `l > k`. For a fixed `k` and `l`, the number of boxes is simply **the number of pairs `i < j < k` with `w[i] + w[j] = t - w[k] - w[l]`.**

So we keep a map `pairs` from a pair sum to how many pairs `i < j < k` have it. As `k` moves right by 1, the new pairs that become allowed are exactly those that end at `j = k - 1`: `(0, k - 1), (1, k - 1), ..., (k - 2, k - 1)`. We add them, then ask the map once for every `l > k`.

```
pairs = empty map: pair sum -> count
for k = 2 .. n-2:                          # k is the third packet of the box
    for i = 0 .. k-2: pairs[w[i] + w[k-1]] += 1   # pairs (i, j) with j = k - 1
    for l = k+1 .. n-1: total += pairs[t - w[k] - w[l]]
```

No sorting is needed: the method never uses the order of the weights, only the order of the positions.

Let's walk Example 1 in the original order, `3 1 4 1 5 2` (positions 0 to 5), `t = 10`:

- `k = 2` (weight 4). Add the pair `(0, 1)`: `3 + 1 = 4`, so `pairs = {4: 1}`. Then `l = 3` needs `10 - 4 - 1 = 5`: none. `l = 4` needs 1: none. `l = 5` needs `10 - 4 - 2 = 4`: 1 pair. `total = 1` (the box `3 + 1 + 4 + 2`).
- `k = 3` (weight 1). Add `(0, 2)`: 7 and `(1, 2)`: 5, so `pairs = {4: 1, 7: 1, 5: 1}`. `l = 4` needs `10 - 1 - 5 = 4`: 1 pair, `total = 2` (the box `3 + 1 + 1 + 5`). `l = 5` needs `10 - 1 - 2 = 7`: 1 pair, `total = 3` (the box `3 + 4 + 1 + 2`).
- `k = 4` (weight 5). Add `(0, 3)`: 4, `(1, 3)`: 2 and `(2, 3)`: 5. `l = 5` needs `10 - 5 - 2 = 3`: none.

`total = 3`, matching the hand run.

**Why is every box counted exactly once?** A box `i < j < k < l` has exactly 1 third packet, `k`, and exactly 1 fourth, `l`. When the loop is at that `k`, the pair `(i, j)` is in the map, because `j ≤ k - 1` and pairs are added when their `j` becomes `k - 1`. So the lookup for `(k, l)` counts this box. It cannot be counted at another `k`, because its third packet is only `k`, and within that `k` only the lookup for its own `l` sees it. And the map holds only pairs with `j < k`, so a pair can never reuse packet `k` or `l`.

> **Note:** The order of the 2 steps inside the loop matters. The pairs ending at `k - 1` must be added **before** the lookups for this `k`, and the pairs ending at `k` must **not** be added yet. Add them too early and a pair `(i, k)` would combine with `k` itself, using 1 packet twice.

**Equal weights need no special care here.** The map counts pairs of positions. Two pairs with the same sum add 2 to the same key, and a lookup adds that whole count at once. Sample 2 and Example 4 come out right without a single `if` about equal weights: in Sample 2, every stored pair of 3s goes to the key 6, and each lookup for 2 more 3s adds all the stored pairs that come before `k`. That is one more reason to like this method: the trap of the 2-pointer version simply does not exist.

**Cost.** For each `k`, adding takes `k - 1` map updates and looking up takes `n - k - 1` lookups, so about `n^2 / 2` of each in total: about `5 · 10^5` map operations for 1000 packets. Each is O(1) on average. The map can hold up to about `5 · 10^5` keys, a few tens of megabytes at most, well inside 256 MB.

**C++.**

```cpp
unordered_map<long long, long long> pairs;
pairs.reserve((size_t)n * n);
long long total = 0;
for (int k = 2; k + 1 < n; k++) {
    int j = k - 1;
    for (int i = 0; i < j; i++) {
        long long s = w[i] + w[j];
        pairs[s]++;
    }
    for (int l = k + 1; l < n; l++) {
        auto it = pairs.find(t - w[k] - w[l]);
        long long ways = (it == pairs.end()) ? 0 : it->second;
        if (ways) {
            total += ways;
        }
    }
}
```

`reserve` makes room for the keys up front, so the map does not rebuild itself while it grows. `find` is used for the lookup instead of `pairs[...]`, because `operator[]` would insert a 0 for every missing key and fill the map with useless entries.

**Java.**

```java
HashMap<Long, Long> pairs = new HashMap<>(2 * n * n + 16);
long total = 0;
for (int k = 2; k + 1 < n; k++) {
    int j = k - 1;
    for (int i = 0; i < j; i++) {
        long s = w[i] + w[j];
        pairs.merge(s, 1L, Long::sum);
    }
    for (int l = k + 1; l < n; l++) {
        long ways = pairs.getOrDefault(t - w[k] - w[l], 0L);
        if (ways != 0) {
            total += ways;
        }
    }
}
```

`merge(s, 1L, Long::sum)` adds 1 to the count of `s`, or puts 1 if `s` is new. `getOrDefault` returns 0 for a missing sum without inserting it. Keys and values are `Long`, because a sum of 2 weights fits in an `int` but `t - w[k] - w[l]` and the counts are 64-bit values.

**A second wrong turn: counting values.** "4 numbers with a given sum" is often asked as "list the different quadruples", and the code for that skips equal values at every level. Copied here, it counts each set of values once: on Sample 2 it prints 1, and on Example 4 it prints 1 instead of 18. **Lesson: skipping duplicates answers a different question. Here every packet is a separate choice.**

**A third wrong turn: an `int` count.** Every single sum here would fit in a 64-bit `long`, and a pair sum would even fit in an `int`. But the number of boxes can reach `4.1 · 10^10`. A Java program with `int total` prints a wrapped, often negative, number on the tests with many equal weights. **Lesson: the type of a counter is decided by the largest count, not by the input values.**

## Writing The Solution

If the split and the hand run are clear, the code is short. Sanity checks first:

- Does `k` run from 2 to `n - 2`, so that 2 packets fit before it and 1 after it?
- Are the pairs that end at `j = k - 1` added before the lookups for `k`?
- Does the lookup read the map without inserting (`find`, `getOrDefault`, `get`)?
- Are `t`, the sums, `t - w[k] - w[l]` and the total 64-bit?
- With fewer than 4 packets, does the loop not run, so that 0 is printed?
- Is there no sorting step that some other part of the code relies on? (This method needs none.)

**Test it against the brute force.** A small stress test with `n` up to 8 and weights from 1 to 4 checks almost everything: equal blocks, repeated pairs, and empty answers. Run the 2-pointer version against the brute force the same way and the `m · m` bug appears within a few tries, because small weights make `w[l] = w[r]` hits very common. The `int` count needs a large test on purpose; the hidden tests include 1000 equal packets, where the answer is `41,417,124,750`.

[[code-tabs]]

The C++, Java and Python code match line for line: the outer loop over `k`, the inner loop that adds the pairs ending at `k - 1`, and the lookups for every `l > k`. Python's `dict` and JavaScript's `Map` hold whole numbers exactly (all values here stay below 2^53). The C version has no built-in map, so it carries a small hash table of its own: an array of about 10^6 slots, a multiply-and-shift hash of the key, and linear probing to the next free slot. With at most `499,500` pairs, the table is never more than half full, which keeps every probe short.

## Testing / Reflection

Let's run the code on Sample 1. We watch the map of pair sums grow as `k` moves, and every lookup that finds pairs.

[[visual:four-sum-count-small-dry-run]]

With `k = 2` the map has 1 pair, and `4 + 2` finds it. With `k = 3` the pairs `3 + 4` and `1 + 4` join, and both `1 + 5` and `1 + 2` find a partner. With `k = 4`, 3 more pairs join, but `5 + 2` needs 3 and no pair weighs 3. The total is 3.

**Time complexity:** about `n^2 / 2` map insertions and `n^2 / 2` lookups, each O(1) on average, so O(n^2) expected: about `10^6` operations for `n = 1000`. The 2-pointer version is O(n^3), about `1.67 · 10^8` steps, and the brute force O(n^4), about `4 · 10^10`.

**Space complexity:** O(n^2) for the map in the worst case (all pair sums different), about `5 · 10^5` entries. The 2-pointer version needs only O(1) extra, which is its advantage when memory is tight.

Interesting observations:

- **Fix k elements, then 2 pointers** grows by one loop for each extra element: triplets O(n^2), quadruples O(n^3). It always works, but it gets slow.
- **Splitting a sum into 2 halves** (meet in the middle) trades memory for time: store all sums of one half, look up the other half.
- **Splitting by position** (`j < k`) instead of by value is what keeps the counts of positions correct and makes duplicates harmless.
- **"Choose 2" versus "multiply"**: 2 runs that are the same block give `m · (m - 1) / 2` pairs, 2 different runs give `cl · cr`.
- **Limits decide the method per language.** The O(n^3) version ran about 30 times slower in Python than in C++ on the same test; aiming for the better complexity removes the doubt for every language.

How we tested it:

- The brute force, trying every set of 4, checked every small test.
- `n = 1`, `n = 3` and `n = 4` check the tiny cases.
- Blocks of equal weights in the middle (`1 1 4 4 4 4 1`), on both sides (`1 1 2 2 1 1`) and everywhere (all equal) catch the `m · m` bug and the value-counting bug.
- Weights at `10^9` with `t` at `4 · 10^9` check 64-bit sums and reading `t`.
- 1000 equal weights (count `41,417,124,750`) and 1000 small weights catch an `int` count.
- `t` below every possible total checks the empty answer.
- 1000 packets in many tests catch the O(n^4) loops.

Common mistakes:

- Adding `m · m` for a block of equal weights.
- Skipping equal weights, which counts sets of values.
- Keeping the count, or `t`, in 32 bits.
- Adding the pairs that end at `k` before the lookups for `k`, so a packet is used twice.
- Inserting a 0 into the map on every failed lookup (`pairs[x]` in C++), which wastes memory and time.

Related problems in this chapter: `count-triplets-below` (fix 1, count pairs below a bound with 2 pointers), `three-sum-zero-unique` (fix 1, list different values with skip rules) and `pair-difference-count` (another pair count on a sorted array, where equal values need the same care).

Interview follow-ups:

- **What if the box must weigh at most `t`?** The map method does not answer "at most" directly. The 2-pointer version does: count pairs with sum at most `need` as in `count-triplets-below`, O(n^3). Or sort the pair sums of the first half and binary search, O(n^2 log n).
- **What if we need the different value-sets instead?** Use the 2-pointer version with skip rules at all 4 levels, as in `three-sum-zero-unique`.
- **What if `n` is 10^4?** `n^2 / 2 = 5 · 10^7` pairs: still O(n^2), but the map gets large. Sorting all pair sums once and then 2 pointers over the sorted list of pair sums is a common alternative, with care for the position order.
- **What about 5 packets?** Split as 2 + 3: store pair sums before `k`, then for each `k` loop over pairs `(l, m)` after it. O(n^3).

**Revision card:** split the box at its third packet `k`; keep `pairs[sum]` for all `i < j < k`; before each `k` add the pairs `(i, k - 1)`; then for each `l > k` add `pairs[t - w[k] - w[l]]`; O(n^2), 64-bit everything. The 2-pointer O(n^3) works too: on a hit, `cl · cr` for 2 runs, `m · (m - 1) / 2` for 1 block.

**When one more fixed element makes two pointers too slow, cut the problem in the middle and let a map remember one half while you scan the other.**
