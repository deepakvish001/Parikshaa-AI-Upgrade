## Problem

**Given the daily amounts `a[1..n]` of a canteen (some negative) and a target `k`, find the shortest run of consecutive days whose total is at least `k`. Print its length and its first day, the earliest one on ties, or `-1` if no run reaches `k`. There are up to `10^5` days in all, values are up to `10^5` in size, and `k` can be `10^10`.**

```text
Input                   Output
1                       2 6
7 6
3 -5 4 1 -2 4 2
```

Days 6 and 7 give `4 + 2 = 6`. No single day reaches 6, and every other run that reaches 6 is longer: days 3 to 6 total 7 but take 4 days. Notice also what does **not** work: the whole season totals only 7, and the loss of 5 on day 2 drags down every run that contains it. The best runs start after the loss, and finding the right place to start is the real problem.

## Understand The Problem

Let's not jump to code. This problem looks like an easy one we know well from arrays of positive numbers, and the easy method fails on it, so it pays to see exactly what is different.

> **Note:** In an interview, the first question for any "subarray with sum" problem is: **can the values be negative?** With only positive values, a longer run always has a bigger total, and two pointers work. With negative values that is no longer true, and most simple methods break. Ask before you choose a method.

Let's break the statement into its **key parts**:

- A **streak** is a run of **consecutive** days `l..r` with `l ≤ r`.
- Its **total** is `a[l] + ... + a[r]`, and values can be **negative** (loss days).
- We want the **shortest** streak with total **at least `k`**.
- Ties: among streaks of the shortest length, the one that **starts earliest**.
- If none exists, print **`-1`** alone.
- Several **seasons** (test cases), each on its own.

Before any logic, let's write the shape of the function we will fill in:

```python
def shortest_streak(a, k):
    # a: the net amount of each day, in order (index 0 is day 1)
    # k: the target total, k >= 1
    # return: (length, first day) of the shortest streak with total >= k,
    #         the earliest one on ties; (-1, -1) if there is none
    ...
```

### Questions about the input

- How many days? **1 to `10^5` per season, `10^5` over all seasons.**
- What values? **`-10^5` to `10^5`.** Zero is allowed too.
- How big is `k`? **1 to `10^10`.** It is always positive, so an empty streak never counts.

### Questions about the method

- May we try every streak? **Correct, but `n(n + 1) / 2` of them**, about `5 · 10^9` for `n = 10^5`.
- Does a longer streak always have a larger total? **No.** That is the whole difficulty. In the sample, days 3 to 6 total 7, but days 3 to 5 total only 3, and days 2 to 6 only 2.
- May we sort? **No.** Streaks are consecutive days.

### Questions about the order of work

- Must we look at the days in order? **Yes, once from left to right is enough.** For each day we will treat it as the **last** day of a streak and ask for the best first day. That way every streak is considered exactly once, by its last day.
- Do we need to remember every earlier day? **No.** Many earlier days can never be the best first day again, and the heart of the solution is to say exactly which ones, and to throw them out at once.
- Do seasons share anything? **No.** Every season starts with fresh prefix sums and a fresh deque. Forgetting to reset is a classic bug in multi-test problems, and our tests put several seasons in one file to catch it.

### Questions about the output

- Totals can reach `10^5 · 10^5 = 10^10`, more than `2147483647`. Totals and `k` need **64-bit integers**. Lengths and days fit in 32 bits.
- The answer is two numbers, or `-1` alone. The format matters: `-1 -1` would be wrong.

## Coming Up With The Solution

The first tool for any "total of a run" problem is **prefix sums**. Let `P[0] = 0` and `P[i] = a[1] + ... + a[i]`, the total of the first `i` days. Then the total of days `l+1..r` is `P[r] − P[l]`. A streak becomes a **pair of prefix indices** `l < r`, its length is `r − l`, and its first day is `l + 1`.

For the sample, `a = 3 -5 4 1 -2 4 2`:

```text
i      0   1   2   3   4   5   6   7
P[i]   0   3  -2   2   3   1   5   7
```

Now the question is: **find `l < r` with `P[r] − P[l] ≥ k` and `r − l` as small as possible.** For `k = 6`, the pair `l = 5, r = 7` gives `7 − 1 = 6` and length 2: days 6 to 7.

The off-by-one here deserves a slow look, because it is where most wrong answers come from. `P[l]` is the total **before** day `l + 1`, and `P[r]` is the total **after** day `r`. So the pair `(l, r)` covers days `l + 1, l + 2, ..., r`: that is `r − l` days, and the first one is day `l + 1`. Check it on the pair `(5, 7)`: days 6 and 7, two days, first day 6. And on the whole season: the pair `(0, 7)` is days 1 to 7, seven days, total `P[7] − P[0] = 7`.

It helps to **draw** `P` as a line over the indices. Each day moves the line up (profit) or down (loss):

```text
P[i]
   7 |                                   *
   5 |                              *
   3 |     *              *
   2 |               *
   1 |                         *
   0 |*
  -2 |          *
     +----+----+----+----+----+----+----+
      0    1    2    3    4    5    6    7    i
```

(The stars are the values `0 3 -2 2 3 1 5 7` of `P`.) A streak with total at least `k` is an **earlier point** and a **later point** where the later point is at least `k` **higher**. The shortest streak is such a pair of points that are **closest** in the horizontal direction. In this picture the low point at index 5 and the high point at index 7 are 2 apart and 6 apart in height, and no closer pair rises by 6.

The picture also shows why two pointers fail. A window from index 0 rises to 3, then falls to -2. The deep valley at index 2 is a much better place to start than index 0, but the window still starts at 0. It cannot "jump" its left end into the valley, because it only moves the left end when the window is already good.

Let's look at a few examples.

```text
a = 5, k = 5      ->  1 1      (one day, exactly k)
a = 4, k = 5      ->  -1
```

**Why this example?** The smallest inputs. "At least `k`" includes `k` itself, and a streak can be a single day.

```text
a = 4 -10 3 4 0, k = 7
P = 0 4 -6 -3 1 1
pairs reaching 7: P[4] - P[2] = 7 (days 3..4), P[5] - P[2] = 7 (days 3..5)
answer 2 3
```

**Why this example?** The best streak starts **right after a big loss**. A method that grows a window from day 1 and shrinks it only while the total is at least `k` never reaches 7 at all: its window total goes `4, -6, -3, 1, 1`.

```text
a = 2 2 0 2 2 0 2, k = 4
streaks of length 2 reaching 4: days 1..2, days 4..5
answer 2 1
```

**Why this example?** Two shortest streaks tie. The earlier one wins. A method that updates the answer on "less than or equal" prints `2 4`.

```text
a = 3 -6 1 2 2, k = 4
P = 0 3 -3 -2 0 2
best pairs: P[5] - P[3] = 4 (days 4..5)
answer 2 4
```

**Why this example?** The early prefix `P[1] = 3` is high, and the later prefix `P[2] = -3` is low. A good start is a **low** prefix. A method that keeps every start in time order and checks only the oldest start first gets stuck behind `P[0] = 0` and `P[1] = 3`, which never help.

Let's write down what we notice:

- For a fixed end `r`, a start `l` works when `P[l] ≤ P[r] − k`. Among the starts that work we want the **latest** one (the shortest streak).
- A start with a **lower** prefix is **better** (it works for more ends), and a start that is **later** is **better** (it gives shorter streaks).
- So a start that is both **earlier and not lower** than another start is never useful.

### Brute force

With prefix sums, try every pair `l < r`.

```python
def shortest_streak(a, k):
    n = len(a)
    pre = [0] * (n + 1)
    for i in range(n):
        pre[i + 1] = pre[i] + a[i]
    best = None
    for r in range(1, n + 1):
        for l in range(r):
            if pre[r] - pre[l] >= k:
                cand = (r - l, l + 1)
                if best is None or cand < best:
                    best = cand
    return best if best else (-1, -1)
```

This is **`O(n^2)`**: about `5 · 10^9` pairs for `n = 10^5`. Can we stop the inner loop early? For a fixed `l`, we could stop at the first `r` that works, because longer streaks from the same start cannot be shorter. Our brute force in the tests does that. But when no streak reaches `k`, or when it is reached only late, there is nothing to stop on, and it is `O(n^2)` again. Our anti tests have exactly such seasons.

What could be faster? Let's go through the usual boxes:

- **Two pointers**: the classic for positive values. Here they fail; see the wrong turn below.
- **Sorting the prefix sums** and binary searching: sorting loses the order of the indices, and we need `l < r` with `l` as late as possible. Not directly.
- A **monotonic stack** of "prefix minima from the right" plus **binary search**: works in `O(n log n)`. We show it at the end of this section.
- A **monotonic deque** of starts: `O(n)`. This is the method we build.

**Wrong turn.** The two-pointer window: grow `r`, add `a[r]` to a running total, and while the total is at least `k`, record the length and drop `a[left]` from the left. For positive values this is perfect. Run it on `4 -10 3 4 0` with `k = 7`. The window total goes `4`, then `-6` (the loss), then `-3`, `1`, `1`. It never reaches 7, so the method prints `-1`. The real answer, days 3 to 4, starts after the loss, but the window still holds days 1 and 2, and it only shrinks when the total is **already** big enough. With a loss inside, the total can be too small **because** of old days that we should have dropped. **Lesson: two pointers need "a longer window has a bigger total". Negative values break that, and the window does not know when to drop a harmful old day.**

**A second wrong turn.** "Then keep every start in a queue in time order, and for each `r` pop from the front while the front works." It feels close, but run it on `3 -6 1 2 2` with `k = 4`: `P = 0 3 -3 -2 0 2`. At `r = 5`, `P[5] = 2`, and the front of the queue is `l = 0` with `P[0] = 0`: `2 − 0 = 2 < 4`, so we stop. The start `l = 2` with `P[2] = -3` would work (`2 − (-3) = 5`), and `l = 3` with `P[3] = -2` works even better (`2 − (-2) = 4`, days 4 to 5), but they are hidden behind the useless high starts 0 and 1. **Lesson: a queue in time order is not enough; the useless starts must be thrown out, so that the starts left in the queue are also in order of their prefix sums.**

### Optimal

Let's turn the two observations into rules for which starts to keep.

**Rule 1 (from the back): a later start with a lower or equal prefix kills an earlier one.** Take two starts `x < y` with `P[y] ≤ P[x]`. For any end `r > y`: if `x` works (`P[r] − P[x] ≥ k`), then `y` works too, because `P[r] − P[y] ≥ P[r] − P[x] ≥ k`, and `y` gives a **shorter** streak (`r − y < r − x`). So `x` is never the best start for any end after `y`. We may throw `x` away as soon as `y` appears.

**Rule 2 (from the front): a start that has worked once is finished.** Suppose start `l` works for end `r`, so we record the length `r − l`. Could `l` give something better later, for some end `r' > r`? It would give the length `r' − l`, which is **longer**. So `l` has nothing more to offer. We may throw it away right after using it.

After applying Rule 1, the starts we keep, in time order, have **strictly rising** prefix sums: any start followed by a later start with a lower or equal prefix was thrown out. That is exactly a **monotonic deque**:

- the deque holds **prefix indices** (starts), oldest at the front;
- their `P` values **rise** from front to back;
- the front has the **lowest** prefix among the kept starts.

For each end `r` from 1 to `n`:

1. **Front: use the starts that work.** While the deque is not empty and `P[r] − P[front] ≥ k`, pop the front `l` and try the length `r − l` (Rule 2). Because the prefix values rise from front to back, the starts that work for `r` are exactly a block at the front: once a start does not work, every later one in the deque has a higher prefix and does not work either. The **last** one popped is the latest working start, the best for `r`.
2. **Back: add `r` as a start for the future.** While the deque is not empty and `P[back] ≥ P[r]`, pop the back (Rule 1). Then push `r`.

The deque starts with index 0, the empty prefix: a streak that starts on day 1 uses `l = 0`.

Why is the front check done **before** pushing `r`? Because a streak needs `l < r`. If `r` were already in the deque, the front check could pair `r` with itself: total 0, which never reaches `k ≥ 1`, so it would not be wrong here; but it is still the clean order, and in variants where `k` can be 0 or negative it matters.

Let's run the first sample, `k = 6`. `P = 0 3 -2 2 3 1 5 7`. The deque is written front to back as `index(P)`.

```text
r  P[r]  front pops (P[r] - P[front] >= 6)    back pops (P[back] >= P[r])   deque after      best
1  3     -                                    -                             0(0) 1(3)        -
2  -2    -                                    1(3), 0(0)                    2(-2)            -
3  2     -  (2 - (-2) = 4)                    -                             2(-2) 3(2)       -
4  3     -  (3 - (-2) = 5)                    -                             2(-2) 3(2) 4(3)  -
5  1     -  (1 - (-2) = 3)                    4(3), 3(2)                    2(-2) 5(1)       -
6  5     2(-2): 5 - (-2) = 7, length 4        -                             5(1) 6(5)        4, day 3
         5(1): 5 - 1 = 4, stop
7  7     5(1): 7 - 1 = 6, length 2            -                             6(5) 7(7)        2, day 6
         6(5): 7 - 5 = 2, stop
```

The answer is length 2 from day 6. Look at `r = 2`: the loss of day 2 makes `P[2] = -2`, lower than both `P[0]` and `P[1]`, so both are thrown out at the back. From then on, a streak that starts on day 1 or day 2 is never considered, which is right: starting after the loss is always at least as good. Look at `r = 5`: the dip to `P[5] = 1` throws out the starts 3 and 4. That is exactly what lets `r = 7` find the start 5 and the short streak.

Now the second sample, season 2: `a = 2 2 -9 2 2`, `k = 4`. `P = 0 2 4 -5 -3 -1`.

```text
r  P[r]  front pops                 back pops        deque after   best
1  2     -                          -                0(0) 1(2)     -
2  4     0(0): 4 - 0 = 4, length 2  -                1(2) 2(4)     2, day 1
         1(2): 4 - 2 = 2, stop
3  -5    -                          2(4), 1(2)       3(-5)         2, day 1
4  -3    -  (-3 - (-5) = 2)         -                3(-5) 4(-3)   2, day 1
5  -1    3(-5): -1 + 5 = 4, length 2   -             4(-3) 5(-1)   2, day 1  (tie, not replaced)
         4(-3): 2, stop
```

At `r = 5` the streak days 4 to 5 also has length 2, but the answer already has length 2 from day 1. We replace the answer only on a **strictly shorter** length, so day 1 stays. The output is `2 1`, as expected.

Now the trap from the second wrong turn, `3 -6 1 2 2` with `k = 4`, `P = 0 3 -3 -2 0 2`, to see Rule 1 rescue it:

```text
r  P[r]  front pops                    back pops          deque after        best
1  3     -  (3 - 0 = 3)                -                  0(0) 1(3)          -
2  -3    -                             1(3), 0(0)         2(-3)              -
3  -2    -  (-2 + 3 = 1)               -                  2(-3) 3(-2)        -
4  0     -  (0 + 3 = 3)                -                  2(-3) 3(-2) 4(0)   -
5  2     2(-3): 2 + 3 = 5, length 3    -                  4(0) 5(2)          3, day 3
         3(-2): 2 + 2 = 4, length 2                                          2, day 4
         4(0): 2 - 0 = 2, stop
```

At `r = 2` the low prefix `-3` throws out both high starts. So at `r = 5` the front is the valley, and two starts work one after the other: first length 3, then the later start gives length 2. The answer is `2 4`. The plain queue of the second wrong turn kept 0 and 1 in front and found nothing.

**Why is the last start popped at the front the best one for `r`?** The starts in the deque rise in `P` and in index together. The ones that work for `r` are those with `P[l] ≤ P[r] − k`, a block at the front. Among them, the one with the **largest index** gives the shortest streak, and the largest index in a front block is its **last** element. So the last pop is the best for `r`. Updating the answer at every pop, as our code does, gives the same result, because each later pop has a shorter length than the one before it.

**Do we need both rules?** Try each alone:

- **Only Rule 2** (pop at the front when a start works, but never pop at the back) is the second wrong turn: the queue is in time order, but not in order of `P`, so a working start can hide behind a non-working one. Wrong answers.
- **Only Rule 1** (pop at the back, never at the front) keeps the deque sorted by `P` and by index, so it is correct if, for every `r`, we **binary search** the last start with `P[l] ≤ P[r] − k`. That is the `O(n log n)` method below. Without the search, walking from the front would cost up to the full deque length for every `r`, `O(n^2)` in the worst case.
- **Both rules** make the walk at the front pay for itself: every start the walk passes is removed, so it is never passed again.

**Why does "strictly shorter" give the earliest start?** We look at the ends `r` in increasing order. Say the shortest length is `L`. The first time we record length `L` is at the **smallest** end `r` that has a streak of length `L`, and that streak starts at `r − L + 1`, the smallest possible start among streaks of length `L` (a smaller start with the same length would end earlier). But are we sure we **do** record it at that `r`? Take the earliest shortest streak, with start index `l` and end `r` (so `P[r] − P[l] ≥ k`, `r − l = L`). We must check that `l` is still in the deque when `r` comes:

- If `l` had been thrown out at the back by some `y` with `l < y < r` and `P[y] ≤ P[l]`, then `P[r] − P[y] ≥ k` with `r − y < L`: a shorter streak, which contradicts that `L` is the shortest. (If `y = r`, the back pop happens **after** the front check at `r`, so it is too late to matter.)
- If `l` had been popped at the front by some end `r' < r`, then `P[r'] − P[l] ≥ k` with `r' − l < L`: again shorter, a contradiction.

So `l` is in the deque at `r`, the front pops reach it (everything in front of it has a lower prefix and also works), and the last pop at `r` gives a length at most `L`, so exactly `L`. The answer is recorded at the right `r`.

**Why is every answer correct, not only the best one?** The same two bullets show more: for every end `r`, the **latest** start that works for `r` is either in the deque when `r` comes, or there is an even better pair somewhere (a shorter streak). So we never miss the shortest streak. And we never record anything false: every recorded pair really has `P[r] − P[l] ≥ k`.

**Another method: binary search, `O(n log n)`.** For each end `r` we want the **largest** `l < r` with `P[l] ≤ P[r] − k`. Keep the starts that survive Rule 1 in a list with rising `P` (a monotonic stack, filled from the left). Since the list is sorted by `P` and by index at the same time, a binary search finds the last start with `P[l] ≤ P[r] − k` in `O(log n)`. This skips Rule 2 and is a fine answer in an exam. The deque is the same list, plus Rule 2, which turns the binary search into a walk at the front that never goes back.

**Why pop at the back on `≥`, equal prefixes too?** Two starts `x < y` with `P[x] = P[y]` work for exactly the same ends, and `y` always gives the shorter streak. So `x` is useless once `y` exists, and popping it keeps the deque strictly rising. If we popped only on `>`, both would stay; the front walk would pop `x` first and then `y`, and since we keep the shortest length, `y` would still win. So `>` is not wrong here, just a little slower. Equal prefixes happen whenever a run of days sums to 0, such as a profit of 4 followed by a loss of 4, or a day with amount 0.

**How many steps?** Every prefix index `0..n` is pushed once, and popped at most once, either at the front (it worked) or at the back (it was beaten). So the whole season is **`O(n)`**, even though one end can pop many starts.

Pseudocode:

```text
P[0] = 0; P[i] = P[i - 1] + a[i]           (64-bit)
deque = [0]
best = none
for r = 1 .. n:
    while deque not empty and P[r] - P[front] >= k:
        l = pop front
        if best is none or r - l < best.length: best = (r - l, l + 1)
    while deque not empty and P[back] >= P[r]: pop back
    push r
print best, or -1
```

> **Note:** The deque can become **empty** in step 1: every start may work and be used up. That is why both loops check "not empty" first. In the sample, at `r = 7` the deque still holds index 6, but with `a = 10` and `k = 1` the only start 0 is popped and the deque is empty until 1 is pushed.

## Writing The Solution

Some sanity checks before we write:

- Is `P` of length `n + 1`, with `P[0] = 0`, in 64 bits? Yes.
- Does the deque start with index 0? Yes; that is the streak that starts on day 1.
- Is the front loop **before** the back loop? Yes: first use the old starts, then add `r`.
- Is the front loop a `while`, and is the answer updated inside it? Yes. The last pop gives the best length for `r`, but updating at every pop is simpler and still correct.
- Does the answer change only on a **strictly** shorter length? Yes; that keeps the earliest start.
- Is the first day `l + 1`? Yes: prefix index `l` means "after `l` days", so the streak starts on day `l + 1`.
- Is the deque **new for every season**? Yes, every call builds its own.
- Is `-1` printed alone? Yes.

In C++, Java, C and JavaScript we use an **`int[]` deque with `head` and `tail`** of size `n + 1` (there are `n + 1` prefix indices). In JavaScript the prefix sums live in a `Float64Array`: totals stay below `10^10`, far below `2^53`, so every value is exact. In Java the prefix array is `long[]`, and `k` is read with `nextLong()`. In C the reference allocates the three buffers (days, prefix sums, deque) once, for the largest season, and passes them to `shortest_streak`; every call starts its own `head` and `tail` at 0, so nothing leaks from one season into the next. The Python reference uses `collections.deque` and returns a tuple; the caller turns `(-1, -1)` into the single word `-1`.

The C++ function returns a `pair<int, int>`, and Java returns an `int[]` of length 2. Both use `-1` for "no streak yet" in the length, so the check `bestLen == -1 || r - l < bestLen` reads naturally: the first working start always becomes the answer, and after that only a strictly shorter one replaces it.

[[code-tabs]]

> **Note:** A subtle overflow hides in the comparison, not only in the sums. In Java, if the prefix sums were `int` and you wrote `pre[r] − pre[front] >= k` with a `long k`, the subtraction would still happen in `int` and could wrap before the comparison. Keep the whole prefix array in 64 bits, not just the result.

## Testing / Reflection

Let's watch the first sample: each end `r` with its prefix total, the starts that work and the streak they give, and the moment each end joins the deque.

[[visual:profit-streak-dry-run]]

### What is the time complexity?

Prefix sums take `n` steps. Every prefix index is pushed once and popped at most once. So one season costs **`O(n)`**, and all seasons together are linear in the total number of days. The time complexity of the brute force is `O(n^2)`, and of the binary search method `O(n log n)`.

```text
method                        n = 10^5
all pairs                     about 5 * 10^9 steps
stack + binary search         about 1.7 * 10^6 steps
monotonic deque               about 3 * 10^5 steps
```

### What is the space complexity?

`O(n)`: the prefix sums and the deque. The deque is longest when the prefix sums only rise (every day a profit and `k` too big to reach): then nothing is popped at either end and all `n + 1` starts stay. That is also the season where the answer is `-1`, and our tests include it.

We could even drop the prefix array and keep only the prefix values inside the deque, next to their indices, because the method never looks at an old `P[l]` that is not in the deque. That saves memory but makes the code a little harder to read, so the references keep the plain array.

### Interesting observations

- With only **non-negative** values, the prefix sums never go down, Rule 1 never pops anything, and the deque is just "all starts in order": the method becomes the ordinary two-pointer window. The deque is the two-pointer window **repaired** for negative values.
- A loss day is not only bad for the streaks that contain it: it **helps** every streak that starts right after it, because it makes a low prefix. The deque discovers this on its own when the low prefix pushes the earlier, higher prefixes out of the back.
- If the total of all days is at least `k`, the answer exists; but the converse is false. A season can have a negative total and still a short good streak in the middle.
- If some single day has `a[i] ≥ k`, the answer has length 1, and the earliest such day is the answer. A quick check on any output.
- The deque on `P` is the same structure as the lesson's window minimum, but the window is not fixed: its left edge is set by Rule 2 ("worked once, finished") instead of by a distance.
- In words, the deque at any moment holds "the starts that could still be the answer for some future end": each is later than the ones before it **and** lower than the ones after it. A start leaves at the back when a later, lower start makes it pointless, and at the front when it has been used.
- The method finds, for each end, only the best start; it never lists all good streaks. That is why it is linear even when there are `n^2 / 2` good streaks.

### Common mistakes

- Using the two-pointer window: right only for non-negative values.
- Keeping the prefix sums in 32 bits: they reach `10^10`.
- Not popping from the back: high early starts hide lower later ones, and good streaks are missed.
- Updating the answer on `≤`: ties print the latest streak instead of the earliest.
- Printing the prefix index `l` as the first day instead of `l + 1`.
- Starting the deque empty instead of with index 0: streaks that start on day 1 are missed.
- Using `if` instead of `while` at the front: only one start is tried per end, and the last (best) one may not be reached.
- Printing `-1 -1` when there is no streak.

**How the tests aim at the wrong solutions.** Random seasons alone are not enough, so the generator has modes made for each mistake. The **trap** mode mixes small profits with rare big losses: the best streaks start right after a loss, which the two-pointer window cannot see. The **big** mode has only large profits, so the prefix sums pass `2^31` after about `2 · 10^4` days, and with `k` in the billions the answer streak is tens of thousands of days long: an `int` prefix wraps around in the middle. The **wave** mode repeats a short pattern, so many streaks tie for the shortest length, and the `≤` update prints the wrong one. The **zigzag** mode alternates `+x` and `−(x − 1)`: the total climbs by about one per pair of days, with a dip after every climb, so the back pops happen all the time and a deque without them falls far behind. Finally, seasons with no answer (`k` above the sum of all profits) and long seasons make the all-pairs method run out of time, because it can never stop early.

Reading the dry run above is a good self-test too. Before each frame, predict which starts will be popped at the front and which at the back. If your guess for `r = 5` was "nothing at the front, two at the back", you have the method.

How sure can we be? A **stress test** with the brute force: thousands of random seasons of up to 15 days, values from `-10` to `10` (and patterns with big losses, waves for ties, and zigzags), with `k` taken from the total of a random streak so that answers exist, and sometimes with `k` too big so that the answer is `-1`. Every wrong solution above fails within the first few dozen seasons.

### Edge cases our tests check

One day that reaches `k` exactly, falls short, or is a loss; the largest `k` with one day; the smallest and largest values; equal days with many equal shortest streaks; a streak right after a big loss; ties between shortest streaks; a high early start hiding a lower later one; only losses; only the whole season reaches `k`; zero days around the answer; several seasons in one file; a total that climbs slowly with dips; single big days; `10^5` big profit days whose sums pass `2^31`; seasons with no answer, where trying all pairs runs out of time.

### Interview follow-ups

- "Longest streak with total **at most** `k` instead." Different structure: for each `r`, the earliest `l` with `P[l] ≥ P[r] − k`. Keep prefix **maxima from the left** (a running maximum is already monotonic) and binary search, `O(n log n)`.
- "Shortest streak with total **exactly** `k`." No monotonic trick; use a hashmap from prefix value to its latest index, `O(n)` expected.
- "Count the streaks with total at least `k`." Count, for each `r`, the `l < r` with `P[l] ≤ P[r] − k`: an order-statistics question, solved with a Fenwick tree over compressed prefix values, `O(n log n)`.
- "The season is circular (the last day is followed by the first)." Double the array and run the same method, accepting only streaks of length at most `n` (drop starts older than `r − n` at the front); the doubled array already contains every streak that wraps around.
- "Each day also has a cost in staff hours; minimise hours instead of days." If hours are positive, replace "length" by "hours between `l` and `r`" (another prefix sum), and the dominance rules still hold, because later starts still give fewer hours.
- "What if `k` can be 0 or negative?" Then even an empty streak would 'reach' it, so the statement must say streaks have at least one day, and the front check must run before `r` is pushed (as ours does), or a start could pair with itself. With `k ≤ 0` and non-empty streaks, the answer has length 1 whenever some day has `a[i] ≥ k`; check that first.
- "Return the streak with the largest total among the shortest ones, instead of the earliest." For a fixed length, the totals of all streaks of that length come from a sliding window sum; after the deque finds the shortest length `L`, one more pass over the windows of length `L` picks the best total.
- "Answer `q` different targets `k`." Each query can reuse the stack from the binary-search method: build it once, then answer each `k` in `O(n log n)`; or sort the queries if they have structure.

**Reflection links a new idea to an old one: prefix sums turn a streak into a pair of starts and ends, and the monotonic deque keeps only the starts that are both late enough and low enough to matter, so the two-pointer window from positive arrays comes back, repaired, for arrays where a loss can make a longer streak smaller.**
