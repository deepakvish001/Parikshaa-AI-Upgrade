## Problem

**Given `n` grams and a number `k`, pack the tea into exactly `k` pouches whose weights are powers of two (1, 2, 4, 8, ...), with nothing left over. Print 1 packing as a list of sizes with counts, or `NO`. `n` and `k` are up to 10^9, and there are up to 1000 orders.**

```
Input:
4
9 4
8 1
5 6
3 1

Output:
YES
3
1 1
2 2
4 1
YES
1
8 1
NO
NO
```

For 9 grams in 4 pouches, `1 + 2 + 2 + 4 = 9` works. For 5 grams, 6 pouches are too many, since each pouch holds at least 1 gram. For 3 grams, 1 pouch is too few, since 3 is not a power of two.

## Understand The Problem

This is a construction problem with a twist in the output. Let's first understand what a valid packing is, then why the output is written as "size and count" and not as a list of `k` numbers.

A packing is a multiset of `k` numbers. Each is a power of two: `1 = 2^0`, `2 = 2^1`, `4 = 2^2`, and so on. They add up to `n`. Order does not matter, and sizes may repeat: `2 + 2 + 2 = 6` is 3 pouches of 2 grams.

Now the output. `k` can be 10^9. Printing 10^9 numbers would be about 2 GB of text, impossible. So the output groups equal pouches: "size 1, count 10^9" is 1 line. Since there are only 30 powers of two up to 10^9 (from `2^0` to `2^29`), any packing has at most 30 different sizes, so the output is at most about 32 lines per order. **The output format already hints that we should think in counts per size, not in single pouches.**

Details that decide the output:

- **Exactly `k` pouches.** Not at most, not at least.
- **No tea left over.** The weights add up to exactly `n`.
- **Every pouch weighs at least 1 gram.** 0 is not a power of two.
- **Any valid packing is accepted.** A checker tests the rules, so we may build whichever packing is easiest.
- **`NO` when it cannot be done.**

The shape of the solution, before we know it:

```
for each order: decide if k pouches are possible -> if not, NO -> else build counts per size -> print the sizes with counts
```

### Questions about the input

- How many orders? **Up to 1000.**
- How big are `n` and `k`? **Up to 10^9 each.** So any work proportional to `k` is too slow.
- Can `k` be larger than `n`? **Yes,** and then the answer must be `NO`, because `k` pouches weigh at least `k` grams.
- Can `k` be 1? **Yes.** Then `n` itself must be a power of two.

It helps to count 1 bits by hand once. 9 is `1001`, 2 ones. 12 is `1100`, 2 ones. 1023 is 10 ones in a row, `1111111111`, because `1023 = 2^10 - 1`. And 10^9 in binary has 13 ones, which is why the third sample's order `1000000000 13` needs no cut at all: its binary form is already 13 pouches.

### Questions about the output

- Is the answer unique? **No.** For 6 grams in 3 pouches, both `2 2 2` and `1 1 4` work.
- How many lines per order? **At most 1 + 1 + 30.**
- Do the sizes need to be in order? **No,** but they must be different from each other, so each size appears on 1 line.

> **Note:** When the output could be huge (here `k` numbers with `k` up to 10^9), the problem setter usually gives you a compressed format. That format is a strong hint about the intended solution: here, work with "how many pouches of each size", not with single pouches.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

The statement never names a technique. The clues: **"1, 2, 4, 8, 16, ... grams"** is the list of powers of two, which is binary. **"Exactly `k`"** with **"print any"** says constructive: find the exact range of possible `k`, then build 1 answer. **`k` up to 10^9** says the building must happen in bulk, many pouches per step. Binary and the count of 1 bits come from the S4 chapter on bit manipulation basics, building 1 valid answer from the S4 chapter on constructive basics, and "take the largest first" from the S4 chapter on greedy basics.

Let's work out examples first.

**Example 1:** `n = 9, k = 4` → `1 + 2 + 2 + 4`.

**Why this example?** 9 is `1001` in binary: the fewest pouches is 2 (`8 + 1`). We need 2 more, so we must cut pouches, and the second cut is on a half of the first cut. A solution that cuts each size only once fails here.

**Example 2:** `n = 5, k = 6` → `NO`, and `n = 3, k = 1` → `NO`.

**Why this example?** It shows the 2 different ways to fail: too many pouches (more than `n`) and too few (less than the 1s in binary). A solution must check both.

**Example 3:** `n = 4, k = 4` → `1 + 1 + 1 + 1`.

**Why this example?** 4 is a single pouch. To reach 4 pouches, we cut 4 into `2 + 2`, then **both** 2s into `1 + 1`. A loop that walks the sizes from small to large never comes back to cut the new 2s.

Let's start from index 0 and think about the smallest and largest possible number of pouches.

**The fewest pouches.** Every number has exactly 1 binary form, and it is a sum of different powers of two, 1 for each 1 bit. For 9 = `1001`, that is `8 + 1`, 2 pouches. Can we do with fewer? If 2 pouches had the same size `s`, we could merge them into 1 pouch of `2s`, with 1 pouch less. Repeating that, any packing can be merged down until all sizes are different, and a sum of different powers of two is exactly the binary form. Merging only lowers the count. So **the fewest pouches is the number of 1s in the binary form of `n`**, called the popcount.

**The most pouches.** Every pouch has at least 1 gram, so at most `n` pouches. And `n` pouches of 1 gram reach it. So **the most is `n`.**

**Everything in between.** Take a pouch of size `2s` with `s ≥ 1` and cut it into 2 pouches of `s`. The weight stays the same and the count grows by exactly 1. Starting from the binary form, as long as some pouch is bigger than 1 gram, we can add 1 pouch. When every pouch is 1 gram, we have `n` pouches. So **every count from popcount(`n`) to `n` is reachable**, 1 cut at a time.

Observations:

- **Possible exactly when `popcount(n) ≤ k ≤ n`.** Both bounds are real: below popcount nothing works, above `n` nothing works.
- **We need exactly `k - popcount(n)` cuts.** Each cut adds 1 pouch, no matter which pouch we cut.
- **Any pouch bigger than 1 gram can be cut.** So we can choose the order of cuts freely, as long as we do not run out of pouches bigger than 1 before we are done.
- **If we cut big pouches first, the halves are still big and can be cut again.** Cutting from the top keeps the most options open.

A small table makes the range visible. For `n = 6`, binary `110`, popcount 2:

- `k = 2`: `2 + 4`, the binary form.
- `k = 3`: `2 + 2 + 2`, after cutting the 4.
- `k = 4`: `1 + 1 + 2 + 2`, after cutting 1 of the 2s.
- `k = 5`: `1 + 1 + 1 + 1 + 2`.
- `k = 6`: `1 + 1 + 1 + 1 + 1 + 1`.

`k = 1` fails because 6 is not a power of two, and `k = 7` fails because 7 pouches need at least 7 grams. Every `k` from 2 to 6 works, each 1 cut after the previous one.

Let's check with Example 1, `n = 9, k = 4`. popcount(9) = 2, and `2 ≤ 4 ≤ 9`, so it is possible, with `4 - 2 = 2` cuts. Cut the 8 into `4 + 4`: pouches `4, 4, 1`. Cut one 4 into `2 + 2`: pouches `4, 2, 2, 1`. That is 4 pouches and 9 grams.

### Brute force

The direct way does exactly what the observations say, 1 cut at a time:

```
start with the binary form of n (popcount pouches)
if k < popcount or k > n: print NO
while the number of pouches < k:
    take the largest pouch, cut it into 2 halves
print the pouches grouped by size
```

It is correct by the reasoning above: when `k ≤ n`, as long as we have fewer than `k ≤ n` pouches, not all of them are 1 gram, so the largest pouch is at least 2 and can be cut.

How slow is it? It does `k - popcount(n)` cuts, and each cut must find the largest pouch. With a heap, that is `O(log k)` per cut. With a table of counts per size, it is a scan of up to 31 sizes per cut. Either way the number of cuts is the problem: for `n = 10^9` and `k = 10^9`, we need almost 10^9 cuts. We measured the count-table version in C++: about 11 seconds for that 1 order. Our tests have 1000 such orders in 1 input. The limit is 1 second. On small `k` the heap version is our `brute.py`.

### Optimal

The slow part is doing the cuts one by one. But cuts at the same size are all the same: if there are `cnt[j]` pouches of `2^j` grams and we still need `need` cuts, we can cut `x = min(cnt[j], need)` of them **at once**. That moves `x` pouches from size `2^j` to `2x` pouches of size `2^(j-1)`, and adds `x` pouches in total.

So we keep an array `cnt[0..30]` with the number of pouches of each size, start it from the binary form, and walk the sizes **from the top down**:

```
need = k - popcount(n)
for j = 30 down to 1, while need > 0:
    x = min(cnt[j], need)
    cnt[j] = cnt[j] - x
    cnt[j - 1] = cnt[j - 1] + 2x
    need = need - x
```

Why `min(cnt[j], need)` and not simply all of `cnt[j]`? Because this loop only cuts and never merges. If we cut more pouches than we still need, the count passes `k` and nothing in the loop can bring it back. Taking the minimum means we cut everything at this size when we still need many cuts, and exactly the missing number when we need only a few, and then the loop ends.

Why top-down? The halves of size `2^j` land on size `2^(j-1)`, which the loop visits next. So they can be cut again in the same pass. Walking down from size 2^30 to size 2, each size is visited once, 30 steps in all.

Does the loop always finish with `need = 0` when `k ≤ n`? Suppose it reaches level `j` and cuts every pouch there: that happens when `cnt[j] ≤ need`. After the loop passes level 1, all tea is in 1-gram pouches, `n` of them, so the total cuts done is `n - popcount(n)`. Since `need = k - popcount(n) ≤ n - popcount(n)`, the loop has enough cuts available, and it stops cutting as soon as `need` reaches 0.

Let's walk Example 1, `n = 9, k = 4`. Binary `1001`: `cnt[3] = 1`, `cnt[0] = 1`, the rest 0. popcount 2, `need = 2`.

- Levels 30 to 4: `cnt[j] = 0`, nothing to cut.
- Level 3 (8 grams): `x = min(1, 2) = 1`. Now `cnt[3] = 0`, `cnt[2] = 2`, `need = 1`.
- Level 2 (4 grams): `x = min(2, 1) = 1`. Now `cnt[2] = 1`, `cnt[1] = 2`, `need = 0`.
- `need = 0`, stop.

The counts are: 1 pouch of 1, 2 pouches of 2, 1 pouch of 4. We print `YES`, `3`, then `1 1`, `2 2`, `4 1`.

And Example 3, `n = 4, k = 4`. `cnt[2] = 1`, popcount 1, `need = 3`.

- Level 2: `x = min(1, 3) = 1`. `cnt[2] = 0`, `cnt[1] = 2`, `need = 2`.
- Level 1: `x = min(2, 2) = 2`. `cnt[1] = 0`, `cnt[0] = 4`, `need = 0`.

4 pouches of 1 gram. The 2 halves made at level 2 were cut again at level 1, in the same pass.

Now a big one, the second sample's first order, `n = 10, k = 10`. Binary `1010`: `cnt[3] = 1`, `cnt[1] = 1`, `need = 8`.

- Level 3: `x = 1`. `cnt[2] = 2`, `need = 7`.
- Level 2: `x = 2`. `cnt[1] = 1 + 4 = 5`, `need = 5`.
- Level 1: `x = 5`. `cnt[0] = 10`, `need = 0`.

10 pouches of 1 gram, found in 3 steps, not 8 cuts. For `k = 10^9` the loop still takes at most 30 steps.

**Why is it correct?** The check `popcount(n) ≤ k ≤ n` is exactly the condition for a packing to exist, as shown above. When it holds, the loop does `k - popcount(n)` single cuts in total (in groups), each one turning a pouch of `2s` into 2 pouches of `s`, which keeps the weight `n` and adds 1 pouch. It never runs out of cuts, because cutting everything would give `n - popcount(n) ≥ need` cuts. So it ends with exactly `k` pouches of power-of-two sizes adding up to `n`, which is what we print.

Now the tempting wrong turns.

The first is to check only 1 bound. A learner thinks "each pouch has at least 1 gram, so `k ≤ n`", and stops there. On `9 4` this works. **But this gives the wrong answer!** For `3 1`, `1 ≤ 3`, so the program says `YES` and prints the binary form `1 + 2`, which has 2 pouches, not 1. The other learner remembers popcount but forgets `k ≤ n`, and for `5 6` prints `YES` with all 5 grams in 1-gram pouches, still 1 pouch short. The lesson: a range has 2 ends, and each needs its own check.

The second is to walk the sizes from small to large. It looks natural to start at 1 gram and go up. At size 2 it cuts, the halves land at size 1, then it moves on to size 4. When it cuts at size 4, the new halves land at size 2, which it has already passed. For `4 4` it cuts 4 into `2 + 2`, then the loop ends with `need = 2`, and it prints `NO`, although `1 + 1 + 1 + 1` works. The direction of the loop matters because the cuts feed the next lower size.

> **Note:** When an operation moves amounts from one level to the next lower level, process the levels from the top down. Then everything that arrives at a level has arrived before you visit it, and 1 pass is enough.

The third wrong turn is the slow loop: 1 cut per step. It is correct, so it passes every small test, and it is tempting to submit it. But `k` up to 10^9 means up to 10^9 steps per order. Whenever a loop does the same thing many times in a row, ask whether you can do all of them at once: here `x = min(cnt[j], need)` does `x` cuts in 1 step.

**C++: counts per size, top-down bulk cuts.**

```cpp
long long cnt[31];
for (int j = 0; j < 31; j++) cnt[j] = (n >> j) & 1;
long long have = __builtin_popcountll(n);
if (k < have || k > n) {
    cout << "NO\n";
    continue;
}
long long need = k - have;
for (int j = 30; j >= 1 && need > 0; j--) {
    long long x = min(cnt[j], need);
    if (x > 0) {
        cnt[j] -= x;
        cnt[j - 1] += 2 * x;
        need -= x;
    }
}
```

The counts are `long long` because `cnt[0]` can reach 10^9 and `2 * x` can be 2 · 10^9, which is just above the `int` limit of about 2.1 · 10^9. The sizes are printed as `1LL << j`; with `j ≤ 29` an `int` shift would also be fine, but `1 << j` for `j ≥ 31` is the classic `1 << 40` trap, so the 64-bit habit is worth keeping.

**Java: the same.**

```java
long[] cnt = new long[31];
for (int j = 0; j < 31; j++) cnt[j] = (n >> j) & 1;
long have = Long.bitCount(n);
if (k < have || k > n) {
    out.append("NO\n");
    continue;
}
long need = k - have;
for (int j = 30; j >= 1 && need > 0; j--) {
    long x = Math.min(cnt[j], need);
    if (x > 0) {
        cnt[j] -= x;
        cnt[j - 1] += 2 * x;
        need -= x;
    }
}
```

`Long.bitCount` and `__builtin_popcountll` count the 1 bits of a number in 1 step. Writing the loop `(n >> j) & 1` and adding gives the same number.

## Writing The Solution

Sanity checks first:

- Are both bounds checked, `k ≥ popcount(n)` and `k ≤ n`?
- Does the loop go from the largest size down to size 2 (`j` from 30 to 1)?
- Does each step cut `min(cnt[j], need)` pouches at once?
- Are the counts 64-bit, since `2x` can pass 2^31 - 1?
- Is the printed size `2^j` in grams, not the exponent `j`?
- Is `m` the number of sizes with a count above 0, and are only those printed?

Why go up to `j = 30`? `n ≤ 10^9 < 2^30`, so the highest set bit is at most bit 29, and level 30 is always empty. Starting at 30 is just a safe margin. What matters is that the loop starts at or above the highest set bit of `n`; starting lower would skip the biggest pouch and could leave `need` above 0.

[[code-tabs]]

All 5 programs build the counts from the binary form of `n`, check both bounds, cut from the top size down in bulk, and print each used size with its count. C, C++ and Java keep the counts in 64-bit integers. JavaScript numbers are exact up to 2^53, so 2 · 10^9 is safe, and `n >> j` works because `n < 2^31`. The output is at most about 32 lines per order, 32000 lines in total.

## Testing / Reflection

Let's run the code on the first sample and watch the pouches split level by level.

[[visual:pouch-split-dry-run]]

For `9 4`, 2 bulk steps do the 2 cuts: 8 becomes `4 + 4`, then 1 of the 4s becomes `2 + 2`. `8 1` needs no cut. `5 6` and `3 1` fail the 2 bounds, in different directions.

**Time complexity:** O(log n) per order, about 31 steps to build the counts, 30 for the cuts and 31 to print. For 1000 orders that is about 10^5 steps. 1 cut per step would need up to 10^9 steps for a single order.

**Space complexity:** O(log n), the 31 counters.

Interesting observations:

- **The fewest powers of two that add up to `n` is the popcount of `n`.** Merging 2 equal pouches always lowers the count, and the end of merging is the binary form.
- **Cutting `2s` into `s + s` adds exactly 1.** So the reachable counts form an unbroken range.
- **Bulk steps turn `O(k)` into `O(log n)`.** All cuts at 1 size are the same operation, so do them together.
- **Top-down order lets 1 pass reach every level.** Amounts flow downward, so visit levels in the direction of the flow.
- **The compressed output is part of the solution.** With `k` up to 10^9, sizes and counts are the only output that fits.

How we tested it:

- Before writing the code, we checked the claim "possible exactly when `popcount(n) ≤ k ≤ n`" with a small table search: for every `n` up to 300, the set of reachable pouch counts, built from sums of powers of two, was exactly the range from popcount(`n`) to `n`. That is the stress-testing habit from the S4 chapter on stress testing, used on the idea itself before any code.
- The brute force, cutting the largest pouch 1 at a time with a heap, checked every small test.
- Orders with `k` below popcount, like `3 1`, `7 2` and `6 1`, catch a missing lower bound.
- Orders with `k = n + 1`, like `5 6` and `1 2`, catch a missing upper bound.
- Orders like `4 4` and `16 5` need halves to be cut again and catch the bottom-up loop.
- 1000 orders with `n` near 10^9 and `k` within 1000 of `n` make the 1-cut-per-step loop run for hours.
- `536870911 29` gives the longest answer, 29 different sizes, and `1000000000 1000000000` gives the largest single count.
- Every output, ours and the wrong ones, went through the same checker the judge uses.

Common mistakes:

- **Only 1 bound.** Both `popcount(n) ≤ k` and `k ≤ n` are needed.
- **Cutting bottom-up.** The halves are never cut again.
- **1 cut per step.** Correct, but `O(k)`.
- **`int` counts.** `2x` can be 2 · 10^9: the overflow mistake from the stage's list of 10.
- **`1 << j` with a large `j`** in 32 bits, the `1 << 40` mistake from the stage's list. Here `j ≤ 29`, but the 64-bit shift costs nothing.
- **Printing `k` numbers.** The output must be sizes with counts; `k` numbers would be gigabytes.
- **Printing the exponent `j` instead of the size `2^j`.**

This problem uses the binary form and popcount from the S4 chapter on bit manipulation basics, the "find the exact range, then build" plan from the S4 chapter on constructive basics, and the "largest first" order from the S4 chapter on greedy basics.

Related problems in this ladder: `zero-and-max-sum-count` (another problem decided bit by bit, with a huge `k`), `same-parity-coach-split` (another "split `n` into exactly `k` parts" construction, with parity instead of powers of two), and `least-lcm-split`.

Interview follow-ups:

- **What if the pouches could be 1, 3, 9, 27, ... grams?** The fewest is the sum of the digits of `n` in base 3, and a cut turns `3s` into `s + s + s`, adding 2 pouches. So `k` must also have the right parity: `k - digitsum` must be even.
- **What if the heaviest pouch had to be as light as possible?** Our loop already does that. It always cuts the largest size first, and it stops at a size `2^j` only when cutting all of them would give more than `k` pouches. So no packing with exactly `k` pouches can keep every pouch below `2^j`.
- **What if every pouch also had to be at most `c` grams?** Start by cutting every pouch bigger than `c` (that is forced), check the count against `k` again, and continue as before.
- **What if you had to answer many queries with the same `n` and different `k`?** The range `popcount(n)` to `n` does not depend on `k`, so `YES` or `NO` is O(1); building each answer is still O(log n).
- **What if you had to print the pouches in the order the machine makes them, largest first?** Print the sizes from the largest down; the counts stay the same.

**Revision card:** possible ⇔ `popcount(n) ≤ k ≤ n`; start from the binary form; from size `2^30` down to size 2, cut `x = min(cnt[j], need)` pouches at once into `cnt[j - 1] += 2x`; print size and count pairs; 64-bit counts.

**When the answer is built by many identical small steps, group them: find the exact range first, then move whole counts from level to level in the direction they flow.**
