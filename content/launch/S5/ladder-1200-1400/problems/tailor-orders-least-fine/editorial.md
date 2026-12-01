## Problem

**`n` orders are stitched one at a time on one machine, with no breaks. Order `i` takes `t[i]` hours, and its customer gets `w[i]` rupees off for every hour until it is finished. Choose the stitching order that makes the total discount `Σ w[i] × C[i]` as small as possible, where `C[i]` is the hour order `i` is finished, and print that total.**

```text
Input          Output
3              1233
1 10 100
1 100 2
```

Stitching the 10-hour order first, then the 1-hour order, then the 100-hour order finishes them at hours 10, 11 and 111. The total is `100 · 10 + 1 · 11 + 2 · 111 = 1233`, and no other order is cheaper.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a ladder problem with a hidden topic. "Choose an order for jobs on one machine" with `n` up to `100000` means we cannot try orders; we need a **rule** to sort by. The safe way to find and trust such a rule is the **exchange argument** from S5: look at two neighbours in any plan and ask when swapping them helps.

Let's break the statement into its **key parts**:

- One machine, **one order at a time**, no breaks, no stopping half way. So a plan is just a permutation of the orders.
- An order finishes at the **sum of the times** of itself and every order before it.
- The cost of order `i` is `w[i] × C[i]`: its weight times its finish hour.
- We want the smallest **total** cost.
- Up to `100000` orders, times and weights up to `1000`. The total can reach about `5 · 10^15`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long leastFine(const vector<long long>& t, const vector<long long>& w);  // smallest total discount
```

### Questions about the input

- Can all weights be equal? **Yes.** Then the problem is "sum of finish times", and the shortest orders should go first.
- Can all times be equal? **Yes.** Then the biggest weights should go first.
- Can two orders have the same `t / w`? **Yes.** We will see that their order does not matter.

### Questions about the output

- One number? **Yes**, the total.
- Does it fit in 32 bits? **No.** With `100000` orders of 1000 hours and weight 1000, the last finishes at hour `10^8` and costs `10^11` alone. The total is about `5 · 10^15`.
- Do we print the plan? **No**, only the total.

### Questions about the speed

- Can we try every order? `100000!` orders. **No.**
- Is a DP over subsets possible? Only for `n` up to about 16: `2^n` subsets.
- Can we build the plan by picking the best next order each time, scanning all waiting orders? That is `n^2 / 2 = 5 · 10^9` compares. **Too slow.**
- So we want a sort: `O(n log n)`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
t = 1 10 100, w = 1 100 2   ->  1233
```

**Why this example?** It is the second sample, and it kills the two easy rules. "Shortest first" puts the 1-hour order first and pays `1 + 1100 + 222 = 1323`. "Biggest weight first" puts the weight-100 order first, which happens to be right for it, but then puts the 100-hour order second: `1000 + 220 + 111 = 1331`. The best plan is 1233, so neither rule is the answer.

```text
t = 3 1 2 4 2, w = 1 4 2 4 1   ->  59
```

**Why this example?** It is the first sample. It has five orders, a tie (two orders with `t / w = 1`), and a clear best order. We use it for the dry run below.

```text
t = 2 4 6 8, w = 1 2 3 4   ->  every order gives 130
```

**Why this example?** Every order has `t / w = 2`. Any plan gives the same total, 130. This shows that ties do not matter, and it is a good test that a comparator with ties does not crash or loop.

### Which tool, and why

The clue is "choose the order of jobs to minimise a sum". When a plan is a permutation and the cost of a job depends only on what comes before it, the **exchange argument** is the tool: compare two plans that differ only by swapping two **neighbours**, and find the condition under which the swap helps. If that condition is a comparison between the two jobs alone, it defines a sort, and the sorted plan is optimal. This is the "greedy proved by an exchange argument" tool of S5, with the sorting tool doing the work.

### Brute force

For small `n` we do not want to trust any rule in our checker. So the brute force is a **DP over subsets**, which is exact by itself:

```text
dp[empty] = 0
for each set S of orders, smallest first:
    T = sum of t over S            (the hour when the last order of S finishes)
    dp[S] = min over i in S of dp[S without i] + w[i] * T
answer = dp[all orders]
```

The idea: whichever order is stitched **last** among the set `S` finishes exactly at hour `T`, the sum of their times, whatever the order of the others. This is `O(2^n · n)`, fine for `n ≤ 16`, and our `brute.py` uses it. For `n = 100000` it is hopeless.

The other slow idea is to pick the best next order each time by scanning all waiting orders. It gives the right answer once we know the rule, but it is `O(n^2)`: about `5 · 10^9` compares, and our C++ version needs about 25 seconds.

### Optimal

**Step 1: swap two neighbours.** Take any plan, and two orders `i` and `j` that are next to each other in it: `i` just before `j`. Let `S` be the hour when the orders before them are done. Then:

- with `i` first: `i` finishes at `S + t[i]`, `j` at `S + t[i] + t[j]`;
- with `j` first: `j` finishes at `S + t[j]`, `i` at `S + t[i] + t[j]`.

Every other order finishes at the same hour in both plans: the ones before do not see the swap, and the ones after start at `S + t[i] + t[j]` either way. So only these two costs change. Their sums are:

```text
i first:  w[i] (S + t[i]) + w[j] (S + t[i] + t[j])
j first:  w[j] (S + t[j]) + w[i] (S + t[i] + t[j])
difference (i first) - (j first) = w[j] t[i] - w[i] t[j]
```

So `i` first is at least as good exactly when `w[j] · t[i] ≤ w[i] · t[j]`, which is the same as

```text
t[i] / w[i]  ≤  t[j] / w[j]
```

In words: **the order with the smaller hours per rupee of discount goes first.** Think of `t / w` as "how long you make others wait, per rupee of your own urgency".

**Step 2: from neighbours to the whole plan.** Now take an optimal plan. If somewhere a neighbour pair is out of the sorted order (the first has a strictly bigger `t / w` than the second), swapping them makes the total strictly smaller, which is impossible for an optimal plan. So in every optimal plan, the ratios never go down from one order to the next: the plan is sorted by `t / w`. And all plans sorted by `t / w` have the same total, because they differ only in how they order **ties**, and swapping two tied neighbours changes the total by `w[j] t[i] - w[i] t[j] = 0`. Therefore **any** plan sorted by `t / w` is optimal.

**Step 3: compare without dividing.** We never compute `t / w` as a number. To decide if `i` goes before `j`, compare `t[i] · w[j]` with `t[j] · w[i]`. These are integers up to `10^6`, exact in any language. Doubles would also work for values up to 1000, but cross products are the habit to keep: with values up to `10^9` two different ratios can round to the same double.

**Step 4: add up.** Walk the sorted orders with a clock: add `t[i]` to the clock, then add `w[i] · clock` to the total. The clock reaches `10^8` and each product `10^11`, so both need 64 bits, and so does the total.

```text
sort orders by t / w, comparing t[i] * w[j] < t[j] * w[i]
clock = 0; total = 0
for i in sorted order:
    clock += t[i]
    total += w[i] * clock
```

### Hand run of the first sample

`t = 3 1 2 4 2`, `w = 1 4 2 4 1`. The ratios `t / w` are `3, 0.25, 1, 1, 2`.

```text
sorted: order 1 (0.25), order 2 (1), order 3 (1), order 4 (2), order 0 (3)
order 1: clock = 1   total = 0 + 4 * 1 = 4
order 2: clock = 3   total = 4 + 2 * 3 = 10
order 3: clock = 7   total = 10 + 4 * 7 = 38
order 4: clock = 9   total = 38 + 1 * 9 = 47
order 0: clock = 12  total = 47 + 1 * 12 = 59
```

If orders 2 and 3 were swapped (their ratio is the same), the clock would go `1, 5, 7, 9, 12` and the total `4 + 20 + 14 + 9 + 12 = 59`: the same, as Step 2 promised.

### All six plans of the second sample

With only three orders we can simply list every plan. Orders are numbered 0, 1, 2 with `t = 1 10 100` and `w = 1 100 2`:

```text
plan      finish hours     total
0 1 2     1, 11, 111       1 + 1100 + 222 = 1323
0 2 1     1, 101, 111      1 + 202 + 11100 = 11303
1 0 2     10, 11, 111      1000 + 11 + 222 = 1233   <- best
1 2 0     10, 110, 111     1000 + 220 + 111 = 1331
2 0 1     100, 101, 111    200 + 101 + 11100 = 11401
2 1 0     100, 110, 111    200 + 11000 + 111 = 11311
```

The ratios are `t / w = 1, 0.1, 50`, so the sorted plan is `1 0 2`, the best one. The table also shows how big the gap between good and bad plans can be: the worst plan costs almost ten times more. Putting the weight-100 order behind the 100-hour order is a disaster.

### Wrong turns

**Wrong turn 1: shortest first.** It is the right rule when every weight is the same, and it is a famous rule, so it is tempting. With different weights it fails: in the second sample it pays 1323 instead of 1233. The lesson is the one from worked example 1 of the ladder lesson: test a greedy rule against a brute force on small cases before trusting it.

**Wrong turn 2: biggest weight first.** It is the right rule when every time is the same. With different times, a very long order with a slightly bigger weight goes first and makes everybody wait: 1331 in the second sample.

**Wrong turn 3: "a mix of both" by feel.** Some learners try "sort by `t - w`" or "by `t` and break ties by `w`". The exchange argument tells us exactly what the right mix is: the ratio. A rule invented by feel usually agrees with the ratio on easy cases and fails on some. The subset DP catches these quickly.

For example, "sort by `t - w`" fails on two orders with `t = 1 4` and `w = 3 9`. The differences are `-2` and `-5`, so it puts the second order first and pays `9 · 4 + 3 · 5 = 51`. The ratios are `1/3` and `4/9`, so the first order should go first: `3 · 1 + 9 · 5 = 48`.

**Wrong turn 4: an `int` total.** The total reaches `5 · 10^15`. In Java an `int` total wraps round silently. The product `w[i] · clock` also needs 64 bits, because the clock alone reaches `10^8`.

**Wrong turn 5: a selection loop.** Once you know the rule, "pick the smallest ratio among the waiting orders, again and again" is correct but `O(n^2)`. A sort does the same in `O(n log n)`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the comparator `t[i] * w[j] < t[j] * w[i]`, with `i` first when it is smaller? Yes.
- Is the comparator a strict "less than", so equal ratios compare as equal? Yes. A comparator that returns true for equal items breaks `std::sort`.
- Is the clock increased **before** the cost is added? Yes: an order pays for its own stitching hours too.
- Are the clock, the product and the total 64-bit? Yes.

A few notes on the languages:

- **C++**: sort an index array with a lambda. The products are at most `10^6`, but the operands are `long long` anyway.
- **Java**: an `Integer[]` of indexes with `Arrays.sort` and `Long.compare` on the cross products.
- **Python**: `functools.cmp_to_key` turns the cross-product comparison into a sort key. Sorting `100000` items this way takes well under a second.
- **C**: `qsort` with a comparator that reads the arrays through global pointers.
- **JavaScript**: the comparator returns `t[i] * w[j] - t[j] * w[i]`, an exact small number. The total passes `2^53` only in theory near the limits (it stays below about `5 · 10^15`), but the reference keeps it in a `BigInt` to be safe.

[[code-tabs]]

The code is one sort and one loop. All the thinking is in the comparator, and the comparator comes straight from the two-line exchange argument.

## Testing / Reflection

Let's watch the code on the first sample: the orders in sorted order, the clock moving, and each customer's discount being added.

[[visual:tailor-orders-dry-run]]

### What is the time complexity?

The sort is `O(n log n)` comparisons, each `O(1)`. The loop is `O(n)`. The **time complexity** is `O(n log n)`: for `n = 100000` about `1.7 · 10^6` comparisons, against `5 · 10^9` for the selection loop and `100000!` for trying all orders.

### What is the space complexity?

`O(n)` for the index array.

### Why the exchange argument is enough

A worry: we only looked at **neighbour** swaps. Could a plan be beaten only by a big rearrangement, never by one swap? No. Step 2 shows that any plan that is not sorted has an out-of-order neighbour pair, and swapping it strictly helps. Repeating that is exactly bubble sort: every swap lowers the total, and it ends at a sorted plan. So the sorted total is at most the total of **any** plan. That is the general shape of exchange proofs, and it is worth remembering: "local swaps lead to the sorted plan, and every swap helps or keeps the cost".

### Reading the code once more

Look at the comparator's direction. `i` should come first when `t[i] · w[j] < t[j] · w[i]`. It is easy to write it the other way round, and then the plan is sorted from the biggest ratio to the smallest: the **worst** order. The first sample catches that at once: it would print a much bigger number than 59.

The clock line comes before the cost line. If you add the cost first and the time after, every order pays only for the orders before it, not for its own stitching, and the total is too small by exactly `Σ w[i] · t[i]`.

### The subset DP, by hand on two orders

The brute force deserves one small hand run, because a checker you do not understand is not a checker. Take `t = 100 1` and `w = 2 1`.

```text
dp[{}]      = 0
dp[{0}]     = dp[{}] + w[0] * 100 = 200          (order 0 alone ends at hour 100)
dp[{1}]     = dp[{}] + w[1] * 1   = 1
dp[{0, 1}]  = min( dp[{1}] + w[0] * 101,          (order 0 last, ends at 101)
                   dp[{0}] + w[1] * 101 )         (order 1 last, ends at 101)
            = min(1 + 202, 200 + 101) = 203
```

The set `{0, 1}` always ends at hour 101, whichever order is last. The DP only asks "who is last?", and the rest of the set is solved before. The answer 203 matches the ratio rule: `100 / 2 = 50` against `1 / 1 = 1`, so order 1 goes first.

### Why the slow idea is really slow

The selection loop does `n` rounds, and round `k` scans `n - k` waiting orders with a multiplication each: `n^2 / 2 = 5 · 10^9` multiplications and compares for `n = 100000`. Our C++ version needs about 25 seconds. A sort needs `n log2 n`, about `1.7 · 10^6`, comparisons: thousands of times fewer.

### A picture of the cost

There is a nice way to see the total. Draw time on the x-axis, from 0 to the last finish hour. Above each moment, stack the weights of all orders that are **not finished yet**. At hour 0 the height is `Σ w`, and every time an order finishes, the height drops by its weight. The area under this staircase is exactly the total discount, because each order adds a strip of height `w[i]` and length `C[i]`.

Now each order is a block of width `t[i]` (its stitching time) during which the height stays the same, and at its end the height drops by `w[i]`. To make the area small, we want the height to drop as fast as possible early on. An order "buys" a drop of `w[i]` at a price of `t[i]` hours, so the best deal is the biggest drop per hour, `w / t`, which is the same as the smallest `t / w`. The exchange argument proves this picture exactly.

### Interesting observations

- With all weights equal, the rule becomes "shortest first", and with all times equal, "biggest weight first". The ratio rule contains both famous rules as special cases.
- The rule does not depend on the start hour `S`: the difference `w[j] t[i] - w[i] t[j]` has no `S` in it. That is why a single sort works. If the cost depended on `S` (for example, deadlines), the order of two jobs could depend on when they start, and a plain sort would not be enough.
- The answer can be written without a loop: `Σ over pairs (i before j) of w[j] · t[i] + Σ w[i] · t[i]`. Each order pays for its own time and for the times of all orders before it.
- Doubling all weights doubles the answer and does not change the best plan. The plan depends only on the ratios.
- Adding a new order never makes the total smaller, and the new order's best place is simply where its ratio fits in the sorted list. So if orders keep arriving before work starts, Master ji can insert each one into a sorted list instead of sorting again.

### Comparators and ties in each language

The rule has many ties, so the comparator must treat ties properly.

- **C++** `std::sort` needs a **strict weak order**: `comp(a, a)` must be false, and if neither `comp(a, b)` nor `comp(b, a)` holds, the two are "equal". Our lambda uses `<`, so tied ratios are equal, and that is correct. Writing `<=` breaks this rule, and `std::sort` may then read outside the array or loop for a long time.
- **Java** `Arrays.sort` on objects is a stable merge sort. `Long.compare` returns 0 for ties, which is fine.
- **Python** `sorted` is stable; `cmp_to_key` with a function returning -1, 0 or 1 is fine.
- **JavaScript** `sort` with a numeric comparator is stable in modern engines, and returning 0 for ties is fine.

Because every tie gives the same total, stability does not change the answer here; it only changes which of several optimal plans is chosen.

### Quick checks on any answer

- The answer is at least `Σ w[i] · t[i]`, because every order pays at least for its own stitching.
- The answer is at most the total of any particular plan, for example the input order.
- If all ratios are equal, every plan gives the same total; compute it for the input order and compare.
- For `n ≤ 16`, compare with the subset DP. It does not use the rule, so it really tests it.

### How our anti tests are built

- **Random values, `n = 100000`**: against the selection loop, which needs `5 · 10^9` compares.
- **A trap mix**: half the orders are long with big weights, half short with tiny weights. Shortest-first and biggest-weight-first both pick wrong over and over.
- **Values near 1000**: the largest totals, about `5 · 10^15`, against `int` totals.
- **Many ties** of the same ratio: against comparators that misbehave on equal items.

### How to test your own code

Write the subset DP (it is short) and compare on thousands of random tests with `n` from 1 to 12 and values from 1 to 9. Small values make ties common and also make the wrong rules fail often. Then run one big test for speed and one with all values 1000 for overflow.

### Common mistakes

Most of these come from choosing the rule by feel.

- Shortest first, or biggest weight first.
- A rule like `t - w` that has no proof.
- Sorting in the wrong direction.
- Adding the cost before the clock moves.
- `int` for the clock, the product or the total.
- A comparator that says "true" for equal ratios in C++.
- A selection loop: right, but `O(n^2)`.
- Comparing `t[i] / w[i]` with integer division, which turns `1 / 3` and `2 / 5` into the same 0.

### Edge cases our tests check

One order, two orders where the short one wins, two equal orders, the largest and smallest values, all ratios equal, equal weights (shortest first is right), equal times (biggest weight first is right), a long order with a huge weight that must go first, ratios very close to 1, two kinds of ties, many ties at random, trap mixes, and totals near `5 · 10^15`.

### Where this shows up for real

Every queue where waiting has a price works like this: a hospital that treats patients with different urgency and different treatment times, a CPU that runs jobs with different priorities, a printer shop where some customers pay for speed. The ratio rule (in scheduling books it is called the weighted shortest processing time rule) is the best order whenever jobs run one at a time, cannot be paused, and all are ready at the start.

Closer to Master ji's shop, think of the dhobi before a wedding season, a bakery with cake orders before Diwali, or a mobile repair shop with phones of different value to their owners. Each of them works one job at a time, and each customer's patience has a different price. Sorting by "hours of work per rupee of urgency" is the plan that keeps the total complaint, measured in rupees, as low as possible.

### Interview follow-ups

- "Orders arrive at different hours." Now the order of two jobs depends on when they are available, and the problem becomes much harder (NP-hard in general). Heuristics like "best ratio among the orders that have arrived" are common, but not always optimal.
- "Master ji may pause an order and come back to it." With all orders ready at hour 0, pausing never helps here: the exchange argument still gives the same plan.
- "Two machines." Also much harder in general; the ratio order is a good heuristic for which order to give to the machine that frees first.
- "Print the plan." Print the sorted indexes. With ties, any order among them is fine.
- "Minimise the largest discount instead of the sum." A different problem: binary search on the answer, or a different exchange rule.

**Reflection: to find a sorting rule, swap two neighbours in any plan and write down how the cost changes. Here the change is `w[j] · t[i] - w[i] · t[j]`, so sorting by `t / w` (compared with cross products) is optimal, and both famous simple rules are special cases of it.**
