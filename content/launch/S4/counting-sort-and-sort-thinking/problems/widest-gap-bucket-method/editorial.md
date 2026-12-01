## Problem

**Given `n` seed weights, put them in sorted order and print the widest gap between 2 neighbouring weights. With 1 seed, or with all weights equal, print 0.**

```
Input:
6
13 2 29 7 20 5

Output:
9
```

In sorted order the weights are `2, 5, 7, 13, 20, 29`. The gaps between neighbours are `3, 2, 6, 7, 9`. The widest is `9`, between `20` and `29`, so Kavya draws her cut line there.

## Understand The Problem

Let's not jump to code. The statement is short, but it hides 2 different jobs, and it is worth naming them before we look for a fast way.

- **The order we are given is not the order that matters.** The seeds come in the order they were weighed. The gaps are measured in **sorted** order. So `13` and `2`, which stand next to each other in the input, are not neighbours at all.
- **A gap is between neighbours, not between any 2 weights.** `29 - 2 = 27` is the full spread, not a gap. The widest gap is the biggest empty stretch on the number line that has a seed at both ends and no seed inside.
- **Repeats are allowed.** 2 seeds of weight `50` are neighbours with a gap of `0`. They never make the answer bigger, but they must not break the code either.

Here is Sample 1 drawn on a number line. Each `*` is a seed:

```
0    5    10   15   20   25   30
  *  * *     *      *        *
  2  5 7    13     20       29
```

The empty stretches are `2..5`, `5..7`, `7..13`, `13..20` and `20..29`. The longest is `20..29`, of length 9.

**Why would a lab want this number?** When a batch holds 2 kinds of seed, say a light variety and a heavy one, their weights form 2 groups on the line. The widest gap is where 1 group ends and the other begins. It is a simple, honest place to draw a grading line, and it costs nothing more than the weights themselves.

> **Note:** In an interview, say back what "neighbour" means before you write anything: "neighbours in sorted order, so I compare each weight with the next larger or equal one, not with the next one in the input". This one sentence rules out the most common wrong answer.

The shape of the solution, before we know it:

```
read n and a[1..n] -> find the widest gap between sorted neighbours -> print 1 number
```

### Questions about the input

- How many seeds? **From 1 to 2 · 10^5.** So `n = 1` is possible, and then there are no neighbours.
- How heavy is a seed? **From 0 to 10^9.** 0 is allowed.
- Are the weights sorted? **No,** they come in the order they were measured.
- Can 2 seeds weigh the same? **Yes.** Even all of them can.

### Questions about the output

- How many numbers? **Exactly 1.**
- What if there is 1 seed? **Print 0.**
- What if all weights are equal? **Print 0,** because every gap is 0.
- How big can the answer be? **At most `10^9 - 0 = 10^9`.** That fits in an `int`, but we will see that a product in the fast method does not.
- If 2 gaps tie for the widest? **Print the size once.** We never print where the gap is.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work some examples by hand.

**Example 1:** Sample 1, `13 2 29 7 20 5` → `9`.

**Why this example?** It is small enough to keep in your head, the input order is shuffled, and the widest gap is not the first or the smallest one. It also leaves some room on the number line with no seed at all, which will matter for the fast method.

**Example 2:** `8 8 8 8 8` → `0`.

**Why this example?** All weights are equal. Every gap is 0, and the full spread `hi - lo` is 0 too. Any formula that divides by the spread breaks here, so we keep this case in mind from the start.

**Example 3:** `50 10 50 1000000000` → `999999950`.

**Why this example?** It has a repeated weight and 1 seed far away from the rest. The widest gap ends at the heaviest seed, and almost all of the range lo..hi is empty.

**Example 4:** `1 100 2 99 3 98` → `95`.

**Why this example?** In the input order, every pair of neighbours is far apart: `|100 - 1| = 99`, `|2 - 100| = 98`, and so on. In sorted order, `1 2 3 98 99 100`, the neighbours are close except for 1 jump: `98 - 3 = 95`. Comparing input neighbours gives 99, which is wrong.

Let's start from index 0 and answer Example 1 the plain way. Sort first: `2 5 7 13 20 29`. Then walk the neighbours:

- `5 - 2 = 3`. Widest so far: 3.
- `7 - 5 = 2`. Still 3.
- `13 - 7 = 6`. Now 6.
- `20 - 13 = 7`. Now 7.
- `29 - 20 = 9`. Now 9.

The answer is 9.

Observations:

- **After sorting, the task is a single pass.** Each gap is `s[i] - s[i - 1]` for the sorted array `s`. This is exactly the "what becomes easy after sorting" idea from the lesson.
- **There are `n - 1` gaps, and they add up to `hi - lo`.** In Example 1: `3 + 2 + 6 + 7 + 9 = 27 = 29 - 2`. The gaps tile the range from the lightest to the heaviest seed with no overlap.
- **So the widest gap is at least the average gap.** If all `n - 1` gaps were smaller than `(hi - lo) / (n - 1)`, their sum would be smaller than `hi - lo`. In Example 1 the average is `27 / 5 = 5.4`, and indeed the widest gap, 9, is at least 5.4.
- **Equal weights and 1 seed both give 0.** We can answer them before any other work.

**A wrong turn first.** It is tempting to skip the sort: "the gap is between neighbours, so compare `a[i]` with `a[i - 1]`". On Example 4, `1 100 2 99 3 98`, that compares `1` with `100` and gets 99. **But this gives the wrong answer!** The answer is 95. Seeds that were weighed one after another are not neighbours on the number line. **Lesson: when a problem talks about "neighbours", "next larger" or "closest", ask in which order. If it is by value, sorted order is what you must think in, even if you never call a sort.**

### Brute force

Without a sort, the plainest correct idea is to find the next larger weight of every seed by looking at all the others:

```
best = 0
for each i:
    next = infinity
    for each j:
        if a[j] > a[i] and a[j] < next: next = a[j]
    if next exists: best = max(best, next - a[i])
print best
```

Why is this correct? For each weight `a[i]`, `next` is the smallest weight above it, so `next - a[i]` is exactly the gap that starts at `a[i]` in sorted order. Every gap with a positive size starts at some weight, so every such gap is checked. Equal weights are skipped by `a[j] > a[i]`, which is fine, since their gap is 0.

How slow is it? It does `n` steps for each of `n` seeds, so `n²` steps. At `n = 2 · 10^5` that is `4 · 10^10` comparisons. Even a fast C++ loop needs more than 20 seconds for that in our tests, against a limit of 1 second.

**The better way is the sort we already did by hand.** Sort, then 1 pass over the neighbours: `O(n log n)`. At `n = 2 · 10^5`, `n log n` is about `3.5 · 10^6`, which runs in a few milliseconds. **This passes every test, and it is the right first answer in an interview.** Say it, write it, and then offer the linear method when the interviewer asks "can you do better than sorting?".

### Optimal

Can we find the widest gap without sorting at all? The observation about the average gap says yes.

Let `lo` be the lightest weight, `hi` the heaviest, and suppose `hi > lo` and `n ≥ 2`. Let `W = (hi - lo) / (n - 1)`, the average gap. We know:

```
widest gap >= W
```

Now cut the range from `lo` to `hi` into **buckets** of width `W`. Bucket `b` covers the weights from `lo + b · W` up to just below `lo + (b + 1) · W`. In whole numbers, weight `v` goes to bucket

```
b = (v - lo) * (n - 1) / (hi - lo)      (integer division)
```

Then `lo` lands in bucket 0 and `hi` lands in bucket `n - 1`. That gives `n` buckets, numbered 0 to `n - 1`, and the last one holds only weights equal to `hi`.

**The key fact:** 2 weights in the same bucket differ by **less than** `W`. A bucket is `W` wide and does not include its right end. But the widest gap is **at least** `W`. So the widest gap can never have both of its ends inside 1 bucket. It always starts in one bucket and ends in a later one.

That means we do not need the order of the weights inside a bucket at all. For the gaps that cross from one bucket to the next non-empty bucket, only 2 numbers per bucket matter: **its smallest weight and its largest weight**. The gap that leaves bucket `b` starts at the largest weight of `b` and ends at the smallest weight of the next non-empty bucket. Empty buckets in between are simply jumped over: the gap runs across them.

So the method is:

1. If `n = 1` or `hi = lo`, print 0.
2. For each weight, find its bucket and update that bucket's count, min and max.
3. Walk the buckets from 0 to `n - 1`. Keep `prev`, the largest weight of the last non-empty bucket. For each non-empty bucket `b`, the jump `bmin[b] - prev` is a candidate. Then set `prev = bmax[b]`.
4. Print the largest jump.

Let's run Example 1. `n = 6`, `lo = 2`, `hi = 29`, `hi - lo = 27`, `n - 1 = 5`. So `b = (v - 2) · 5 / 27`:

| v | (v - 2) · 5 | / 27 | bucket |
|---|---|---|---|
| 13 | 55 | 2 | 2 |
| 2 | 0 | 0 | 0 |
| 29 | 135 | 5 | 5 |
| 7 | 25 | 0 | 0 |
| 20 | 90 | 3 | 3 |
| 5 | 15 | 0 | 0 |

The buckets after step 2:

| bucket | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| count | 3 | 0 | 1 | 1 | 0 | 1 |
| min | 2 | - | 13 | 20 | - | 29 |
| max | 7 | - | 13 | 20 | - | 29 |

Now the walk. `prev = bmax[0] = 7`.

- Bucket 1 is empty: skip.
- Bucket 2: `13 - 7 = 6`. Widest so far 6. `prev = 13`.
- Bucket 3: `20 - 13 = 7`. Widest 7. `prev = 20`.
- Bucket 4 is empty: skip.
- Bucket 5: `29 - 20 = 9`. Widest 9. `prev = 29`.

The answer is 9, the same as with sorting. Look at what we never computed: the gaps `5 - 2 = 3` and `7 - 5 = 2` inside bucket 0. They are both smaller than `W = 5.4`, exactly as the key fact promised, so dropping them cost nothing.

Let's also check Example 3, `50 10 50 1000000000`. `lo = 10`, `hi = 10^9`, `n - 1 = 3`. The weight 50 goes to bucket `40 · 3 / 999999990 = 0`, and so does 10. `10^9` goes to bucket 3. Buckets 1 and 2 are empty. The walk: `prev = bmax[0] = 50`, then bucket 3 gives `1000000000 - 50 = 999999950`. Here the widest gap jumps over 2 empty buckets in one go.

**A second wrong turn.** A natural first try at buckets is to compute the width as a whole number, `W = (hi - lo) / (n - 1)` rounded down, and then put `v` into bucket `(v - lo) / W`. On Example 1 that gives `W = 27 / 5 = 5`, and `29` goes to bucket `27 / 5 = 5`, which still fits. But take 4 seeds `0 1 2 5`: `W = 5 / 3 = 1`, and `5` goes to bucket `5 / 1 = 5`, while there are only 4 buckets. Worse, with 3 seeds `0 0 1` the width is `1 / 2 = 0`, and the program divides by 0. **But this gives the wrong answer, or no answer at all!** Rounding the width down makes every bucket a little too narrow, so the buckets no longer reach `hi`. **Lesson: never round a quantity you will divide by. Multiply first, `(v - lo) * (n - 1)`, and divide by the exact range `hi - lo` last; the only rounding then happens once, at the very end, and it can only move a weight down to a lower bucket.**

**Why must there be at least 1 empty bucket, or does there?** There are `n` weights and `n` buckets, so it is possible that every bucket holds exactly 1 weight: think of evenly spaced weights like `10 20 30 40`. Then every gap equals `W` exactly, and the walk still finds it, because it compares each bucket with the one before. The pigeonhole idea does not need an empty bucket. It only needs "a bucket is narrower than the widest gap", and that is always true.

> **Note:** The product `(v - lo) * (n - 1)` can reach `10^9 · 2 · 10^5 = 2 · 10^14`. That does not fit in a 32-bit `int`. Compute it in `long long` (C++) or `long` (Java) and divide after. Doing the division first, `(v - lo) / W` with `W` rounded down, can push `hi` into bucket `n` and run off the end of the array.

**C++.**

```cpp
long long lo = *min_element(a.begin(), a.end());
long long hi = *max_element(a.begin(), a.end());
if (n == 1 || lo == hi) { cout << 0 << '\n'; return 0; }
vector<int> cnt(n, 0);
vector<long long> bmin(n, 0), bmax(n, 0);
for (long long v : a) {
    int b = (int)((v - lo) * (n - 1) / (hi - lo));
    if (cnt[b] == 0) { bmin[b] = v; bmax[b] = v; }
    else { bmin[b] = std::min(bmin[b], v); bmax[b] = std::max(bmax[b], v); }
    cnt[b]++;
}
long long best = 0, prev = bmax[0];
for (int b = 1; b < n; b++) {
    if (cnt[b] == 0) continue;
    best = std::max(best, bmin[b] - prev);
    prev = bmax[b];
}
```

`bmax[0]` is safe to read at once, because bucket 0 always holds `lo`. The `cnt` array tells an empty bucket from a bucket that holds the weight 0, which matters because 0 is a legal weight.

**Java.**

```java
int[] cnt = new int[n];
long[] bmin = new long[n], bmax = new long[n];
for (long v : a) {
    int b = (int) ((v - lo) * (n - 1) / (hi - lo));
    if (cnt[b] == 0) { bmin[b] = v; bmax[b] = v; }
    else { bmin[b] = Math.min(bmin[b], v); bmax[b] = Math.max(bmax[b], v); }
    cnt[b]++;
}
long best = 0, prev = bmax[0];
for (int b = 1; b < n; b++) {
    if (cnt[b] == 0) continue;
    best = Math.max(best, bmin[b] - prev);
    prev = bmax[b];
}
```

`v` and `lo` are `long`, so `(v - lo) * (n - 1)` is computed in 64 bits even though `n` is an `int`. If `a` were an `int[]`, write `(long) (v - lo) * (n - 1)`; otherwise the product wraps around before it is ever divided.

**Why is it correct?** Take the 2 sorted neighbours `x < y` with the widest gap `y - x ≥ W`. They are in different buckets, since a bucket is narrower than `W`. No weight lies strictly between them, so every bucket strictly between their buckets is empty, `x` is the largest weight in its bucket, and `y` is the smallest in its own. The walk compares exactly `bmin[bucket of y] - bmax[bucket of x]`, so it sees `y - x`. And every jump the walk measures is a real gap between 2 sorted neighbours, so it never reports something too large.

**Complexity boxes.** The brute force is `O(n²)`. Sorting gives `O(n log n)`. Is `O(n)` possible? It needs about `O(1)` work per weight, and the buckets give exactly that: 1 division and 2 comparisons per weight, then 1 pass over `n` buckets. Counting sort is not an option here, since the values go up to `10^9`, and radix sort would also give linear time but with more passes. The bucket method uses the special shape of this question, "only the widest gap", to throw away the order inside each bucket.

## Writing The Solution

If the bucket table above is clear, the code is short. Sanity checks first:

- Is `n = 1` or `hi = lo` handled before the division?
- Is the bucket index computed in 64 bits, and does `hi` land in bucket `n - 1`, not `n`?
- Are there `n` buckets, so that index `n - 1` is valid?
- Does each bucket keep a count, so an empty bucket is not confused with a bucket holding 0?
- Does the walk start with `prev = bmax[0]` and begin at bucket 1?
- Is `prev` moved to `bmax[b]` after each non-empty bucket, not to `bmin[b]`?

**About the input size.** 2 · 10^5 weights fill almost 900 KB of input in our largest tests. C++ turns off stream syncing with `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and Java reads with the small `In` class (a `BufferedReader` and a `StringTokenizer`). Only 1 number is printed, so output speed does not matter here.

**Test it against the sort.** The sorting solution is 4 lines and obviously right, which makes it a perfect checker. Generate random lists of 2 to 10 weights from a small range like 0..20 (so there are many repeats and many empty buckets), run both, and stop at the first difference. A loop like that catches a wrong bucket formula, a forgotten `prev` update or an off-by-one in the bucket count within seconds.

[[code-tabs]]

The C++ and Java code follow the same steps: read the weights, find `lo` and `hi`, answer 0 early if needed, fill the buckets, walk them. The Python reference is the same program with lists. The C version uses `calloc` for the counts so they start at 0. JavaScript stores numbers as 64-bit floats, which hold every whole number up to about `9 · 10^15` exactly, so `(v - lo) * (n - 1)` is exact there and `Math.floor` does the integer division.

## Testing / Reflection

Let's run the code on Sample 1. We watch each weight drop into its bucket, and then the walk over the non-empty buckets.

[[visual:seed-buckets-dry-run]]

The weights 2, 7 and 5 share bucket 0, while 13, 20 and 29 each have their own bucket, and buckets 1 and 4 stay empty. The walk measures `13 - 7 = 6`, `20 - 13 = 7` and `29 - 20 = 9`, and prints 9.

**Time complexity:** `O(n)`. Finding `lo` and `hi` is 1 pass, putting the weights into buckets is 1 pass, and walking the `n` buckets is 1 pass. For `n = 2 · 10^5` that is under `10^6` simple steps. The sorting version is `O(n log n)`, also fast enough here; the brute force is `O(n²)`, about `4 · 10^10` steps.

**Space complexity:** `O(n)` for the 3 bucket arrays, on top of the input.

Interesting observations:

- **An average gives a lower bound on the maximum.** The `n - 1` gaps add up to `hi - lo`, so the widest is at least the average. This is the pigeonhole principle in its most useful form.
- **A lower bound tells you what you may ignore.** Since the answer is at least `W`, nothing smaller than `W` matters, so everything inside a bucket of width `W` can be thrown away.
- **Buckets keep only a summary.** Each bucket stores 3 numbers, not its weights. Choosing the right summary is the whole trick.
- **Empty buckets are not a problem, they are the answer.** The widest gap usually runs across 1 or more empty buckets.
- **Sorting is still the honest baseline.** For `n = 2 · 10^5` it is fast, short and easy to trust. The bucket method matters when sorting is not allowed, or as an interview step up.

**What the wrong solutions print.** It helps to see each mistake fail on a real input. On Sample 1, the solution that never sorts compares `13` with `2`, `2` with `29`, `29` with `7` and so on, and prints `27`, the full spread, instead of 9. The solution that compares only touching buckets looks at buckets 2 and 3, the only pair of non-empty buckets that sit side by side, and prints `7`: it never measures the jump from bucket 3 over the empty bucket 4 to bucket 5. The solution that forgets the all-equal case crashes on Sample 2 with a division by zero. And the scan for the next larger weight prints the right number, but only after 20 seconds on the largest tests. Each of these failures is cheap to find with a small stress test against the sorting solution, except the last one, which needs a large input on purpose.

How we tested it:

- The sorting brute force checked every small test.
- 1 seed, 2 seeds and all-equal lists test the early return and the `hi - lo = 0` case.
- Evenly spaced weights put exactly 1 weight in every bucket, so the walk never skips.
- 2 tight clusters at the ends of the range leave hundreds of empty buckets between them, which catches comparing only touching buckets.
- Zigzag inputs, small, large, small, large, catch solutions that never sort.
- Weights up to `10^9` with 75,000 seeds push `(v - lo) * (n - 1)` past `2^31 - 1`.
- 2 · 10^5 seeds catch the `O(n²)` scan for the next larger weight.

Common mistakes:

- Comparing neighbours in the input order instead of the sorted order.
- Dividing by `hi - lo` when all the weights are equal.
- Computing `(v - lo) * (n - 1)` in a 32-bit `int`.
- Making only `n - 1` buckets, so `hi` falls off the end.
- Comparing bucket `b` only with bucket `b - 1`, which misses gaps over empty buckets.
- Using `0` as "empty" in `bmin`, when 0 is a real weight.

Related problems in this chapter: `widest-gap-between-posts` (the same question on a smaller scale, solved by sorting), `gaps-in-ticket-series` (listing every missing number between the lightest and the heaviest) and `exam-marks-counting-sort` (when the range is tiny, a count array sorts in linear time).

Interview follow-ups:

- **What if you also need where the gap is?** Keep, with `best`, the 2 weights `prev` and `bmin[b]` that gave it. If several gaps tie, decide with the interviewer which one to report, for example the lightest.
- **What about the smallest gap instead?** The bucket trick does not work: the smallest gap usually lies inside a bucket. Sort and scan, `O(n log n)`.
- **What if the weights are real numbers?** The same buckets work with `floor((v - lo) / (hi - lo) * (n - 1))`, but watch rounding at `hi`: clamp the index to `n - 1`.
- **What if the values are tiny, say up to 1000?** A count array over `0..1000` lists the values in order in `O(n + 1000)`, and the gaps come from the walk over the counts. That is counting sort, the first idea of this chapter.
- **Could you use fewer buckets?** With `n - 1` buckets of width `W` and the min and max kept aside, it still works, but `n` buckets with the formula above need no special case for `hi`.

**Revision card:** if `n = 1` or `hi = lo`, print 0; else `n` buckets, `b = (v - lo) · (n - 1) / (hi - lo)` in 64 bits; keep count, min, max; answer = largest `bmin[b] - prev` over non-empty buckets; `O(n)`; sorting in `O(n log n)` also passes.

**When the answer has a lower bound, everything smaller than that bound can be thrown away: buckets of that width keep only the numbers that can still matter.**
