## Problem

**Each booking uses the net during `[l, r)`. Two bookings clash when they share a minute; touching is fine. Cancel the fewest bookings so that no two kept bookings clash, and print that number.**

```text
Input        Output
2            3
6            1
0 30
20 50
30 60
10 20
50 90
60 70
3
0 10
10 20
5 15
```

On the first day the net can hold at most 3 of the 6 bookings, for example `10 20`, `20 50` and `60 70` (the first two touch at minute 20, which is allowed). So 3 bookings must go. On the second day `0 10` and `10 20` fit together, and only `5 15` clashes: 1 cancellation.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here two questions shape everything: "do touching bookings clash?" (no, a batch can start when the other leaves) and "do I need to say which bookings to cancel, or only how many?" (only how many). The second answer frees us from choosing a particular set; any best set gives the same count.

Let's break the statement into its **key parts**:

- A booking is **`[l, r)`**: minute `l` is in, minute `r` is out.
- Two bookings **clash** when they share at least one minute: `max(l1, l2) < min(r1, r2)`.
- Touching bookings, like `10 20` and `20 50`, do **not** clash.
- We **cancel** some bookings; the rest must be pairwise clash-free.
- We want the **fewest cancellations**, which is the same as **keeping the most** bookings.
- We print one number per day; `0` if nothing clashes.

The last point is worth writing as an equation, because it changes how we think:

```text
fewest cancelled = n - (most bookings we can keep without a clash)
```

Before any logic, let's write the shape of the function we will fill in:

```python
def fewest_cancels(bookings):
    # bookings: a list of (l, r), in any order, maybe with repeats
    # return: the fewest bookings to cancel so that no two kept ones share a minute
    ...
```

We don't know the inside yet. But we know it takes one day of bookings and returns one count.

### Questions about the input

- Can a day have no bookings? **No**, `n ≥ 1`.
- Is `l < r` always? **Yes**, every session is at least 1 minute.
- Are the bookings sorted? **No.**
- Can the same booking appear twice? **Yes**, and the two copies clash with each other.
- How big are the minutes? **From 0 up to `10^6`.**
- How many bookings? **Up to `5 · 10^4` in one day, and in all days together.**

### Questions about clashes

- Do two copies of the same booking clash? **Yes**: both batches would be in the net at minute `l`.
- If `a` clashes with `b` and `b` clashes with `c`, does `a` clash with `c`? **Not always.** `0 5` clashes with `4 7`, and `4 7` clashes with `6 11`, but `0 5` and `6 11` fit together. So "clash" does not split the bookings into neat groups.
- If two bookings clash, must one of them be cancelled? **Yes**, and that is the only rule. There is no limit on how many bookings a day may keep.
- Does it matter which of two clashing bookings we cancel? **Very much**, as the examples below show. That choice is the whole problem.

> **Note:** The second answer is the reason simple ideas fail. If clashes formed groups (like friends of friends), we could solve each group alone. They don't, so we need a rule that looks at the order in time.

### Questions about the output

- Can the answer be 0? **Yes**, when no two bookings clash.
- Can the answer be `n - 1`? **Yes**, when every pair clashes, like many copies of one booking.
- Can it be `n`? **No**: one booking alone never clashes, so we can always keep at least one.
- Is the set of cancelled bookings unique? **No**, but the count is, and that is all we print.

> **Note:** `5 · 10^4` bookings is a strong hint about the speed we need. `n^2 / 2` is about `1.25 · 10^9`: too slow in any language within the time limit. So the target is `O(n log n)`: a sort, then something close to one pass.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1 booking:   0 10                 ->  0
```

**Why this example?** The smallest case. One booking cannot clash with anything, so nothing is cancelled.

```text
4 bookings:  0 100 | 10 20 | 20 30 | 30 40    ->  1
```

**Why this example?** One long booking clashes with three short ones, and the short ones only touch each other. Cancelling the long one keeps 3; keeping the long one keeps only 1. It shows that **starting early** is not a reason to keep a booking.

```text
3 bookings:  0 5 | 4 7 | 6 11     ->  1
```

**Why this example?** The middle booking is the **shortest**, and it clashes with both others, while `0 5` and `6 11` fit together. Keeping the shortest booking first would keep only 1 and cancel 2. It shows that **being short** is not a reason to keep a booking either.

We will use the first sample for the hand run. It has a long booking that starts early (`0 30`), bookings that touch (`10 20` and `20 50`), and a long one at the end (`50 90`), so every tempting wrong rule gets tested.

Some observations:

- Only the **kept** set matters, and inside it the bookings are in a clear order: each one ends no later than the next one starts.
- So a kept set is a **chain**: `r` of one booking `≤` `l` of the next.
- The question becomes: what is the **longest chain** we can build from the bookings?

### Brute force

Let's start from index 0 and think the slowest way: try every subset of bookings, check that no two clash, and keep the biggest.

For the second sample, `0 10 | 10 20 | 5 15`:

```text
keep {0 10, 10 20, 5 15}:  0 10 and 5 15 clash         -> no
keep {0 10, 10 20}:        max(0, 10) = 10, min(10, 20) = 10, 10 < 10? no clash -> ok, size 2
keep {0 10, 5 15}:         max = 5, min = 10, 5 < 10, clash -> no
keep {10 20, 5 15}:        max = 10, min = 15, clash -> no
best size 2, so cancel 3 - 2 = 1
```

```python
best = 0
for every subset S of the bookings:
    if no two bookings in S clash:
        best = max(best, len(S))
answer = n - best
```

It is correct, and we use it as a checker on tiny tests. But there are `2^n` subsets. With `n = 30` that is already `10^9` subsets, and we have `n` up to `5 · 10^4`. Hopeless.

### Better: a table over the sorted bookings

The chain observation suggests something smarter. Sort the bookings by `r`. Let `keep[i]` be the size of the longest chain that **ends with booking `i`**. Booking `i` can follow any booking `j` that ends by the time `i` starts (`r[j] <= l[i]`). So:

```text
keep[i] = 1 + max(keep[j] for j before i with r[j] <= l[i]),   or 1 if there is no such j
answer  = n - max(keep)
```

For the first sample, sorted by `r`: `10 20 | 0 30 | 20 50 | 30 60 | 60 70 | 50 90`.

```text
i  booking  earlier j with r[j] <= l[i]      keep[i]
0  10 20    none                              1
1  0 30     none                              1
2  20 50    10 20 (keep 1)                    2
3  30 60    10 20 (1), 0 30 (1)               2
4  60 70    10 20, 0 30, 20 50 (2), 30 60 (2) 3
5  50 90    10 20, 0 30, 20 50 (2)            3
```

The best chain has size 3, so the answer is `6 - 3 = 3`. Correct.

This is a real improvement: from `2^n` to `O(n^2)`. But for `5 · 10^4` bookings the inner loop runs about `1.25 · 10^9` times. In Python that is many minutes; even in C++ it is far past one second. Our tests include days with `5 · 10^4` bookings exactly to stop this table.

> **Note:** The table is still worth writing once. It is the honest "try every possible previous booking" solution, and the fast greedy below is what you get when you notice that you never need more than one candidate for "previous".

What are the faster boxes we could aim for?

- `O(n log n)`: **sort**, then one pass or a binary search per booking.
- `O(n)` after the sort: **one pass** with a greedy choice.

The table looks at every earlier booking. Can we decide each booking by looking at **one** number?

### Optimal

Let's ask the question in the warden's way: among all bookings, which one should be **first** in the kept chain?

How would you think of this if nobody told you? Try the three natural candidates for "first" on the examples we already have. The booking that **starts** earliest fails on `0 100 | 10 20 | 20 30 | 30 40`. The **shortest** booking fails on `0 5 | 4 7 | 6 11`. The booking that **ends** earliest survives both. When you are hunting for a greedy rule, this is the method: list the obvious orders (by start, by end, by length, by number of clashes), and throw small counterexamples at each one. Usually only one rule survives, and then you look for its proof.

Take the booking that **ends earliest**; call it `e`. Claim: some best chain starts with `e`.

Why? Take any best chain, and look at its first booking `f`. Since `e` ends earliest of all, `r[e] ≤ r[f]`. Now swap `f` out and put `e` in. The second booking of the chain starts at or after `r[f]`, which is at or after `r[e]`, so it does not clash with `e`. And `e` cannot clash with anything else in the chain, since everything else starts after `r[f] ≥ r[e]`. So the new chain is still clash-free and has the same size: it is also a best chain, and it starts with `e`. This is the **exchange argument**.

After keeping `e`, every booking that starts before `r[e]` clashes with `e` and must go. The rest is the same problem on the bookings that start at or after `r[e]`, and the same rule applies again: keep the one among them that ends earliest.

In code, after sorting by `r`, this is one pass:

1. Keep `free_at`: the minute the net becomes free after the last kept booking (0 at the start).
2. For each booking in order of `r`: if `l >= free_at`, keep it and set `free_at = r`. Otherwise cancel it.

Why is comparing with `free_at` alone enough? The bookings come in order of `r`. If `l >= free_at`, the booking starts after the last kept one has left, and all earlier kept ones left even earlier. If `l < free_at`, the booking starts while the last kept one is still in the net, and it also ends no earlier than `free_at` (we go in order of `r`), so it really shares a minute with it: it clashes.

Let's run it by hand from index 0 on the first day. Sorted by `r`: `10 20 | 0 30 | 20 50 | 30 60 | 60 70 | 50 90`.

```text
booking  test (l >= free_at?)   action    free_at  cancelled
10 20    10 >= 0   yes          keep      20       0
0 30     0 >= 20   no           cancel    20       1
20 50    20 >= 20  yes          keep      50       1
30 60    30 >= 50  no           cancel    50       2
60 70    60 >= 50  yes          keep      70       2
50 90    50 >= 70  no           cancel    70       3
```

Three cancelled, three kept: `10 20`, `20 50`, `60 70`. Look at the third row: `20 >= 20` is an equality, and it keeps the booking. That is the "touching is fine" rule in one sign.

And the second day, sorted by `r`: `0 10 | 5 15 | 10 20`.

```text
booking  test (l >= free_at?)   action    free_at  cancelled
0 10     0 >= 0    yes          keep      10       0
5 15     5 >= 10   no           cancel    10       1
10 20    10 >= 10  yes          keep      20       1
```

One cancelled.

```python
def fewest_cancels(bookings):
    bookings.sort(key=lambda b: b[1])
    free_at = 0
    cancelled = 0
    for l, r in bookings:
        if l >= free_at:
            free_at = r
        else:
            cancelled += 1
    return cancelled
```

There is a second way to see why the greedy is best, and it is useful for many greedy problems: the greedy **stays ahead**. Let the greedy keep `g1, g2, g3, ...` (in the order it keeps them), and let any other clash-free plan keep `o1, o2, o3, ...` in time order. Claim: after `k` kept bookings, the greedy's net is free **no later** than the other plan's, `r[gk] ≤ r[ok]`.

- For `k = 1` it is true, because `g1` is the booking that ends earliest of all.
- Suppose it is true for `k`. The booking `o(k+1)` starts at or after `r[ok]`, which is at or after `r[gk]`. So when the greedy reaches `o(k+1)` in its sorted pass (or earlier), the net is free for it. The greedy keeps the first booking in order of `r` that starts at or after `r[gk]`, so its `(k+1)`-th booking ends no later than `o(k+1)`: `r[g(k+1)] ≤ r[o(k+1)]`.

So the greedy can never run out of bookings before the other plan does. It keeps at least as many, and that means it keeps the most possible.

Two proofs of the same fact may feel like too much. But each one teaches a habit. The exchange argument says "the first choice is safe". The stays-ahead argument says "after every step we are at least as well placed as anyone". Most greedy proofs you will ever write are one of these two shapes.

Let's check the two "Why this example?" cases too. For `0 100 | 10 20 | 20 30 | 30 40`, sorted by `r` the long booking comes last; the three short ones are kept and the long one fails `0 >= 40`. Answer 1. For `0 5 | 4 7 | 6 11`, sorted by `r` it is `0 5 | 4 7 | 6 11`; `0 5` is kept, `4 7` fails `4 >= 5`, `6 11` passes `6 >= 5`. Answer 1. Both right.

What about **ties** in `r`, when two bookings end at the same minute? Say `5 10` and `8 10`. Whichever comes first in the sort is checked first. If it is kept, `free_at` becomes 10, and the other one fails `l >= 10` because its `l` is less than 10. Either way exactly one of them is kept, and the net is free from minute 10 on. The choice between them never changes what comes later, because what comes later only looks at `free_at`. So we do not need a tie rule. This also covers **duplicates**: the second copy of a booking always fails against the first.

Now let's look at some wrong turns, because each one is a mistake learners really make.

**Wrong turn 1: sort by `l` and keep whatever fits.** This is the merging habit again. On `0 100 | 10 20 | 20 30 | 30 40` it keeps `0 100` first, and then every short booking fails. It cancels 3 instead of 1. **Lesson: the booking that starts first is not the one that leaves the most room; the one that ends first is.**

**Wrong turn 2: keep the shortest bookings first.** It sounds wise: "short bookings get in the way less". On `0 5 | 4 7 | 6 11` it keeps `4 7` (length 3), and then both others clash with it. It cancels 2 instead of 1. **Lesson: a short booking in the wrong place can block two good ones. Length is not what matters; the end is.**

**Wrong turn 3: cancel the booking with the most clashes, again and again.** It is a natural "fix the worst problem first" idea, and it even works on our small examples. But it is slow (it must recount clashes after every cancellation, so `O(n^2)` or worse), and it comes with no argument for why the booking with most clashes is always a safe one to drop. **Lesson: a greedy needs an exchange argument; "it feels right" is not one.**

**Wrong turn 4: treat touching as a clash.** Writing `l > free_at` instead of `l >= free_at` cancels `20 50` on the first day and gives 4. **Lesson: half-open bookings that touch are compatible; the test is `>=`.**

**Wrong turn 5: start `free_at` at `-1` or at the first booking's `r` without keeping it.** Starting at `-1` with `>=` is harmless here, but starting at some booking's end without counting that booking as kept loses one booking. Starting at 0 works because every `l ≥ 0`.

A warning about samples. Run Wrong turn 1, "sort by `l`", on the first sample: sorted by start it is `0 30 | 10 20 | 20 50 | 30 60 | 50 90 | 60 70`. It keeps `0 30`, cancels `10 20` and `20 50`, keeps `30 60`, cancels `50 90`, keeps `60 70`. That is 3 cancelled, the right answer by luck. On the second day it also gets 1. So this wrong solution passes both visible samples and fails only on hidden tests with a long early booking. **Passing the samples proves very little; test the cases your idea is most likely to get wrong.**

There is also a fast version of the table, worth knowing because it survives when the greedy does not (for example when bookings have values). Keep the bookings sorted by `r`, and keep `bestUpTo[i]` = the longest chain using only the first `i + 1` bookings. For booking `i`, find with **binary search** the last booking `j` with `r[j] <= l[i]`; then `bestUpTo[i] = max(bestUpTo[i - 1], 1 + bestUpTo[j])`. Each step is `O(log n)`, so the whole table is `O(n log n)`. For our problem it gives the same answer as the greedy, with more code. For the weighted version in the follow-ups, it is the only one of the two that is still right.

Let's recap what we found:

1. Fewest cancelled `= n -` most kept, and a kept set is a chain ordered by time.
2. The booking that ends earliest can always start a best chain (exchange argument).
3. Sort by `r`; keep a booking if `l >= free_at`, then `free_at = r`; otherwise cancel. `O(n log n)`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we sort by the **end** `r`? **Yes.**
- Is the keep test `l >= free_at`, so touching bookings both stay? **Yes.**
- Does `free_at` start at 0, at or below every `l`? **Yes.**
- Do we count the **cancelled** ones, not the kept ones (or print `n - kept`)? **Yes.**
- Do duplicates work? Two copies of `1 2`: the first is kept, `free_at = 2`, the second fails `1 >= 2` and is cancelled. **Yes.**
- Is `int` enough? **Yes**, minutes are at most `10^6` and counts at most `5 · 10^4`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample. Each frame is one booking in order of its end: it is kept when it starts at or after `free_at`, and cancelled otherwise.

[[visual:nets-dry-run]]

### What is the time complexity?

The sort is `O(n log n)` and the pass is `O(n)`. So the time complexity is `O(n log n)` per day, and `O(N log N)` over the input, `N ≤ 5 · 10^4`. Compare that with about `1.25 · 10^9` steps for the table and `2^n` for the brute force.

### What is the space complexity?

Two counters besides the list: `O(1)` extra space (the sort may use more inside). The table needed `O(n)` for `keep`.

### Interesting observations

- This is the warden's greedy from `warden-fewest-rounds` in another coat. There, the students that started a round were pairwise disjoint and their number was the answer. Here, the kept bookings are exactly such a pairwise disjoint set. The two problems have the same number: the most pairwise disjoint intervals equals the fewest points that hit them all.
- The table (`keep[i]`) is a longest-path computation on a chain order. The greedy works because for this order "end earliest" is always a safe first choice. Most longest-path problems have no such shortcut; this one does.
- Sorting by end is the decision. After that, the whole state is one number, `free_at`.
- If each booking had a **value** (paying batches), the greedy would break: keeping the earliest-ending booking could lose a valuable one. Then the table, sped up with binary search, is the right tool.
- The greedy never looks back. Once a booking is cancelled it stays cancelled, and once one is kept it stays kept. That is what makes it one pass; the table, by contrast, keeps every option open until the end and pays for it with time.

### Common mistakes

- Sorting by start, or by length.
- `l > free_at`: touching bookings wrongly clash.
- Counting kept bookings and printing that instead of `n - kept`.
- Thinking duplicates can share the net: two copies of a booking clash.
- Writing the `O(n^2)` table and expecting it to pass `5 · 10^4` bookings.
- Forgetting that the bookings can come in any order: a pass over the input order without sorting gives a random answer.

### Edge cases our tests check

One booking; bookings that only touch (answer 0); many copies of the same booking; one long booking over many short touching ones (sorting by start fails); short middle bookings that clash with two compatible neighbours (shortest-first fails); bookings at the very edges, minute 0 and minute `10^6`; and days with `5 · 10^4` bookings that the `O(n^2)` table cannot finish.

> **Note:** When a greedy and a slower exact method both exist, write both for small inputs and compare them on many random tests before you trust the greedy. That is how our brute force and table were used while making these tests.

How do our tests stop the table? The anti tests have one day with `5 · 10^4` bookings. The table's inner loop then runs `n(n - 1) / 2 ≈ 1.25 · 10^9` times. Our wrong solution `wrong-dp-quadratic.py` is exactly that table, and it runs out of time; the greedy finishes the same input in a few milliseconds. When you see a limit like `5 · 10^4` in a problem with a natural `O(n^2)` idea, read it as the problem telling you that the `O(n^2)` idea is the brute force, not the answer.

### Interview follow-ups

- "Print which bookings to keep." Store each kept booking in a list during the pass.
- "Each booking pays `p` rupees; maximise the money of the kept ones." Weighted version: sort by `r`, `best[i] = max(best[i-1], p[i] + best[last booking ending at or before l[i]])`, with binary search for that last booking. `O(n log n)`.
- "There are two nets." Now a booking can go to either net. Keep a sorted set of the nets' free times; for each booking in order of `r`, give it the net that became free latest but still at or before `l`. That is a known greedy and needs a proof of its own.
- "Bookings arrive one by one and you must answer after each." Then you need an ordered map of kept bookings and a way to swap; much harder.
- Related problems in this chapter: `warden-fewest-rounds` (the same sort by end, counting points), `mithai-oven-turned-away` (several ovens, bookings in arrival order) and `tv-room-k-viewers-minutes` (how many intervals are active at once).

**Reflection links a new idea to an old one: "keep the one that ends first" is the same safe choice as "sign the student who leaves first"; both are proved by swapping the first choice of any best answer.**
