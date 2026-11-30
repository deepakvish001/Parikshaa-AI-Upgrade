## Problem

**Given the daily stock changes `c[1..n]` of a godown, the stock at the end of day `i` is `S[i] = c[1] + ... + c[i]`. Answer `q` questions: for days `l` to `r`, print `S[l] + S[l + 1] + ... + S[r]`, the stock-days of those days.**

```
Input:
5 3
3 -1 2 -5 4
1 5
2 4
4 5

Output:
11
5
2
```

The stock at the end of the 5 days is `S = 3, 2, 4, -1, 3`. Days 1 to 5 give `3 + 2 + 4 - 1 + 3 = 11`. Days 2 to 4 give `2 + 4 - 1 = 5`. Days 4 to 5 give `-1 + 3 = 2`: day 4 is a backlog day, and it adds its negative stock.

## Understand The Problem

Let's not jump to code. This problem has **2 layers of sums**, and almost every mistake comes from mixing them up. So let's name them.

- **Layer 0, the changes:** `c[i]`, how many bags came in (positive) or went out (negative) on day `i`.
- **Layer 1, the stock:** `S[i] = c[1] + ... + c[i]`, the bags in the godown at the end of day `i`. This is a running total of the changes. It can be negative, which means a backlog.
- **Layer 2, the bill:** for a question `(l, r)`, the sum `S[l] + ... + S[r]`. This is a range sum, but over the stock, not over the changes.

Here is Sample 1, day by day:

| day | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| c (change) | 3 | -1 | 2 | -5 | 4 |
| S (stock) | 3 | 2 | 4 | -1 | 3 |

The question "days 2 to 4" adds the second row from day 2 to day 4: `2 + 4 + (-1) = 5`. It does **not** add the first row: `-1 + 2 - 5 = -4` would be the change in stock over those days, a different thing.

**Why would anyone want this number?** A godown that charges rent per bag per day sends a bill like this: 4 bags kept for 1 day and 1 bag kept for 4 days both cost "4 bag-days". Summing the stock over the days gives exactly that. Backlog days count with a minus sign here, as a credit, so the bill stays a plain sum.

> **Note:** In an interview, ask "what exactly is added up?" before anything else. "The sum over days `l` to `r`" can mean the changes or the levels. One wrong guess and every answer is wrong, even with perfect code.

The shape of the solution, before we know it:

```
read n, q and c[1..n] -> prepare something in O(n) -> answer each (l, r) in O(1) -> print q lines
```

### Questions about the input

- How many days? **From 1 to 2 · 10^5.**
- How many questions? **From 1 to 5 · 10^4.**
- How big is a change? **From -10^4 to 10^4.** It can be 0 and it can be negative.
- Is `l ≤ r` always? **Yes,** and both are between 1 and `n`. Days are numbered from 1.
- Can the same question repeat? **Yes.** Each copy gets its own line.

### Questions about the output

- How many lines? **1 per question, `q` lines.**
- Can an answer be negative? **Yes,** when the backlog days outweigh the others. It can also be 0.
- How big can an answer get? The stock after `i` days is at most `10^4 · i` in size, so at most `2 · 10^9`. That still fits in an `int`, which holds up to `2,147,483,647`, but only just. The bill adds up to `2 · 10^5` such values: at most `10^4 · (1 + 2 + ... + n) = 10^4 · n(n + 1) / 2`, about `2 · 10^14`. **That needs 64 bits:** `long long` in C++, `long` in Java.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few questions by hand.

**Example 1:** Sample 1, `c = 3 -1 2 -5 4` with questions `(1, 5)`, `(2, 4)`, `(4, 5)` → `11`, `5`, `2`.

**Why this example?** It has a negative change and a backlog day (day 4, stock -1), and its questions start at day 1, in the middle, and near the end. A question that starts at day 1 checks that "the day before `l`" is handled when there is no such day.

**Example 2:** `c = -2 -3 1 0` with `(1, 1)`, `(2, 3)`, `(1, 4)` → `-2`, `-9`, `-15`.

**Why this example?** The godown is in backlog on every day, so every answer is negative. It also has a question of 1 day, `(1, 1)`, the smallest range, and a day with change 0 whose stock is still -4, not 0.

**Example 3:** `c = 5 0 0` with `(2, 3)`, `(1, 3)` → `10`, `15`.

**Why this example?** It is the trap in its cleanest form. Days 2 and 3 have no change at all, yet the godown holds 5 bags on each of them, so the bill for days 2 to 3 is 10. A solution that adds the changes prints 0. A solution that "starts the stock fresh at day `l`" also prints 0.

**Example 4:** `c = 5 -5 5 -5 5 -5` with `(1, 6)` → `15`.

**Why this example?** The stock jumps 5, 0, 5, 0, 5, 0, and the total change over all 6 days is 0. The bill is 15: 3 days with 5 bags. This shows again that the bill depends on the levels, while the total change can hide everything.

Let's start from day 1 and answer Example 1 by hand. First the stock, 1 day at a time:

- `S[1] = 3`.
- `S[2] = S[1] + c[2] = 3 + (-1) = 2`.
- `S[3] = 2 + 2 = 4`.
- `S[4] = 4 + (-5) = -1`.
- `S[5] = -1 + 4 = 3`.

Then the questions, by adding the stock:

- `(1, 5)`: `3 + 2 + 4 + (-1) + 3 = 11`.
- `(2, 4)`: `2 + 4 + (-1) = 5`.
- `(4, 5)`: `-1 + 3 = 2`.

Observations:

- **The stock is a prefix sum of the changes.** `S[i] = S[i - 1] + c[i]`, with `S[0] = 0` because the godown starts empty.
- **Each question is a range sum over `S`.** Not over `c`. And range sums over a fixed array are exactly what prefix sums answer in O(1).
- **So we need a prefix sum of the prefix sum.** Build `S` from `c`, then build the running total of `S`.
- **The stock before day `l` matters.** Whatever is in the godown on the morning of day `l` stays there and is billed on every day from `l` to `r`.

**A wrong turn first.** The lesson of this chapter is "range sum = `pre[r] - pre[l - 1]`", so the hand moves by itself: build `pre` over `c` and print `pre[r] - pre[l - 1]`. On Example 1, question `(2, 4)`, that gives `c[2] + c[3] + c[4] = -1 + 2 - 5 = -4`. **But this gives the wrong answer!** The answer is 5. `pre[r] - pre[l - 1]` over `c` is `S[r] - S[l - 1]`, the change in stock from the evening of day `l - 1` to the evening of day `r`. That is 1 number about 2 days, not a sum over all the days in between. **Lesson: a prefix sum answers "sum of the array it was built on". Ask which array the question sums, and build the prefix sum on that array.**

**A second wrong turn.** Someone sees the problem and builds the stock from day `l`: "for days `l` to `r`, start at 0 and add `c[l]`, `c[l + 1]`, ... as we go". On Example 3, question `(2, 3)`, the stock starts at 0, adds `c[2] = 0` and `c[3] = 0`, and the bill is 0. **But this gives the wrong answer!** The 5 bags from day 1 are still in the godown on days 2 and 3. The restarted stock is too small by `S[l - 1]` on every day, so the restarted bill is too small by `(r - l + 1) · S[l - 1]`. **Lesson: a running total depends on everything before it. A range of `S` cannot be rebuilt from the range of `c` alone.**

### Brute force

The plain way follows the story: for each question, walk the days from 1, keep the stock, and add it to the bill on the days `l` to `r`.

```
for each question (l, r):
    stock = 0, bill = 0
    for day = 1 .. r:
        stock += c[day]
        if day >= l: bill += stock
    print bill
```

It is clearly correct: the stock is built from day 1, so it is the true `S[day]`, and the bill adds exactly the days `l` to `r`. It uses 64-bit `stock` and `bill`.

How slow is it? Each question walks up to `n` days. With `n = 2 · 10^5` and `q = 5 · 10^4`, that is up to `10^10` steps. In our largest tests (2 · 10^5 days and 4 · 10^4 questions that all reach the last day) it is `8 · 10^9` steps, and the C++ version takes more than 5 seconds against a 1 second limit. It is a fine checker for small tests.

Where is the waste? Every question rebuilds the same stock values `S[1], S[2], ...` again, and then adds up almost the same days again. Both jobs can be done once, before the questions.

### Optimal

Do both prefix steps once.

**Step 1: the stock.** `S[0] = 0` and `S[i] = S[i - 1] + c[i]` for `i = 1..n`.

**Step 2: the running bill.** Let `P2[i] = S[1] + S[2] + ... + S[i]`, the stock-days of days 1 to `i`. Then `P2[0] = 0` and `P2[i] = P2[i - 1] + S[i]`.

**Step 3: each question.** The stock-days of days `l` to `r` are the stock-days of days 1 to `r`, minus those of days 1 to `l - 1`:

```
answer(l, r) = P2[r] - P2[l - 1]
```

Let's walk Example 1:

| i | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| c[i] | - | 3 | -1 | 2 | -5 | 4 |
| S[i] | 0 | 3 | 2 | 4 | -1 | 3 |
| P2[i] | 0 | 3 | 5 | 9 | 8 | 11 |

- `(1, 5)`: `P2[5] - P2[0] = 11 - 0 = 11`.
- `(2, 4)`: `P2[4] - P2[1] = 8 - 3 = 5`.
- `(4, 5)`: `P2[5] - P2[3] = 11 - 9 = 2`.

All 3 match the hand run. Notice `P2[4] = 8` is smaller than `P2[3] = 9`: day 4 has a stock of -1, so it lowers the running bill. `P2` does not have to grow.

And Example 3, `c = 5 0 0`: `S = 5 5 5`, `P2 = 5 10 15`. Question `(2, 3)` is `P2[3] - P2[1] = 15 - 5 = 10`. The 5 bags carried in from day 1 are inside `S[2]` and `S[3]`, so the formula bills them without any special care.

Example 2 is worth a run too, because every number is negative. `c = -2 -3 1 0` gives `S = -2 -5 -4 -4` and `P2 = -2 -7 -11 -15`. Question `(2, 3)` is `P2[3] - P2[1] = -11 - (-2) = -9`. Subtracting a negative `P2[l - 1]` adds it back, which is right: days 1 to 3 cost -11, day 1 alone cost -2, so days 2 to 3 cost -9. Nothing in the formula cares about signs, as long as the type can hold them. Question `(1, 1)` is `P2[1] - P2[0] = -2`, a range of 1 day, and `(1, 4)` is `P2[4] - P2[0] = -15`.

**A picture that helps.** Draw the stock as a bar chart: day `i` is a bar of height `S[i]`, up for stock and down for backlog. The bill for days `l` to `r` is the total area of the bars from `l` to `r`, with bars below the line counted as negative area. `P2[i]` is the area from day 1 to day `i`. So the answer is "area up to `r` minus area up to `l - 1`", the same as cutting a strip out of a long ribbon by measuring 2 lengths from the same end. The changes `c[i]` are only the steps between neighbouring bars. Knowing the steps from `l` to `r` tells you how the bars move inside the range, but not how high the first bar stands, and the height of the first bar is `S[l - 1] + c[l]`, which depends on days before `l`.

> **Note:** Keep both arrays 1-based with a 0 in front: `S[0] = 0` and `P2[0] = 0`. Then `P2[l - 1]` works for `l = 1` with no `if`, and the 1-based days of the statement match the indexes of the code. Mixing 0-based arrays with 1-based days is the most common off-by-one here.

**C++.**

```cpp
vector<long long> stock(n + 1, 0), p2(n + 1, 0);
for (int i = 1; i <= n; i++) {
    stock[i] = stock[i - 1] + c[i];
    p2[i] = p2[i - 1] + stock[i];
}
// for each question (l, r):
long long ans = p2[r] - p2[l - 1];
```

Both vectors are `long long`. `stock` alone would fit in an `int` at these limits, but `p2` would not, and mixing types invites a silent overflow in `p2[i - 1] + stock[i]`. 64 bits for both costs nothing.

**Java.**

```java
long[] stock = new long[n + 1], p2 = new long[n + 1];
for (int i = 1; i <= n; i++) {
    stock[i] = stock[i - 1] + c[i];
    p2[i] = p2[i - 1] + stock[i];
}
// for each question (l, r):
long ans = p2[r] - p2[l - 1];
```

`new long[n + 1]` starts filled with zeros, so `stock[0] = 0` and `p2[0] = 0` come for free. In Java an `int` overflow does not crash: it wraps around and quietly gives a wrong number, often a negative one. That is why the type must be right from the start.

**Why is it correct?** By definition `P2[r] = S[1] + ... + S[l - 1] + S[l] + ... + S[r]` and `P2[l - 1] = S[1] + ... + S[l - 1]`. Subtracting, the first `l - 1` terms cancel and exactly `S[l] + ... + S[r]` is left. And `S[i]` is built from day 1, so it is the true stock, carried-in bags included. This is the same telescoping as for any range sum; the only new thing is that the array we take prefix sums of, `S`, is itself a prefix sum.

**Another way to see it, with 1 prefix level and a weight.** Write the bill in terms of the changes. A change `c[i]` with `i < l` happened before the range, so it is part of every `S[d]` for `d = l..r`: it is counted `r - l + 1` times. A change `c[i]` with `l ≤ i ≤ r` is part of `S[i], S[i + 1], ..., S[r]`: it is counted `r - i + 1` times. So

```
answer(l, r) = (r - l + 1) * S[l - 1] + sum over i = l..r of c[i] * (r - i + 1)
```

The first part is exactly what the "restart at day `l`" solution forgets. The second part is a weighted range sum. It can also be done in O(1) with 2 prefix sums, one of `c[i]` and one of `i · c[i]`, because `c[i] · (r - i + 1) = (r + 1) · c[i] - i · c[i]`. That gives the same answers. We use `P2` because it says the idea in 1 line, but the weighted form is good to know: it is how you handle bills where the weight is not 1 per day.

Let's check the weighted form on Example 3, `c = 5 0 0`, question `(2, 3)`. The carried-in part is `(3 - 2 + 1) · S[1] = 2 · 5 = 10`. The inside part is `c[2] · 2 + c[3] · 1 = 0`. The total is 10, as before. The "restart" solution computes only the inside part and prints 0, so this split shows exactly what it misses.

**Complexity boxes.** The brute force is O(n · q). What could be better? Sorting has nothing to offer, because the days must stay in order. A binary search needs a monotone array, and `S` is not monotone. O(n + q) means O(n) work before the questions and O(1) per question, which is exactly what 2 prefix passes give. We cannot do better, because we must at least read all `n + 2q` numbers.

## Writing The Solution

If the 2 layers and the table are clear, the code is short. Sanity checks first:

- Are `S` and `P2` of size `n + 1`, with index 0 holding 0?
- Is `S` built from `c`, and `P2` built from `S` (not from `c` again)?
- Is the answer `P2[r] - P2[l - 1]`, with `l - 1`, not `l`?
- Are both arrays 64-bit, and so is the subtraction?
- Are the questions answered after both arrays are complete?
- Is the input read fast, and are the `q` answers collected in 1 output string?

**About the input size.** The largest tests have 2 · 10^5 days and tens of thousands of questions, close to 900 KB of input. So C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`), and both build the whole output in 1 string before printing. Printing 5 · 10^4 lines one `cout` or `System.out.println` at a time works, but it wastes time for nothing.

**Test it against the brute force.** A quick way to gain trust in any prefix formula is a stress test: a small script that makes random inputs with `n` and `q` up to 10, runs the fast solution and the brute force on each, and stops at the first difference. Small inputs make a failing case easy to read by hand. For this problem, such a loop finds the "restart at day `l`" bug within a few tries, because almost every random input has `S[l - 1] ≠ 0` for some question. It finds the `P2[l]` slip at once too. It will not find the `int` overflow, because small inputs have small totals; that needs a test with large values on purpose, which is why the hidden tests have one.

**What overflow looks like.** In the test with `+10^4` on every one of 1.2 · 10^5 days, the question `(1, n)` has the answer 72000600000000. A Java solution with `int` prints -231750144 instead: the true value minus a multiple of 2^32. Nothing crashes and nothing warns, which is why "can this pass 2^31 − 1?" belongs on the sanity checklist of every prefix sum problem.

[[code-tabs]]

The C++ and Java code match step by step: read `n`, `q` and the changes, build `stock` and `p2` in 1 loop, then answer each question with 1 subtraction. The C version keeps only the running stock in a variable, because `S[i]` is never needed again after `P2[i]` is computed, and stores just `p2`. JavaScript stores numbers as 64-bit floats, which hold every whole number up to about 9 · 10^15 exactly. Our totals stay below about 2 · 10^14 in size, so plain numbers are safe there; a third prefix level or bigger limits would need `BigInt`.

## Testing / Reflection

Let's run the code on Sample 1. We watch the stock and the running bill grow day by day, and then each question answered with 1 subtraction.

[[visual:stock-days-dry-run]]

The stock becomes 3, 2, 4, -1, 3 and `p2` becomes 3, 5, 9, 8, 11. The questions give `11 - 0 = 11`, `8 - 3 = 5` and `11 - 9 = 2`.

**Time complexity:** O(n) to build `S` and `P2`, and O(1) per question, so O(n + q) in all. For `n = 2 · 10^5` and `q = 5 · 10^4` that is about `2.5 · 10^5` simple steps, against up to `10^10` for the brute force.

**Space complexity:** O(n) for the 2 arrays. Only `P2` is needed for the questions, so `S` can be a single running variable.

Interesting observations:

- **A prefix sum can be taken of a prefix sum.** The second level answers "sum of the running totals", and it is built the same way, 1 line per level.
- **The levels mean different things.** `c` is the flow, `S` is the level, `P2` is the accumulated level. Asking which one a question is about is half the solution.
- **Everything before `l` matters.** The carried-in stock `S[l - 1]` is billed `r - l + 1` times. A solution that only looks inside the range cannot be right.
- **Each level multiplies the size.** `c` is up to 10^4, `S` up to 2 · 10^9, `P2` up to 2 · 10^14. One level more and the type must grow.
- **`P2` need not grow.** With negative stock it falls on backlog days, so never assume `P2[r] ≥ P2[l - 1]`.

How we tested it:

- The brute force, walking the days for every question, checked every small test.
- Questions starting at day 1 check `P2[0]`; questions of 1 day check `l = r`.
- Stock carried in from early deliveries, with small changes after, catches restarting the stock at day `l`.
- Every sample and most random tests catch summing the changes instead of the stock.
- Days with `+10^4` every day, and with `-10^4` every day, push the totals to about `7 · 10^13` and `-6 · 10^13`, which catches `int`.
- 2 · 10^5 days with up to 5 · 10^4 questions reaching late days catch the O(n · q) walk.

Common mistakes:

- Printing `c[l] + ... + c[r]`, the change in stock, instead of the bill.
- Starting the stock at 0 on day `l`.
- Keeping `P2` (or the sum `P2[i - 1] + S[i]`) in a 32-bit `int`.
- Using `P2[l]` instead of `P2[l - 1]`, which drops day `l` from the bill.
- 0-based arrays with 1-based days, so every answer is shifted by 1 day.

Related problems in this chapter: `rainfall-range-totals` (the basic range sum with `pre[r] - pre[l - 1]`), `over-runs-zero-based` (the same range sums with 0-based positions, where the off-by-one moves) and `peak-score-until-day` (a running value of a running total, here the maximum instead of a second sum).

Interview follow-ups:

- **What if the question is the average stock over the days?** Divide the answer by `r - l + 1`. Decide with the interviewer how to round, and keep the division for the end so the sum stays exact.
- **What if a change `c[i]` can be updated between questions?** Then prefix arrays go stale. Use the weighted form: keep 2 Fenwick trees, one of `c[i]` and one of `i · c[i]`, and each update and each question costs O(log n).
- **What if the bill uses a third level, the sum of `P2`?** Build `P3` the same way. The totals grow by another factor of about `n`, so at these limits they would pass 64 bits and need 128-bit numbers or a modulus.
- **What if the godown starts with `s0` bags?** Every `S[i]` grows by `s0`, so the answer grows by `(r - l + 1) · s0`. Add it at the end, or set `S[0] = s0` and use the weighted formula.
- **What if the days are given out of order, as (day, change) pairs?** Sort them by day first, or put each change into an array indexed by day, then build the prefix levels.

**Revision card:** `S` = prefix sum of `c`; `P2` = prefix sum of `S`; answer = `P2[r] - P2[l - 1]`; O(n + q); 64-bit for both levels; never sum `c[l..r]`, never restart the stock at day `l`.

**Before you subtract 2 prefix sums, ask which array the question adds up: when it is a running total, take the prefix sum of that running total.**
