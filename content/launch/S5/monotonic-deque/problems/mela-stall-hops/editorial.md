## Problem

**Stalls `1..n` stand in a row with joy `a[i]` (some negative). Rinku visits stalls `i1 < i2 < ... < im` (at least one), with every gap `i(s+1) − i(s) ≤ k`, and the walk costs `c` per stall of distance from the first visited stall to the last. Print the largest `a[i1] + ... + a[im] − c · (im − i1)`. There are up to `10^5` stalls, and the answer can reach `10^10`.**

```text
Input                       Output
7 2 1                       6
4 -2 -6 5 -1 3 -4
```

Visit stall 4 (joy 5) and stall 6 (joy 3), walking past stall 5. The joy is 8, the walk covers 2 stalls of distance, so the total is `8 − 2 = 6`. The good stall 1 is not worth it: to get from stall 1 to stall 4 with gaps of at most 2, Rinku would have to stop at stall 2 or stall 3, and both hurt. Neither is stall 7: its joy `-4` and one more step of walking only lower the total. The best walk sits in the middle of the row, which is typical: the best walk can start and end anywhere, and finding where is part of the problem.

## Understand The Problem

Let's not jump to code. This is a "choose some positions" problem with two rules tied together, and the first job is to see which choices really matter.

> **Note:** In an interview, for any "choose a subsequence" problem, ask: "must I choose at least one?", "may I start and stop anywhere?" and "is the cost per step or per distance?". Here the answers are yes, yes, and per distance; each one changes the recurrence.

Let's break the statement into its **key parts**:

- Rinku **chooses** stalls; he does not have to visit every stall he passes.
- The chosen stalls go **left to right**, with **gaps of at most `k`**: `k = 1` means no skipping at all.
- He may **start anywhere** and **stop anywhere**.
- He must visit **at least one** stall.
- The **walking cost** is `c` times the distance between the first and the last chosen stall. Stalls skipped in between still cost walking.
- We print the **largest total**, which can be negative.

Before any logic, let's write the shape of the function we will fill in:

```python
def best_walk(a, k, c):
    # a: joy of each stall, in order (index 0 is stall 1)
    # k: the largest allowed gap between two stalls visited one after the other
    # c: walking cost per stall of distance
    # return: the largest a[i1] + ... + a[im] - c * (im - i1) over all valid choices
    ...
```

### Questions about the input

- How many stalls? **1 to `10^5`.**
- What is `k`? **1 to `n`.** With `k = n` the gap rule disappears.
- What is `c`? **0 to `10^5`.** With `c = 0`, walking is free.
- What joys? **`-10^5` to `10^5`.**

### Questions about the method

- May we try every choice of stalls? **No.** There are `2^n − 1` non-empty choices.
- May we sort the stalls? **No.** Their order decides both the gaps and the walking.
- Is there a "last decision" structure? **Yes.** A walk ends at some stall; before that it was a shorter walk ending at a stall at most `k` back. That smells like dynamic programming.

### Questions about the output

- How big? With `10^5` stalls of joy `10^5` and `c = 0`, the total is `10^10`, past `2^31`. The answer needs **64 bits**, and so do the helper values in our method (we will see they reach about `2 · 10^10`).
- Can the answer be negative? **Yes**, when every stall is bad. It is then the best single stall.

### Questions about the order of work

- Can we decide stall by stall, from left to right? **Yes.** When we reach stall `i`, everything to its left is decided, and the walks that end at `i` only depend on walks that end at the `k` stalls before it.
- Do we need the whole history of a walk? **No.** Only its total and where it ends. That is what makes a DP small.

### Turning the story into numbers

Before looking for a method, it helps to compute the total of a few walks by hand, slowly, on the first sample (`k = 2`, `c = 1`, joys `4 -2 -6 5 -1 3 -4`):

```text
walk          gaps ok?   joy                  walking        total
1             yes        4                    0              4
1 -> 2        yes        4 - 2 = 2            1              1
1 -> 3        yes        4 - 6 = -2           2              -4
1 -> 3 -> 4   yes        4 - 6 + 5 = 3        3              0
1 -> 4        no (gap 3)
4 -> 6        yes        5 + 3 = 8            2              6
4 -> 5 -> 6   yes        5 - 1 + 3 = 7        2              5
4 -> 6 -> 7   yes        5 + 3 - 4 = 4        3              1
6             yes        3                    0              3
```

Two things stand out. Skipping a bad stall (stall 5) is free as far as joy goes, but the walking is paid anyway: `4 -> 6` and `4 -> 5 -> 6` both pay 2 for walking. And adding a stall at the end is a trade: stall 7 adds `-4` joy and 1 walking, so it is never worth it here. A method has to make these trades for every stall, and the table already hints how: for each stall, remember the best walk that ends there.

## Coming Up With The Solution

Let's look at a few examples first.

```text
a = 5, k = 1, c = 0            ->  5
a = -100000, k = 1, c = 100000 ->  -100000    (one stall: no walking cost)
```

**Why this example?** A walk of one stall has no walking. The cost is paid only between the first and the last stall, so a single stall never pays it, however big `c` is.

```text
a = -5 -2 -7 -3, k = 3, c = 0  ->  -2
```

**Why this example?** Every stall is bad, but at least one must be visited. The answer is the least bad stall. A solution that starts its answer at 0 prints 0.

```text
a = 3 -1 3 -1 3, c = 0
k = 1:  must visit everything between: 3 - 1 + 3 - 1 + 3 = 7
k = 2:  skip the -1s: 3 + 3 + 3 = 9
```

**Why this example?** The same stalls, and the gap rule decides whether the bad stalls can be skipped.

```text
a = 10 0 0 0 10, k = 4
c = 5:  both tens: 20 - 5 * 4 = 0, worse than one ten alone   -> 10
c = 2:  both tens: 20 - 2 * 4 = 12                            -> 12
```

**Why this example?** The walking cost can make two good stalls together worse than one alone. The best plan depends on `c`.

```text
a = 20 3 10, k = 2, c = 5
walk 1 -> 3:       20 + 10 - 5 * 2 = 20
walk 1 -> 2 -> 3:  20 + 3 + 10 - 5 * 2 = 23
walk 2 -> 3:       3 + 10 - 5 = 8
answer 23
```

**Why this example?** It hides the trap of this problem. The best walk **ending at stall 2** is `1 -> 2`, total `20 + 3 − 5 = 18`. The best walk ending at stall 1 is just `20`. Stall 1 has the **bigger** total, but to continue from stall 1 to stall 3 costs `5 · 2 = 10`, while from stall 2 it costs only 5. So for stall 3, the walk from stall 2 is better: `18 − 5 = 13` against `20 − 10 = 10`. The biggest total is not always the best one to continue from.

Let's write down what we notice:

- The walking cost `c · (im − i1)` equals the sum of `c · (gap)` over the steps of the walk. So we can **pay the walk step by step**: going from stall `j` to stall `i` costs `c · (i − j)`.
- A walk ending at stall `i` is either **just stall `i`**, or a walk ending at some `j` in `i − k .. i − 1`, extended by one step to `i`.
- If the best walk ending at `j` is worth less than the step costs, it is better to **start fresh** at `i`.

Let's check the first point on a walk, because the whole method rests on it. Take the walk `1 -> 2 -> 4` with `c = 1`. The rule of the story charges `c · (4 − 1) = 3`. Paying step by step charges `c · (2 − 1) + c · (4 − 2) = 1 + 2 = 3`. The same, and always the same, because the gaps of a walk add up to the distance from its first stall to its last. Paying step by step is what lets us **build** a walk one stall at a time and know its total at every moment, instead of waiting until the end to subtract the walking.

The second point says how walks are **made**: every walk with two or more stalls is a shorter walk plus one last step. The shorter walk ends at the stall just before the last one, and the gap rule says that stall is at most `k` back. So if we already know, for every stall `j` to the left, the best walk that ends at `j`, we can find the best walk that ends at `i` by trying each allowed `j` once. Walks are built from smaller walks, and the best one ending at `i` is built from the best ones ending earlier: that is the **optimal substructure** that dynamic programming needs.

The third point is the fresh start. A walk that ends at `j` might have a negative total: maybe the best it could do was one bad stall. Extending it to `i` would drag that loss along. Starting a new walk at `i` drops it. So for every `i` we compare "the best way to arrive from the left" with "arrive from nowhere", and "nowhere" is worth 0.

So let `best[i]` be the largest total of a walk that **ends** at stall `i`:

```text
best[i] = a[i] + max(0, max over j in [i - k, i - 1] of (best[j] - c * (i - j)))
answer  = max over i of best[i]
```

The `0` is the "start fresh at `i`" choice. The answer is the best over all **end** stalls, because a walk may stop anywhere.

### Brute force

The recurrence itself, with a loop over the window:

```python
def best_walk(a, k, c):
    best = []
    for i in range(len(a)):
        carry = 0
        for j in range(max(0, i - k), i):
            carry = max(carry, best[j] - c * (i - j))
        best.append(a[i] + carry)
    return max(best)
```

This is already far better than trying all `2^n − 1` choices, but it is **`O(n · k)`**: for `n = 10^5` and `k = 5 · 10^4`, about `3.75 · 10^9` steps. Too slow. Our anti tests have `k` in the tens of thousands.

What could be faster? The inner loop asks for **the maximum of something over the last `k` positions**. That is a sliding window maximum, the lesson's tool, **if** the "something" were a fixed value per `j`. It is not quite: `best[j] − c · (i − j)` depends on `i` too. Let's go through the boxes anyway:

- A **heap** of candidates: the value of a candidate changes with `i`, so a heap keyed on it would be out of date after every step. But all values drop by the same `c` per step, so their **order** stays the same... that is the hint we need.
- A **monotonic deque** over a value that does not depend on `i`: `O(n)`. Let's find such a value.

**Wrong turn.** Leave out the `max(0, ...)`, and write `best[i] = a[i] + max over j of (best[j] − c · (i − j))` whenever some `j` is in reach. That forces every walk to come from the left if it can. Try the first sample at stall 4 (index 3, `k = 2`, `c = 1`): the stalls in reach are 2 and 3 with `best = 1` and `-4`, giving `1 − 2 = -1` and `-4 − 1 = -5`. The forced version takes `-1`, so `best` at stall 4 is `5 − 1 = 4`. But starting fresh gives 5. The forced version ends with 5 instead of 6. **Lesson: when the past can only hurt, the DP must be allowed to ignore it. A "start here" option is a `max` with the value of starting fresh, here 0.**

**A second wrong turn.** "Keep a deque of the last `k` stalls ordered by `best[j]`, and use the front, minus the walking cost." Take `20 3 10` with `k = 2` and `c = 5`. At stall 3 the deque, ordered by `best`, holds stall 1 (`best = 20`) in front of stall 2 (`best = 18`). Using the front: `20 − 5 · 2 = 10`. But stall 2 gives `18 − 5 = 13`. The answer comes out as 20 instead of 23. **Lesson: a deque gives the max of a value that stays fixed while the window slides. `best[j]` is fixed, but `best[j]` is not what we maximise; we maximise `best[j]` minus a cost that grows with the distance.**

### Optimal

Let's split the cost so that the part that depends on `j` no longer depends on `i`:

```text
best[j] - c * (i - j)  =  (best[j] + c * j)  -  c * i
```

Call `key[j] = best[j] + c · j`. For a fixed `i`, the term `c · i` is the same for every `j`, so **the `j` with the largest `key[j]` is the best `j` for `i`**. And `key[j]` is computed once, when `best[j]` is known, and never changes. So the inner loop is "the maximum of `key[j]` over the window `i − k .. i − 1`": a sliding window maximum of fixed values.

In words: every candidate `j` will pay the same `c · i` at the end, so what makes one candidate better than another is `key[j]`, what it brings before that common charge. A candidate close to `i` gets a bigger `c · j`, which is exactly the walking it saves.

Why does the order of candidates not change as `i` grows? For two candidates `j1` and `j2`, the difference of their values at `i` is

```text
(best[j1] - c * (i - j1)) - (best[j2] - c * (i - j2))  =  key[j1] - key[j2]
```

which does not depend on `i`. Every candidate loses exactly `c` per step, so they all drop together, and the one ahead stays ahead. That is what makes a deque safe.

The deque holds **indices** `j` of the window, with these rules:

- indices in order, oldest at the front;
- their **keys fall** from front to back;
- the **front** has the largest key in the window.

For each stall `i`, four steps:

1. **Front: drop stalls out of reach.** While the front is `< i − k`, pop it.
2. **Read the best way to arrive.** If the deque is not empty, `carry = max(0, key[front] − c · i)`; otherwise `carry = 0`.
3. **Compute.** `best[i] = a[i] + carry`, and update the answer with `best[i]`.
4. **Back: add `i` as a candidate.** Compute `key[i] = best[i] + c · i`; pop from the back every index with key `≤ key[i]`; push `i`.

Why can we pop at the back on `≤`? An index `j` with `key[j] ≤ key[i]` is older than `i`, so it leaves the window **before** `i` does, and while both are in the window `i` is at least as good. So `j` will never again be the best, the same argument as in the lesson.

Why is the front check `< i − k`? The gap rule says `i − j ≤ k`, so `j ≥ i − k` is allowed and `j < i − k` is not.

Let's run the first sample, `k = 2`, `c = 1`, `a = 4 -2 -6 5 -1 3 -4`. Indices from 0. The deque is written front to back as `index(key)`.

```text
i  a[i]  deque at the start   front key - c*i   carry  best[i]  ans  key[i]  deque after
0  4     empty                -                 0      4        4    4       0(4)
1  -2    0(4)                 4 - 1 = 3         3      1        4    2       0(4) 1(2)
2  -6    0(4) 1(2)            4 - 2 = 2         2      -4       4    -2      0(4) 1(2) 2(-2)
3  5     drop 0 -> 1(2) 2(-2) 2 - 3 = -1        0      5        5    8       3(8)
4  -1    3(8)                 8 - 4 = 4         4      3        5    7       3(8) 4(7)
5  3     3(8) 4(7)            8 - 5 = 3         3      6        6    11      5(11)
6  -4    5(11)                11 - 6 = 5        5      1        6    7       5(11) 6(7)
```

The answer is 6. Look at row 3: index 0 is dropped because `0 < 3 − 2`, the best way to arrive is worth `-1`, so stall 4 starts fresh with `carry = 0`. Its key 8 is bigger than every key behind it, so they are all popped: no walk will ever again prefer to come from stalls 2 or 3. Row 5: stall 6 comes from stall 4 (`key 8`), skipping stall 5; `8 − 5 = 3`, so `best = 3 + 3 = 6`. That is the walk `4 -> 6`: joy 8, walking 2.

The second sample, `-5 -2 -7 -3` with `k = 3` and `c = 0`: every `carry` is `max(0, negative) = 0`, so `best[i] = a[i]`, and the answer is the largest single stall, `-2`. The `max(0, ...)` is what keeps a bad past from making a stall even worse.

Now the trap of the second wrong turn, `20 3 10` with `k = 2`, `c = 5`:

```text
i  a[i]  deque at the start   front key - c*i   carry  best[i]  ans  key[i]  deque after
0  20    empty                -                 0      20       20   20      0(20)
1  3     0(20)                20 - 5 = 15       15     18       20   23      1(23)
2  10    1(23)                23 - 10 = 13      13     23       23   33      2(33)
```

At row 1 the key of stall 2 is `18 + 5 = 23`, larger than the key 20 of stall 1, so stall 1 is popped. Ordered by `best`, stall 1 (20) would have stayed in front of stall 2 (18) and given the wrong answer.

**Why is the DP correct?** Take any valid walk that ends at stall `i`. If it is just stall `i`, its total is `a[i] ≤ best[i]`. Otherwise its previous stall is some `j` in `i − k .. i − 1`, and the part up to `j` is a valid walk ending at `j`, with total at most `best[j]`. Paying the step from `j` to `i` and adding `a[i]` gives at most `a[i] + best[j] − c · (i − j) ≤ best[i]`. So `best[i]` is at least as good as every walk ending at `i`. And `best[i]` is reached by a real walk: the one-stall walk or the best walk to the chosen `j`, extended. So `best[i]` is exactly the best walk ending at `i`, and the answer, the max over all `i`, is the best walk overall.

**Why is the front always the best stall to come from?** As in every deque problem, let's write the promise the deque keeps after step 4 for stall `i`, looking ahead to stall `i + 1`:

1. Every index in the deque is a stall to the left of `i + 1`; the ones more than `k` back are removed by step 1 before anything is read.
2. Keys fall strictly from front to back.
3. Every stall in the window that is **not** in the deque was popped at the back by a newer stall with a key at least as big, and that newer stall is still in the window (it is newer, so it leaves later).

Part 3 is the one that matters: a popped stall always has a "replacement" in the deque that is at least as good for every future stall, because the order of candidates never changes as `i` grows. So the best key in the window is in the deque, and by part 2 it is at the front. Step 2 then reads exactly `max over j of (best[j] − c · (i − j))`.

**A heap works too, once we have keys.** Because `key[j]` never changes, a max-heap of `(key[j], j)` is also correct: before reading the top, pop it while its index is `< i − k`. Stalls that are out of reach but not on top stay inside the heap until they surface, which is harmless. This costs `O(n log n)`, fine for `10^5` stalls, and it is a good fallback when the deque's back-pop rule does not come to mind under pressure. Notice what made both the heap and the deque possible: the key. Without the split `best[j] − c · (i − j) = key[j] − c · i`, the values stored in the heap would go out of date every step. Their order would survive, but we would have no honest number to store; the key is exactly that number. So the real idea of this problem is the split; the deque is the fastest container for what the split gives us.

**Another way to see it: a max-queue.** The lesson built a **max-queue**: a queue that can push at the back, pop at the front, and tell its maximum, all in amortized `O(1)`. Our window is exactly such a queue of keys: each step pushes `key[i]` and, once the window is full, pops the oldest key. With a max-queue, the DP reads "carry = max(0, queue.max() − c · i)". The deque above is the usual way to build that max-queue, with the popping of beaten keys done at push time. Thinking of it as "a queue that knows its max" makes it clear that nothing about DP is special here: any time a recurrence needs the max of the last `k` fixed values, a max-queue gives it.

**Why the answer is the max over all ends.** It is tempting to print `best[n − 1]`, the best walk ending at the last stall, as if Rinku had to walk to the far end. He does not. In the first sample, `best` at the last stall is 1, while the answer, 6, ends at stall 6. And when the last stall is bad, a walk that ends there pays for it. Every `best[i]` is a candidate answer, so we keep a running maximum as we go.

**How many steps?** Every index is pushed once and popped at most once, at the front (too far) or at the back (beaten). The rest is `O(1)` per stall. So the whole DP is **`O(n)`**.

Pseudocode:

```text
deque = empty, ans = none
for i = 0 .. n - 1:
    while deque not empty and front < i - k: pop front
    carry = 0
    if deque not empty: carry = max(0, best[front] + c * front - c * i)
    best[i] = a[i] + carry
    ans = max(ans, best[i])            (ans starts as "none", not 0)
    key = best[i] + c * i
    while deque not empty and best[back] + c * back <= key: pop back
    push i
return ans
```

## Writing The Solution

Some sanity checks before we write:

- Is `best` 64-bit, and is the key `best[j] + c · j` computed in 64 bits? Yes. With `c` up to `10^5` and `j` up to `10^5`, `c · j` alone reaches `10^10`, so even the multiplication must be done in 64 bits: in Java and C++ the reference keeps `c` as a `long`, so `c * dq[head]` is a 64-bit product.
- Does the front check use `< i − k`? Yes.
- Is the front check before reading the front, and is the deque allowed to be empty? Yes; for stall 1 it is empty, and `carry` is 0.
- Is `carry` at least 0? Yes, the `max(0, ...)` gives every stall the right to start fresh.
- Does `ans` start as "nothing yet", not 0? Yes; it starts at the smallest 64-bit value in C++, Java and C, and at `-Infinity` in JavaScript.
- Is the answer the max over all `best[i]`, not `best[n − 1]`? Yes; the walk may stop anywhere.
- Is `i` pushed **after** computing `best[i]`? Yes; `i` cannot be its own previous stall.

The references keep an **`int[]` deque with `head` and `tail`**, and compute the keys on the fly from `best[]` instead of storing them, which keeps the code close to the formula. In JavaScript the `best` array is a `Float64Array`: the keys stay below `2^53`, so they are exact.

A few language notes. In C, `c` is read with `%lld` into a `long long`, so `c * dq[head]` is a 64-bit product even though `dq[head]` is an `int`; if `c` were an `int`, the product would be computed in 32 bits and wrap before it is widened. Java has the same rule: `c` is a `long` parameter, and `c * dq[head]` is promoted to `long`. In Python, integers never overflow, so the reference reads the formula almost word for word; the only care there is speed, and `collections.deque` keeps every push and pop `O(1)`. The C++ reference uses `max(0LL, ...)`: writing `max(0, ...)` with a `long long` second argument does not compile, because `std::max` wants both arguments of the same type, which is a small compile-time hint that the values are 64-bit.

[[code-tabs]]

> **Note:** The order of the four steps matters. If you push `i` before reading the front, stall `i` can become its own previous stall. If you drop the old stalls after reading the front, a stall more than `k` back can be used. Write the steps in the order "drop, read, compute, push" every time you meet this pattern.

## Testing / Reflection

Let's watch the first sample: for each stall, the best way to arrive (or the fresh start), `best[i]`, and the best walk so far.

[[visual:mela-walk-dry-run]]

### What is the time complexity?

Each stall does `O(1)` work plus its share of pushes and pops, and every index is pushed once and popped at most once. So the time complexity is **`O(n)`**, against `O(n · k)` for the plain DP and `O(2^n)` for trying every choice.

```text
method                     n = 10^5, k = 5 * 10^4
every choice of stalls     2^100000 choices
plain DP                   about 3.75 * 10^9 steps
DP + monotonic deque       about 4 * 10^5 steps
```

### What is the space complexity?

`O(n)` for `best` and the deque. The deque never holds more than `k + 1` indices. We could even drop the `best` array: the deque only ever needs `best[j]` for indices still inside it, so storing the key next to each index in the deque would be enough, and the answer is a running maximum. That brings the extra memory down to `O(k)`. The references keep the full array because it makes the dry run easier to follow, and `10^5` numbers is tiny anyway.

A good way to read the dry run above: before each frame, cover the `carry` and guess it from the deque. At stall 4 the front is stall 2 with key 2, and `2 − 3 = -1`, so the guess is "start fresh". At stall 6 the front is stall 4 with key 8, and `8 − 5 = 3`. If your guesses match the frames, the key trick has clicked.

Here is the same DP with `k = 1` on `3 -1 3 -1 3` and `c = 1`, to see how it shrinks to a familiar recurrence:

```text
i  a[i]  best[i - 1] - c      carry  best[i]
0  3     -                    0      3
1  -1    3 - 1 = 2            2      1
2  3     1 - 1 = 0            0      3
3  -1    3 - 1 = 2            2      1
4  3     1 - 1 = 0            0      3
answer 3
```

With `k = 1` the window holds only the previous stall, so the deque holds at most one index, and the recurrence is "extend the walk from the previous stall if that is still worth something after the toll, otherwise start again". Here the toll eats the profit of every extension, so the best walk is a single stall with joy 3. With `c = 0` the same table gives `3, 2, 5, 4, 7` and the answer 7, the whole row.

### Interesting observations

- With `c = 0`, the key is just `best[j]`, and the problem becomes the plain "best of the last `k`" DP of the lesson's stone jumps, with free start and end. The cost `c` is what forces the key.
- The key trick works because the cost is **linear in the distance**. If walking cost `c · (i − j)^2`, the order of candidates would change with `i`, and a deque would no longer be enough (that needs other tools, from a later stage).
- With `k = 1`, the walk is a block of consecutive stalls, and `best[i] = a[i] + max(0, best[i − 1] − c)`: a running "best block ending here", the classic maximum-subarray recurrence with a toll per step.
- With `k = n`, the gap rule is gone, and the deque never drops anything at the front; it still saves time by keeping only the stalls with the best keys.
- The answer is at least `max(a)`, because every single stall is a walk. A quick check on any output.
- The key `best[j] + c · j` can be read as: the total of the best walk ending at `j`, plus a credit of `c` for every stall between the gate and `j`. A later stall `i` charges every candidate the same `c · i`, counted from the gate, so the credits make the comparison fair: a candidate closer to `i` has more credit, which is exactly the walking it saves.
- `best[i] ≥ a[i]` always, thanks to the `max(0, ...)`. If you print `best` while debugging and see a value below `a[i]`, the fresh-start option is missing.

### Common mistakes

- Leaving out the `max(0, ...)`: walks are forced to come from a bad past.
- Ordering the deque by `best[j]` instead of `best[j] + c · j`: wrong whenever `c > 0` and an older stall has a bigger total.
- Starting the answer at 0: a mela of only bad stalls must print the best (negative) single stall.
- Returning `best[n − 1]`: the walk does not have to end at the last stall.
- Using 32-bit integers: the total reaches `10^10` and the key `c · j` alone reaches `10^10`.
- Dropping the front with `≤ i − k` instead of `< i − k`: a stall exactly `k` back is allowed.
- Pushing stall `i` into the deque before computing `best[i]`: its key is not known yet, and in some codes it even becomes its own previous stall.
- Computing `c * j` with `c` and `j` both 32-bit: the product wraps before it reaches the 64-bit variable.
- Scanning the whole window for every stall: correct, but `O(n · k)`.

Before random testing, three checks on any output catch most slips:

- The answer is **at least `max(a)`**: every single stall is a walk. Below that, the fresh start or the "at least one stall" rule is broken.
- With `c = 0` and `k = n`, the answer is the sum of all positive joys if there is one, and `max(a)` otherwise: with free walking and no gap rule, Rinku visits exactly the good stalls.
- With `k = 1`, the answer is the best block of consecutive stalls with a toll `c` per step; a hand-run like the table above checks it.

**How the tests aim at the wrong solutions.** The **allneg** mode has only bad stalls, for the "answer from 0" bug. The **rare** mode has mostly bad stalls with rare big ones, so starting fresh matters, for the forced-chain bug. The **decay** mode puts a few huge stalls among small ones with a walking cost: an old stall with a big total is often a worse place to come from than a closer stall with a smaller total, for the "ordered by `best`" bug. The **max** and **allpos** modes with `c = 0` and `k = n` push the totals to `10^10`, for 32-bit overflow. Large `k` with `10^5` stalls makes the plain DP run out of time.

How sure can we be? A **stress test**: thousands of random melas of up to 12 stalls, joys from `-10` to `10`, every `k` from 1 to `n` and `c` from 0 to 4, comparing the deque DP with a brute force that tries all `2^n − 1` choices of stalls directly (not the plain DP, so that a wrong recurrence would be caught too). Every wrong solution above fails within the first few hundred melas.

### Edge cases our tests check

One stall, good and bad; one bad stall with the largest walking cost; two good neighbours; a walk that costs exactly what it gives; `10^5` stalls with `k = n` and `c = 0` (total about `5 · 10^9` to `10^10`); `k = 1` with the largest `c`; `k = 1` versus `k = 2` on the same stalls; a walk that costs more than it gives and one that is worth it; two bad stalls in a row that cannot be skipped; only bad stalls; all zero; an older stall with a bigger total that is the wrong one to come from; good stalls exactly `k` apart; large `k` where the plain DP runs out of time.

### Interview follow-ups

- "Print the stalls of the best walk." Store, for each `i`, the `j` it came from (or "fresh start"), and walk back from the best end.
- "The walk must start at the gate (stall 1) and end at the exit (stall `n`)." Then there is no fresh start: `best[0] = a[0]`, `best[i] = a[i] + max over the window` (no `max(0, ...)`), and the answer is `best[n − 1]`. That is the lesson's stone jumps with a walking cost.
- "Walking costs `c` per **step between visits**, not per stall of distance." Then the cost of a move from `j` to `i` is `c`, independent of the distance, and the key is simply `best[j]`.
- "Rinku may visit at most `m` stalls." Add a dimension: `best[i][t]` for walks with `t` stalls; each layer is one deque pass, `O(n · m)` in all.
- "Both a minimum gap `g` and a maximum gap `k`." The window becomes `i − k .. i − g`: push index `i − g` (instead of `i − 1`) when you reach `i`, a delayed push. The rest stays the same.
- "Some stalls are closed and cannot be visited, but can be walked past." Give them joy minus infinity in the DP (never chosen as an end), but keep them in the index count so the gaps and the walking stay right. In code, just skip the push and the answer update for a closed stall.
- "Several friends each want a walk, and no stall may be visited twice." That is a much harder problem (it needs flows or a smarter DP); a good answer in an interview is to say why the single-walk DP does not extend directly.
- "The cost grows like the square of the distance." The key trick fails; ask whether the costs have a special shape (then the next tool is a convex-hull optimisation, a later topic).

**Reflection links a new idea to an old one: the lesson's stone jumps took the best of the last k values with a deque, and a walking cost that grows with distance seems to break that, until the cost is split into a part that belongs to the old stall and a part that every candidate pays alike; then the deque works again on the fixed keys best[j] + c · j.**
