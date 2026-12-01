## Problem

**There are `n` items with prices `p_1 .. p_n`, and `q` separate budgets `b_1 .. b_q`. For each budget print the largest number of different items (each item at most once) whose total price is at most that budget.**

```
Input:
5 5
40 15 70 25 15
10 54 100 500 31

Output:
0
2
4
5
2
```

Sorted, the prices are 15, 15, 25, 40, 70. With 10 rupees nothing can be bought. With 54 rupees the 2 cheapest cost 30, and the 3 cheapest cost 55, which is 1 too many: answer 2. With 100 rupees the 4 cheapest cost 95: answer 4. With 500 rupees all 5 cost 165: answer 5. With 31 rupees the 2 cheapest cost 30: answer 2.

## Understand The Problem

The story: Harpreet has a toy stall at a mela in Ludhiana. She has exactly 1 piece of each toy. Before the mela opens, families send her their budgets, and for each budget she replies with the largest number of toys that family could take home. Nothing is sold while she answers, so every question sees all `n` toys.

Without the story: an array of positive prices, and many independent questions. Each question asks for the largest size of a subset whose sum is at most `b`.

Let's read the statement phrase by phrase, the way you should in a contest.

- **"The largest number of different items".** Only the count matters. Which items, and how much money is left over, does not matter.
- **"Each item at most once".** You cannot buy the cheapest toy 5 times. A budget of 500 in the sample buys 5 items, not 33 copies of the 15-rupee toy.
- **"At most that budget".** A total equal to the budget is allowed. This 1 word will decide between 2 library functions later, so underline it.
- **"Separate budgets".** Questions do not change the stall. Each answer is computed on the full list of prices.
- **`p_i ≤ 10^9`, `n ≤ 10^5`.** A single price fits in a 32-bit `int`. The total of all prices can reach 10^14, which does not.
- **`b ≤ 10^15`.** Budgets do not fit in `int` either. A budget may be larger than the total of all prices: then the answer is `n`. A budget may also be 0: then the answer is 0, since every price is at least 1.
- **`n, q ≤ 10^5`.** Any plan that does `n` work for every question can reach 10^10 steps.

The shape of the solution, before we know how to fill it in:

```
read the prices -> prepare something once -> for each budget: answer fast -> print q lines
```

The rest of this editorial fills in the 2 middle boxes. The "prepare once" part comes from a greedy argument, and the "answer fast" part comes from binary search.

## Coming Up With The Solution

> **Note:** Set A, problem A6. Suggested time: 30 minutes. If you are still stuck when that time runs out, move on and come back after the set; read the hints only when you upsolve.

This is the last problem of the set, so it combines 2 tools. A good way to find them is to solve 1 question first, as if `q` were 1. Then look at what 2 questions have in common.

**1 budget: which items to buy?**

Suppose there is only 1 budget `b`. Which items should a family buy to get as many as possible?

The natural guess is: buy the cheapest item, then the next cheapest, and so on, while the money lasts. This is a greedy choice, and a greedy choice needs a reason before you trust it.

**Claim.** For any `k`, the cheapest way to buy `k` different items is to buy the `k` cheapest items. So `k` items can be bought with budget `b` exactly when the sum of the `k` smallest prices is at most `b`.

**Proof.** Sort the prices: `s_1 ≤ s_2 ≤ ... ≤ s_n`. Take any set of `k` items. Sort the prices of that set too: `t_1 ≤ t_2 ≤ ... ≤ t_k`. The `j`-th smallest price in the set is at least the `j`-th smallest price overall, so `t_j ≥ s_j` for every `j`. Why? The set holds `j` items with prices at most `t_j`. So the whole list has at least `j` prices that are at most `t_j`, and therefore its `j`-th smallest price `s_j` is at most `t_j`. Adding up over `j = 1 .. k` gives `t_1 + ... + t_k ≥ s_1 + ... + s_k`. So no set of `k` items is cheaper than the `k` cheapest items.

So the answer for budget `b` is the largest `k` with `s_1 + ... + s_k ≤ b`. When `k = 0` the sum is 0, which is always at most `b`, so the answer is never undefined.

**Example 1:** sample 1, budget 54 → 2.

**Why this example?** It shows the greedy at work, and it shows how close a budget can get. The sorted prices are 15, 15, 25, 40, 70. The running totals are 15, 30, 55, 95, 165. The total 30 fits in 54, and 55 does not: it misses by just 1 rupee. Any set of 3 items costs at least 55, by the claim, so 2 is the best possible.

**A tempting detour: knapsack.** "Choose a subset whose total is at most `b`" sounds like the knapsack problem, and a learner who has just seen dynamic programming may reach for a table indexed by money. That table would have up to 10^15 columns, which is impossible, and it is also unnecessary. Knapsack is hard because every item has its own value, so a cheap item is not always a good item. Here every item is worth exactly 1, the same for all items. When all values are equal, the cheapest item is always at least as good as any other, and the proof above turns that feeling into a fact. Before you build something heavy, ask what is special about this version of the problem. Here the special thing is "only the count matters".

**What if 2 items have the same price?** They are still 2 different items, and the family may buy both. The sorted list keeps both copies, and the proof does not care about ties: `t_j ≥ s_j` holds with equality allowed. Sample 1 has 2 toys at 15 rupees, and a budget of 31 buys both of them.

**Many budgets: what can be shared?**

Now `q` budgets. For each one we need the largest `k` with `s_1 + ... + s_k ≤ b`. The sorted order is the same for every budget. So are the running totals. Only `b` changes.

So we sort once and build the running totals once:

```
pre[0] = 0
pre[k] = pre[k - 1] + s_k      for k = 1 .. n
```

`pre[k]` is the cost of the `k` cheapest items. The answer for `b` is the largest `k` with `pre[k] ≤ b`.

**Example 2:** sample 2, prices `7 3 9`, budgets `2 18 20` → `0 2 3`.

**Why this example?** It is small enough to check every number by hand. Sorted: 3, 7, 9. Running totals: `pre = 0 3 10 19`. Budget 2: only `pre[0] = 0` is at most 2, so 0 items. Budget 18: `pre[2] = 10 ≤ 18` and `pre[3] = 19 > 18`, so 2 items. Budget 20: `pre[3] = 19 ≤ 20`, so all 3. Notice that the input order 7, 3, 9 is not sorted. Buying in input order would give `7, 10, 19` and the same answers here by luck, but sample 1 shows the difference.

**Example 3:** prices `5 5 5`, budget 10 → 2.

**Why this example?** Here the budget is **exactly** a running total: `pre = 0 5 10 15`, and `b = 10 = pre[2]`. "At most" includes equality, so the family spends all 10 rupees on 2 toys, and the answer is 2. This is the case that separates a correct search from an almost-correct one. The samples deliberately do not contain it.

Edge cases before any code:

- `b = 0`: answer 0.
- `b` smaller than the cheapest price: answer 0.
- `b` at least the total of all prices: answer `n`.
- `b` exactly equal to some `pre[k]`: answer `k`, not `k - 1`.
- Equal prices: they are different items, and each can be bought once.
- `n = 1`: the answer is 0 or 1.

### Brute force

The direct translation of the greedy: sort once, then for each budget walk along the sorted prices and add them while they fit.

```
sort p
for each budget b:
    spent = 0, k = 0
    while k < n and spent + p[k] <= b:
        spent = spent + p[k]
        k = k + 1
    print k
```

This is correct by the claim. It does sort the prices only once, which is good. But each budget can walk all `n` prices. With `n = q = 10^5` and budgets that cover every item, that is 10^10 additions. Our C++ version of exactly this loop took 3.9 seconds on such a test, with a limit of 1 second.

An even slower brute force, which we use only as a checker on tiny tests, does not trust the greedy at all: for each budget it tries every subset of items. That is `2^n` subsets, fine for `n ≤ 8` and hopeless beyond. Its job is to test the claim, not to be fast.

**Why is the walk slow?** Because every budget repeats the same additions: `p[0]`, then `p[0] + p[1]`, and so on. Those running totals are exactly `pre[1]`, `pre[2]`, and so on. We already decided to compute them once. What is left is to find the right `k` without walking.

### Optimal

The key fact about `pre`: **it only grows.** Every price is at least 1, so `pre[k] = pre[k - 1] + s_k > pre[k - 1]`. In fact it grows strictly: no 2 entries are equal.

So the entries that are at most `b` form a block at the start of the array, and the entries greater than `b` form a block at the end:

```
pre:     0    15    30  |  55    95   165        b = 54
         <= 54 ...... <=  |  > 54 ............ >
```

The answer is the index of the last entry in the first block. Finding the border of 2 blocks in a sorted array is exactly what binary search does, in O(`log n`) steps instead of O(`n`).

In C++ the library already has it. `upper_bound(pre.begin(), pre.end(), b)` returns the first position whose value is **greater than** `b`. Everything before it is at most `b`. So:

```
k = (upper_bound(pre.begin(), pre.end(), b) - pre.begin()) - 1
```

The `- 1` turns "the first position past the block" into "the last position in the block". Because `pre[0] = 0 ≤ b`, the first block is never empty, and `k` is never negative.

On sample 1, `pre = 0 15 30 55 95 165`:

```
b     first pre > b     upper_bound index    k
10    15                1                    0
54    55                3                    2
100   165               5                    4
500   (none)            6                    5
31    55                3                    2
```

For budget 500 there is no entry greater than 500, so `upper_bound` returns the end, index 6, and `k = 5 = n`. No special case is needed.

**Wrong turn 1: `lower_bound` instead of `upper_bound`.** The 2 functions sound alike and are often confused. `lower_bound` returns the first position whose value is **at least** `b`, that is `≥ b`. When `b` is not one of the values in `pre`, the first value `≥ b` and the first value `> b` are the same entry, so both functions return the same index. That is why the swap passes both samples: none of the sample budgets is a running total. **But this gives the wrong answer!** Take Example 3: `pre = 0 5 10 15` and `b = 10`. `lower_bound` stops at `pre[2] = 10`, because `10 ≥ 10`. Then `k = 2 - 1 = 1`. The family could buy 2 toys, and the program says 1. `upper_bound` skips past `pre[2] = 10`, because `10 > 10` is false, stops at `pre[3] = 15`, and gives `k = 3 - 1 = 2`.

The rule to remember: "at most `b`" means the border is between `≤ b` and `> b`, so you want the first `> b`: `upper_bound`. If the statement said "strictly less than `b`", the border would be between `< b` and `≥ b`, and `lower_bound` would be right.

Our hidden tests are full of budgets that equal a running total exactly. On 300 small random tests where about 1 budget in 3 is such a total, the `lower_bound` version differed from the correct answer on 200 of them.

**Wrong turn 2: forgetting to sort.** It is easy to build `pre` straight from the input, especially if you planned to sort "later". The running totals then follow the input order, they still grow, and the binary search still returns something. It is just the answer to a different question: how many items can be bought **in the given order**. On sample 1 the input order 40, 15, 70, 25, 15 gives running totals 40, 55, 125, 150, 165, so budget 54 gets 1 instead of 2. Here the sample catches it.

**Wrong turn 3: an `int` prefix array.** In Java it feels natural to read prices into an `int[]` and build an `int[] pre`. The prices fit, the sums do not. With prices near 10^9, `pre[3]` is about 3 · 10^9, past 2147483647, and it wraps to a negative number. Now `pre` is not sorted any more, and binary search on an unsorted array returns nonsense. Small tests never show this, because their sums are small. The fix: `long[] pre` in Java and `vector<long long>` in C++, and read the budget as `long` / `long long` too, since a budget can be up to 10^15.

**Wrong turn 4: the walk per budget.** Shown above as the brute force. It is correct on every test, so it is the worst kind of wrong: the verdict is time limit exceeded only on the big tests, after you have already relaxed.

> **Note:** "Many questions on the same data" is a signal: prepare something once, then answer each question in O(1) or O(`log n`). Here the preparation is sort plus prefix sums, and the answer is 1 binary search.

**Binary search by hand (Java, C, JavaScript).**

Java has `Arrays.binarySearch`, but it answers a different question: "where is this exact value?" It returns the index if `b` is in the array, and `-(insertion point) - 1` if it is not, where the insertion point is the index of the first value greater than `b`. Because our `pre` is strictly increasing, this can be turned into the answer:

```
int idx = Arrays.binarySearch(pre, b);
int k = idx >= 0 ? idx : -idx - 2;
```

If `b` is found at `idx`, then `pre[idx] = b ≤ b` and the next entry is larger, so `k = idx`. If not, the insertion point is `-idx - 1`, and `k` is 1 less: `-idx - 2`. This works only because `pre` has no repeated values. If an array has repeats, `Arrays.binarySearch` may return any of the equal positions, not the last one. That is an easy way to get a wrong answer in a different problem.

A version you can trust in every problem is to write the search yourself. We want the largest `k` in `0..n` with `pre[k] ≤ b`, and we know `k = 0` qualifies:

```
lo = 0, hi = n
while lo < hi:
    mid = (lo + hi + 1) / 2
    if pre[mid] <= b: lo = mid
    else:             hi = mid - 1
answer = lo
```

The loop keeps 1 promise: the answer is always in `lo..hi`. If `pre[mid] ≤ b`, then `mid` qualifies, so the answer is at least `mid`. If not, `mid` and everything after it fail, so the answer is at most `mid - 1`. The `+ 1` in `mid` matters. Without it, when `hi = lo + 1`, `mid` would equal `lo`, the branch `lo = mid` would change nothing, and the loop would never end. With it, `mid` is always above `lo`, so every step shrinks the range.

Our Java and C references use exactly this loop. Python has `bisect_right`, which is `upper_bound` under another name: it returns the first index whose value is greater than `b`.

> **Note:** For "the largest index with a value `≤ b`", write `upper_bound - 1` in C++, `bisect_right - 1` in Python, and a hand-written search that rounds `mid` up in Java. Test it on a value that is in the array, a value between 2 entries, a value below everything and a value above everything.

**C++.** Read prices into `vector<long long>`, sort, build `vector<long long> pre(n + 1)`. Read each budget as `long long`. Use `upper_bound`. Append answers to 1 string and print once. With `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, 2 · 10^5 numbers are read quickly.

**Java.** `BufferedReader` with `StringTokenizer`, never `Scanner` for 2 · 10^5 tokens. Use `long[]` for prices and prefix sums, and `Arrays.sort` on the `long[]`. `Arrays.sort` on a primitive array is a quicksort. In contests with open hacking, people build special inputs that make it slow, so some players shuffle the array before sorting. Our tests are not built that way, so a plain sort is fine here. Collect the output in a `StringBuilder`.

**Python.** `sorted`, a list `pre`, and `bisect_right`. Python integers do not overflow, so wrong turn 3 does not exist here, but wrong turn 4 hurts even more: a Python loop of 10^10 steps would take hours.

## Writing The Solution

Before typing, check:

- Are the prices sorted before the running totals are built?
- Does `pre` start with `pre[0] = 0` and have `n + 1` entries?
- Are `pre` and the budgets 64-bit in C++ and Java?
- Is the search "first value greater than `b`", then minus 1, not "first value at least `b`"?
- Does a budget above the total give `n`, and a budget of 0 give 0?
- Is the output built in 1 string and printed once?

[[code-tabs]]

All 5 versions do the same 3 things. They sort the prices. They build `pre` with a 0 in front, using 64-bit numbers. Then for each budget they find the last index with `pre[k] ≤ b`: C++ with `upper_bound`, Python with `bisect_right`, and Java, C and JavaScript with the hand-written loop that rounds `mid` up. In JavaScript the sums stay below 10^14 and the budgets below 10^15, both safely under 2^53, so plain numbers are exact; the prices go into a `Float64Array`, whose `sort` compares numbers, not strings.

## Testing / Reflection

Let's watch the Python version on sample 2: prices `7 3 9` and budgets `2 18 20`.

[[visual:basket-dry-run]]

After sorting, the prices are 3, 7, 9. The first loop builds `pre[1] = 3`, `pre[2] = 10` and `pre[3] = 19`. Then the budgets. For 2, the first entry greater than 2 is `pre[1] = 3`, at index 1, so `k = 0`. For 18, the first entry greater than 18 is `pre[3] = 19`, at index 3, so `k = 2`. For 20, no entry is greater than 20, so `bisect_right` returns 4, the length of `pre`, and `k = 3`.

The edge cases by hand:

- Prices `5 5 5`, budget 10: `pre = 0 5 10 15`, the first entry greater than 10 is at index 3, `k = 2`. The `lower_bound` version prints 1.
- Prices `5 5 5`, budget 15: `k = 3`, all items, with nothing left over.
- Any prices, budget 0: the first entry greater than 0 is `pre[1]`, so `k = 0`.
- 1 item of price 10^9, budget 10^9: answer 1, again an exact match.
- 3 items of price 10^9, budget 3 · 10^9: answer 3. In an `int` prefix array, `pre[3]` has wrapped to a negative number.

Then a stress test against the subset brute force, which does not use the greedy claim at all. If the claim were wrong, this test would find it:

```
for i in $(seq 1 300); do
  echo "$i 0 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

All 300 agreed. The small generator makes about 1 budget in 3 equal to a running total exactly, and many others 1 below or 1 above a running total. Those are the budgets that sit right on the border of the 2 blocks, which is where off-by-one mistakes live.

> **Note:** When a solution uses a search on a sorted array, a random stress test can miss the 1 case that matters: a value that is exactly in the array. Make your generator produce those values on purpose.

**Time complexity:** O(`n log n`) for the sort, O(`n`) for the prefix sums, and O(`log n`) per budget: O(`n log n + q log n`) in total.

**Space complexity:** O(`n`) for the sorted prices and the prefix array.

Interesting observations:

- **The greedy needs its proof.** "Buy the cheapest first" is right here because only the count matters and the sum of the `k` smallest is the smallest sum of any `k`. If items had different values to the family, the same greedy would fail.
- **Prefix sums of a sorted array of positive numbers are strictly increasing.** That is what makes them searchable. The same idea answers "how many items fit" in many disguises.
- **`upper_bound` and `lower_bound` differ only on exact matches.** So the bug is invisible on random data with large values, and very visible on hand-made tests.

How we tested it:

- The subset brute force checked 300 small inputs, which also checks the greedy claim.
- Hidden tests contain budgets exactly equal to a running total, 1 below and 1 above: these catch `lower_bound`.
- Prices near 10^9 with long prefixes catch the `int` prefix array.
- 10^5 budgets that each cover all 10^5 items catch the walk per budget.
- Unsorted input orders catch the missing sort.

Common mistakes:

- Using `lower_bound` (first `≥ b`) instead of `upper_bound` (first `> b`).
- Building the running totals before sorting, or never sorting.
- Keeping prices or running totals in `int`.
- Reading a budget into `int`: budgets go up to 10^15.
- Walking the sorted list for every budget.
- In Java, using `Arrays.binarySearch` and forgetting how to decode a negative result.

**The mistake most likely to cost a penalty in a live contest: `lower_bound` instead of `upper_bound`.** It passes both samples and almost any random test you try by hand, because random budgets rarely hit a running total exactly. The hidden tests do hit them, and the verdict is wrong answer on a test you never thought about. Before submitting, try 1 budget that equals a running total.

Related problems in this set: `range-rainfall-queries` (problem A5, prefix sums with many questions) and `pair-total-count` (problem A4).

Interview follow-ups:

- **What if the families also want the money left over?** It is `b - pre[k]` for the same `k`: 1 subtraction more per question.
- **What if each family must buy 1 chosen item `x` first?** Pay `p_x`, then buy as many of the other items as `b - p_x` allows. Let `pos` be the 1-based place of `x` in the sorted list. The `k` cheapest other items cost `pre[k]` when `k < pos`, and `pre[k + 1] - p_x` when `k ≥ pos`. Both pieces grow with `k`, so 1 binary search still finds the largest `k`, and the answer is `k + 1`.
- **What if prices change between questions?** Sorting again each time is O(`n log n`) per change. A balanced tree or a Fenwick tree over the price values keeps both the counts and the sums, and allows a search on them in O(`log` of the value range).
- **What if each item may be bought at most twice?** Put every price into the list twice and run the same method on `2n` prices. The greedy proof does not change, and the largest running total becomes 2 · 10^14, still far inside 64 bits.

**Revision card:** sort, build `pre` with `pre[0] = 0` in 64 bits, and for each budget answer `upper_bound(pre, b) - 1`, the largest `k` with `pre[k] ≤ b`. Greedy proof: the `j`-th smallest of any `k` items is at least the `j`-th smallest overall. O(`(n + q) log n`). Traps: `lower_bound`, no sort, `int` sums, a walk per budget.

**Sort once, add once, and for every budget search for the first running total that is too big: upper bound, then step back 1.**
