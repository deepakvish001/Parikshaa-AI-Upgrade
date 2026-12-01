## Problem

**There are `n` halwais. Halwai `i` arrives on day `a[i]` and charges `c[i]`. Hire exactly `k` of them. A team costs `R · (its latest arrival day) + (the sum of its fees)`. Print the smallest cost.**

```text
Input      Output
1          100
5 2 10
4 20
6 40
2 50
3 40
9 70
```

Hire the halwais who arrive on days 3 and 4. The cooking starts on day 4, so the tent costs `10 · 4 = 40`, and the fees are `40 + 20 = 60`. The total is 100. The two cheapest fees, 20 and the 40 of day 6, would cost `10 · 6 + 60 = 120`.

## Understand The Problem

Let's not jump to code. This problem has two numbers per halwai and a cost that mixes them in a strange way: one of them is **summed**, the other is only seen through its **largest** value. Such mixed costs are where quick sorting rules go wrong. If we understand the problem with a system first, we make fewer mistakes later.

> **Note:** In an interview, ask: "is each part of the cost paid per item or once for the group?" Here the fees are paid per halwai, but the rent is paid **once**, for the latest arrival. That difference decides the whole method.

Let's break the statement into its **key parts**:

- We hire **exactly `k`** halwais, not fewer, not more.
- The **rent** is `R` per day until the **latest** hired halwai arrives: `R · max(a)` over the team. It is paid **once**.
- The **fees** are paid for **every** hired halwai: `sum(c)` over the team.
- The cost is **`R · max(a) + sum(c)`**, and we want it as small as possible.
- Halwais are a **set**: the input order means nothing.
- `t` weddings, each on its own.

Before any logic, let's write the shape of the function we will fill in:

```python
def least_cost(arrive, fee, k, rent):
    # arrive[i]: the day halwai i arrives
    # fee[i]:    his fee
    # k:         how many halwais to hire
    # rent:      the tent rent per day
    # return:    the smallest R * (latest arrival) + (sum of fees) over teams of exactly k
    ...
```

We don't know the body yet. But we know it gets one wedding and returns one number.

### Questions about the input

- How many halwais? **1 to `10^5`**, and `10^5` over the whole file.
- How many to hire? **1 to `n`**. `k = 1` and `k = n` are both possible.
- Can two halwais arrive on the same day? **Yes.** Have the same fee? **Yes.**
- Can a fee be 0? **Yes.** Can a day be 0? **No**, at least 1.
- How big are the numbers? Days and fees up to **`10^9`**, the rent up to **`10^6`**.

### Questions about a team

- If we know who arrives last in the team, is the rent fixed? **Yes**: `R` times that day.
- Then who else should be in the team? **The cheapest of those who arrive no later.** Nobody who arrives later may join, or he would be the last.
- Does it matter in which order the halwais arrive inside the team? **No**, only the latest day.

### Questions about the method

- May we try every team? **Correct, but `C(n, k)` teams**, which is astronomically many for `n = 10^5`.
- May we sort? **Yes.** The halwais are a set, and sorting by day lets us treat "everyone who arrives by day `D`" as a prefix of the sorted list.
- Is one sort enough? **No.** Sorting by day orders the rent, but inside a prefix we still need the cheapest fees, which change as the prefix grows. That is the job of a heap.
- Can the best team skip an early cheap halwai? **Never usefully.** An early cheap halwai adds no rent and a small fee; if he is left out, swapping him in for the dearest member is never worse.

### Questions about the output

- Is there always a team? **Yes**, because `k ≤ n`.
- How big is the cost? `R · a` alone can be `10^6 · 10^9 = 10^15`, plus up to `10^5 · 10^9 = 10^14` in fees: about `1.1 · 10^15`. **Use 64 bits**, and do the multiplication itself in 64 bits.
- Several teams can tie; we print only the cost.

> **Note:** Questions are short but important; if one answer changes, the solution changes. The answer "if we know who arrives last, the rest is easy" is the seed of the whole solution.

Now we understand the input and the output. Let's move towards a solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
k = 1, R = 5:   (7, 3)                    ->  38
```

**Why this example?** The simplest wedding: one halwai, who must be hired. `5 · 7 + 3 = 38`. Our code must work when `n = k = 1`.

```text
k = 3, R = 2:   (5, 1) (1, 1) (2, 1)      ->  13
```

**Why this example?** `k = n`: there is no choice at all. Everyone comes, the last on day 5, so `2 · 5 + 3 = 13`. Our code must not need a "spare" halwai.

```text
k = 2, R = 100: (1, 50) (2, 50) (100, 0)  ->  300
```

**Why this example?** The free halwai is a trap. Hiring the two cheapest fees, 0 and 50, means waiting until day 100: `100 · 100 + 50 = 10050`. Hiring the two early ones costs `100 · 2 + 100 = 300`. A low fee can hide a huge rent.

```text
k = 2, R = 1:   (10, 0) (10, 1) (1, 9)    ->  11
```

**Why this example?** The trap for the "own cost" key `R · a + c`. Each halwai's own cost is 10, 11 and 10. Taking the two smallest picks `(10, 0)` and `(1, 9)`: the rent is 10, the fees 9, total 19. But the two halwais of day 10 cost `10 + 1 = 11`. The rent of day 10 is paid only once, so a second halwai of day 10 adds **no** rent.

We will use the first sample for the hand runs: `(4, 20) (6, 40) (2, 50) (3, 40) (9, 70)` with `k = 2` and `R = 10`. It has 5 halwais, a fee that must be pushed out of the team when a cheaper one comes, and both wrong rules give different wrong answers on it: 120 and 110 instead of 100.

Some observations:

- The rent depends only on the **latest** arrival in the team, the fees on **everyone**.
- **Fix the latest arrival day `D`.** Then the rent is `R · D`, and the rest of the team should be the cheapest among those who arrive **by day `D`**.
- So the answer is the smallest, over all days `D`, of `R · D + (the sum of the k smallest fees among halwais with a ≤ D)`, for the days where at least `k` halwais have arrived.
- As `D` grows, more halwais are available, so "the `k` smallest fees so far" only gets better or stays. But `R · D` grows. The best `D` is a balance of the two.

### Brute force

Let's start from index 0, as on paper. With `n` halwais there are `C(n, k)` teams. For each team, take its latest day and the sum of its fees, and keep the smallest cost.

```python
best = None
for team in combinations(halwais, k):
    cost = rent * max(a for a, c in team) + sum(c for a, c in team)
    if best is None or cost < best:
        best = cost
```

For the first sample there are `C(5, 2) = 10` teams. Let's list a few, with days and fees:

```text
team (2,50) (3,40):   10 · 3 + 90 = 120
team (3,40) (4,20):   10 · 4 + 60 = 100
team (4,20) (6,40):   10 · 6 + 60 = 120
team (2,50) (4,20):   10 · 4 + 70 = 110
team (6,40) (9,70):   10 · 9 + 110 = 200
```

The smallest of all 10 is 100. This is our `solutions/brute.py`. It is correct, but `C(n, k)` explodes: for `n = 40` and `k = 20` it is about `1.4 · 10^11`.

The observation gives a better slow method: **try every halwai as the latest one**. Sort the halwais by arrival day. For position `j` in this order, take the `k` cheapest among positions `0..j`: sort their fees and add the `k` smallest.

```python
order = sorted(range(n), key=lambda i: arrive[i])
for j in range(k - 1, n):
    fees = sorted(fee[order[i]] for i in range(j + 1))
    cost = rent * arrive[order[j]] + sum(fees[:k])
```

Why is it fine that the `k` cheapest of positions `0..j` might not include halwai `j` himself? Then their latest day is at most `a[j]`, so their true cost is at most the cost we computed. We only ever compute costs that some real team **meets or beats**, and for the best team, at the position of its latest halwai, we compute a cost at most its own. So the smallest computed cost is exactly the answer.

This is correct, and it is our TLE solution, `solutions/wrong-slow-every-day.py`. It sorts up to `n` fees for every `j`: `O(n^2 log n)`. For our 50000-halwai anti test that is billions of steps.

Let's look at the **complexity boxes**:

- `O(n log n)`: one sort by day, plus a structure that keeps "the `k` smallest fees so far" cheaply as `j` moves. That structure is a heap.
- `O(n)`: no sort at all. Not likely: we need the days in order.
- `O(n^2 log n)`: the "every latest halwai" method we have.

> **Note:** Don't decide yet which observation will help; look at all of them. The one that matters is "fix the largest day, then take the cheapest fees". It turns a two-key problem into "sort by one key, heap by the other".

### Optimal

Let's try the natural greedies first, and check them against the brute force.

**Wrong turn 1: "hire the `k` cheapest halwais".** It minimises the fees. Run it on `(1, 50) (2, 50) (100, 0)` with `k = 2`, `R = 100`: it hires the free halwai of day 100 and one of the 50s, and pays `100 · 100 + 50 = 10050`. **But this is a wrong answer!** The answer is 300. The fees are only half of the cost.

**Wrong turn 2: "sort by each halwai's own cost, `R · a + c`, and take the first `k`".** It looks like it uses both numbers fairly. Run it on `(10, 0) (10, 1) (1, 9)` with `k = 2`, `R = 1`: the own costs are 10, 11 and 10, so it takes `(10, 0)` and `(1, 9)`, and pays `10 + 9 = 19`. **But this is a wrong answer too!** The answer is 11. This key charges the rent **once per halwai**, but the real rent is charged once per team. A second halwai of the same late day costs no extra rent at all.

The lesson for our toolbox: **when one part of the cost is a maximum and the other a sum, do not mix them into one key. Fix the maximum, and optimise the sum.**

So let's do exactly that, fast. We walk the halwais in **arrival order**. At each step we want "the `k` smallest fees among everyone so far" and their sum. When a new fee comes:

1. Push it into the kept group, and add it to the sum.
2. If the group now has `k + 1` fees, the **dearest** one can never be among the `k` smallest again (later steps only add more fees). Remove it, and subtract it.
3. If the group has exactly `k` fees, the current day `a` is a candidate for the latest day: cost `R · a + sum`.

Step 2 needs "remove the largest fee": the group is a **max-heap** of fees. This is the "keep the best `k`" pattern from the previous chapter, and "sort by one key, heap by the other" from the lesson.

Why is a removed fee never needed again? At the moment it leaves, there are `k` fees in the group smaller than or equal to it. Every later step only adds fees. So it will never be among the `k` smallest again. This is the same exchange argument as before: any team that uses it could swap it for one of those `k` cheaper fees from no later day, and the cost would not go up.

A **recap**:

1. Sort the halwais by arrival day.
2. Walk in that order; keep a max-heap of fees and their 64-bit sum.
3. Push each fee; if the heap has more than `k`, pop the dearest.
4. When the heap has exactly `k`, `R · a + sum` is a candidate. The answer is the smallest candidate.

Let's write the proof as three short claims, because each one is reused in other problems.

**Claim 1: every team is beaten or matched by a "cheapest by day `D`" team.** Take any team `T`, and let `D` be its latest day. Every member of `T` arrives by day `D`. Replace the fees of `T` by the `k` smallest fees among **all** halwais who arrive by day `D`. The sum of fees can only go down or stay, and the latest day of the new team is at most `D`, so the rent can only go down or stay. So the new team costs at most what `T` costs.

**Claim 2: so the answer is a minimum over days.** By claim 1, the answer is the smallest value of `R · D + S(D)`, where `S(D)` is the sum of the `k` smallest fees among halwais with `a ≤ D`, over the days `D` where at least `k` halwais have arrived. Every such value is the cost of a real team or more, so the smallest one is exactly the answer.

**Claim 3: the heap holds `S(D)` at the right moments.** After the last halwai of day `D` is processed, the heap holds the `k` smallest fees among everyone with `a ≤ D`, because a fee is popped only when `k` fees at most as large are already kept, and later halwais only add more. So the candidate computed after the last halwai of each day is exactly `R · D + S(D)`. The other candidates, after earlier halwais of the same day, are at least as large and do no harm.

Here is the pseudocode:

```text
sort halwais by arrival day
heap = empty max-heap, total = 0, best = none
for each halwai (a, c) in this order:
    push c, total = total + c
    if size of heap > k:
        total = total - pop the largest
    if size of heap == k:
        best = min(best, R * a + total)
return best
```

Let's run it by hand on the first sample, from index 0 of the sorted list. Sorted by day: `(2, 50) (3, 40) (4, 20) (6, 40) (9, 70)`, with `k = 2` and `R = 10`.

```text
halwai (2, 50):  push 50   total 50    size 1   no candidate
halwai (3, 40):  push 40   total 90    size 2   cost 10 · 3 + 90 = 120    best 120
halwai (4, 20):  push 20   total 110   size 3   pop 50, total 60
                                       size 2   cost 10 · 4 + 60 = 100    best 100
halwai (6, 40):  push 40   total 100   size 3   pop 40, total 60
                                       size 2   cost 10 · 6 + 60 = 120    best 100
halwai (9, 70):  push 70   total 130   size 3   pop 70, total 60
                                       size 2   cost 10 · 9 + 60 = 150    best 100
answer: 100
```

That is 100, the same as the brute force. Look at day 6: the new fee 40 ties with the kept 40, and one of them is popped; it does not matter which. Look at day 9: the new halwai is popped at once, because 70 is the dearest. His candidate, 150, is computed with the kept team `(4, 20)` and a 40, which does not include him. That team's real cost is lower than 150, and it was already counted at its own latest day. So such candidates are never below the true answer, and they never win wrongly.

Let's also run the trap `(10, 0) (10, 1) (1, 9)` with `k = 2` and `R = 1`. Sorted: `(1, 9) (10, 0) (10, 1)`.

```text
halwai (1, 9):   push 9    total 9     size 1   no candidate
halwai (10, 0):  push 0    total 9     size 2   cost 10 + 9 = 19    best 19
halwai (10, 1):  push 1    total 10    size 3   pop 9, total 1
                                       size 2   cost 10 + 1 = 11    best 11
answer: 11
```

The first candidate of day 10 used the fee 9, because the second day-10 halwai had not been seen yet. The second candidate of the same day saw everyone who arrives by day 10, and found 11. That is why we check a candidate after **every** halwai, not only once per day: the last one of a day sees everyone of that day.

And `(1, 50) (2, 50) (100, 0)` with `k = 2`, `R = 100`:

```text
halwai (1, 50):  push 50   total 50    size 1
halwai (2, 50):  push 50   total 100   size 2   cost 200 + 100 = 300      best 300
halwai (100, 0): push 0    total 100   size 3   pop 50, total 50
                                       size 2   cost 10000 + 50 = 10050   best 300
answer: 300
```

Finally, the third wedding of the second sample, `(1, 100) (50, 1) (60, 1)` with `k = 2` and `R = 1`, where the cheap rent makes waiting worthwhile:

```text
halwai (1, 100): push 100  total 100   size 1
halwai (50, 1):  push 1    total 101   size 2   cost 50 + 101 = 151    best 151
halwai (60, 1):  push 1    total 102   size 3   pop 100, total 2
                                       size 2   cost 60 + 2 = 62       best 62
answer: 62
```

The expensive early halwai was in the first team, and the heap threw him out as soon as two cheaper fees were known. Ten more days of rent cost 10 rupees and saved 99 in fees.

**Remaining problem #1: overflow in `R · a`.** `R` up to `10^6` and `a` up to `10^9` give `10^15`. In Java, `rent * a` with two `int`s is computed in `int` and wraps **before** it is stored in a `long`. Read both as `long`. In C and C++, use `long long`. In JavaScript every value here stays below `2^53` (that is why `R ≤ 10^6`), so a `Number` is exact.

**Remaining problem #2: the heap direction.** We remove the **dearest** fee, so it is a **max-heap**: C++'s `priority_queue` as it is, Java's `PriorityQueue` with `Collections.reverseOrder()`, Python's `heapq` with negated fees.

**Remaining problem #3: ties on the day.** Halwais of the same day can come in any order in the sorted list. The candidate after the **last** of them sees all of them, so the answer is right whatever the order among them.

**Remaining problem #4: the first candidate.** No candidate exists before `k` halwais are seen. Start `best` as "none" (we use -1 in the code), and the first real candidate replaces it.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Do we sort by **arrival day**? Yes.
- Is the heap a **max-heap of fees**? Yes.
- Do we pop **only when the size passes `k`**? Yes.
- Do we take a candidate after **every** halwai once the heap holds `k`? Yes.
- Is `R · a` computed in **64 bits**? Yes.
- Does `k = n` work? Yes: nothing is ever popped, and the only candidate is at the last halwai.
- Does `k = 1` work? Yes: the heap keeps the single cheapest fee so far.

[[code-tabs]]

> **Note:** See how short the loop is: push, maybe pop, maybe a candidate. The real work was the decision to **fix the largest day** instead of looking for a clever single key. When a cost has a "max" part and a "sum" part, fixing the max turns it into the familiar "keep the best `k`" pattern.

> **Note:** The two wrong turns of this editorial are the two most common answers to this problem in practice, and both pass many random tests. A brute force on tiny random weddings finds a counter-example to each in seconds. Make that a habit before trusting any greedy with two keys.

## Testing / Reflection

Let's watch the code on the first sample. Each halwai's fee joins the kept group; when the group passes `k`, the dearest leaves; when it has exactly `k`, the cost with this day as the latest is a candidate.

[[visual:halwai-dry-run]]

### What is the time complexity?

Sorting costs `O(n log n)`. Each fee is pushed once and popped at most once, `O(log k)` each. The time complexity is `O(n log n)` per wedding, and `O(N log N)` over the file with `N ≤ 10^5`. On our 50000-halwai test that is about a million steps, against billions for the slow method.

### What is the space complexity?

The sorted order needs `O(n)`, and the heap holds at most `k + 1` fees: `O(n)` in total.

### Interesting observations

- The answer is a minimum over **days**, not over halwais: fixing the largest day turns a problem about sets into a problem about one sweep.
- Halwais who arrive late are not useless just because the rent is high: when `R` is small, waiting for cheap halwais wins, as in the third case of the second sample.
- The heap never holds more than `k + 1` fees. When `k` is small, each heap step is tiny; when `k` is close to `n`, few pops happen at all.
- The same skeleton solves many "max of one key plus sum of the other" problems. In the previous chapter's squad problem the cost was a **product**, `sum · min`, and the same sweep worked with the other key sorted the other way.
- The sum of the kept fees can only go **down** as the sweep moves on, while `R · a` can only go **up**. The answer sits where the two meet best, and the sweep simply tries every meeting point.
- Candidates that do not include the current halwai are harmless: they are never below a real team's cost. Allowing them keeps the code free of special cases.

### Common mistakes

- **Hiring the `k` cheapest.** Our `late` tests make the cheap halwais arrive last.
- **Sorting by `R · a + c`.** Our `key` tests make that key almost equal for everyone, so it chooses badly.
- **Overflow in `R · a`.** Our boundary tests use `R = 10^6` and days near `10^9`.
- **A min-heap.** Popping the cheapest fee keeps the dearest ones in the team.
- **A candidate only once per day.** Then the first halwai of a crowded day decides that day's candidate, before the others are seen. Taking a candidate after every halwai avoids it.
- **Forgetting to reset the heap and the sum between weddings.** Old fees from the last wedding then join the new team.
- **Re-sorting the fees for every candidate.** Correct, but too slow on our 50000-halwai tests.

### Edge cases our tests check

One halwai with no fee, `k = 1`, `k = n`, two equal halwais, the largest cost near `10^15`, a `R · a` past `2147483647`, a free halwai who comes too late, the `R · a + c` trap, everyone on the same day, all fees 0, and `5000` small weddings in one file.

### Interview follow-ups

- "Print the team." Store `(fee, index)` in the heap, and remember the day of the best candidate; then rebuild the `k` cheapest among those who arrive by that day.
- "Hire **at least** `k` halwais." Adding a halwai never lowers the cost: the fees are at least 0 and the latest day cannot go down. So the best team still has exactly `k`, and the answer is the same.
- "The rent is per day **after** day `S`, when the tent is put up." Use `R · max(0, D - S)`; the sweep does not change.
- "Each halwai also has a skill, and the team needs total skill at least `X`." That is a knapsack on top; the heap trick no longer suffices.
- "The rent is paid until the **earliest** hired halwai arrives instead." Then the cost is `R · min(a) + sum(c)`: sort by day from the latest to the earliest and run the same sweep, with the minimum day fixed at each step.
- "Answer many queries with different `k`." A persistent or merge-sort-tree structure can answer each; in an interview it is fine to say the sweep is `O(n log n)` per query and ask about limits.

**Reflection links a new idea to an old one: when the cost is the largest of one key plus the sum of another, fix the largest by sorting, and keep the best of the other in a heap; it is the lesson's "sort by one key, heap by the other", the same as unlocking tasks by rating and choosing them by gain.**
