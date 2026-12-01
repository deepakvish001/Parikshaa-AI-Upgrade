## Problem

**Day `i` earns `p[i]`, which can be negative. Choose days in a row, at least `L` and at most `R` of them, so that their total is as large as possible. Print that total.**

```text
Input                 Output
7 2 3                 8
5 -8 6 2 -1 4 -3
```

Days 3 and 4 earn `6 + 2 = 8`. Days 3 to 6 would earn `6 + 2 - 1 + 4 = 11`, but that booking is 4 days long, and the committee allows at most 3. Among bookings of 2 or 3 days, 8 is the best.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, "best subarray sum" makes many people reach for Kadane's algorithm at once. Before you do, check the extra rules. A **minimum** length alone can be handled by Kadane-style tricks. A **maximum** length means old starts must be **forgotten**, and that is a sliding window.

Let's break the statement into its **key parts**:

- A **booking** is days `s..e` in a row.
- Its length `e - s + 1` must be **between `L` and `R`**, both included.
- Its value is the **sum** `p[s] + ... + p[e]`. Days can lose money.
- We want the **largest** value. It can be **negative**.
- Up to `100000` days, profits between `-100000` and `100000`. A total can reach `±10^10`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long bestStretch(const vector<long long>& p, int L, int R);  // largest total
```

### Questions about the input

- Can `L = R`? **Yes.** Then every booking has the same length, and we want the best window of that exact size.
- Can `L = 1` and `R = n`? **Yes.** Then any non-empty block of days is allowed: the classic best subarray.
- Can every day be a loss? **Yes.** The answer is then negative.
- Can the best booking contain a losing day? **Yes.** A small loss between two big profits is worth keeping.

### Questions about the output

- Is an empty booking allowed, with total 0? **No.** `L >= 1`. So the answer is never "0 by default".
- Does the answer fit in 32 bits? **No.** `100000` days of `100000` is `10^10`.

### Questions about the speed

- How many bookings are there? **About `n · (R - L + 1)`**, up to about `5 · 10^9`.
- Can we try every length for every end? **No.** That is the same `5 · 10^9`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
L = 2, R = 3, p = 5 -8 6 2 -1 4 -3   ->  8  (days 3-4)
```

**Why this example?** It is the first sample. The best block overall, days 3 to 6 with 11, is too long. So the upper limit really changes the answer, and a solution that ignores `R` prints 11.

```text
L = 1, R = 2, p = -5 -2 -7 -3   ->  -2  (day 2)
```

**Why this example?** It is the second sample. Every booking loses money. The answer is the smallest loss, `-2`. A solution that starts its best at 0, "nothing booked yet", prints 0, which is not a booking at all.

```text
L = 3, R = 5, p = -5 9 9 -5 -5   ->  13  (days 1-3 or days 2-4)
```

**Why this example?** The two good days alone, `9 + 9 = 18`, are only 2 days long. With `L = 3` we must take a losing day with them. A solution that lets in bookings of `L - 1` days prints 18.

### Prefix sums first

Let `pre[0] = 0` and `pre[i] = p[1] + ... + p[i]`. Then the booking `s..e` earns `pre[e] - pre[s - 1]`. Let's write `j = s - 1`, the index **just before** the booking. The booking is `j + 1 .. e`, its length is `e - j`, and:

```text
value(j, e) = pre[e] - pre[j]
L <= e - j <= R   means   e - R <= j <= e - L
```

For the first sample:

```text
day      -    1   2   3   4   5   6   7
p        -    5  -8   6   2  -1   4  -3
index    0    1   2   3   4   5   6   7
pre      0    5  -3   3   5   4   8   5
```

The booking of days 3 and 4 is `j = 2`, `e = 4`: `pre[4] - pre[2] = 5 - (-3) = 8`.

So for a fixed end `e`, the best booking ending at `e` uses the **smallest** `pre[j]` with `j` in `e - R .. e - L`.

Some observations:

- For a fixed `e`, we need `min(pre[e - R .. e - L])`, a minimum over a **window** of prefix sums.
- When `e` grows by one, the window `e - R .. e - L` slides right by one: `j = e - L` joins, `j = e - R - 1` leaves.
- So this is the lesson's **sliding window minimum**, run over the array `pre` instead of the input.
- Some ends have no window yet: for `e < L` no booking can end at `e`. And near the start, `e - R` is negative; we just clip it at 0.

### Brute force

The most direct idea: for every end `e`, try every allowed length.

```python
best = None
for e in range(1, n + 1):
    for length in range(L, R + 1):
        if length > e:
            break
        s = pre[e] - pre[e - length]
        if best is None or s > best:
            best = s
print(best)
```

It is correct, and it is our brute force for small tests. But it does `R - L + 1` steps for each end. With `L = 1` and `R = 50000`, that is about `100000 · 50000 = 5 · 10^9` steps. Too slow.

### A tempting shortcut that fails

There is a well-known trick for "best block of **at least** `L` days": keep one running minimum of `pre[j]` for `j <= e - L`, and answer `pre[e] - running minimum`.

```python
low = min(low, pre[e - L])
cand = pre[e] - low
```

It is fast, `O(n)`, and correct **when there is no upper limit**. Here it is wrong: the running minimum remembers every old start, even those more than `R` days back. On the first sample it uses `j = 2` for `e = 6` and gets `8 - (-3) = 11`, the 4-day booking that the committee does not allow. **Lesson: a running minimum can only grow its window. When the window must also forget old items, you need a deque.**

### Optimal

We keep a **deque of start indices `j`** whose `pre[j]` values **rise** from front to back. For each end `e` from `L` to `n`, in this order:

1. The newest allowed start is `j = e - L`. **Pop from the back** while `pre[back] >= pre[j]`, then **push `j`**.
2. **Drop the front** if it is `< e - R`: that start would make the booking longer than `R` days.
3. The front has the smallest `pre` in the window, so the best booking ending at `e` earns `cand = pre[e] - pre[front]`.
4. Keep the largest `cand` as `best`.

```python
def best_stretch(p, L, R):
    n = len(p)
    pre = [0] * (n + 1)
    for i in range(n):
        pre[i + 1] = pre[i] + p[i]
    dq = deque()
    best = None
    for e in range(L, n + 1):
        j = e - L
        while dq and pre[dq[-1]] >= pre[j]:
            dq.pop()
        dq.append(j)
        if dq[0] < e - R:
            dq.popleft()
        cand = pre[e] - pre[dq[0]]
        if best is None or cand > best:
            best = cand
    return best
```

Why is an `if` enough for the front? The window loses exactly one start per step, `e - R - 1`, and that start can only be at the front, because the deque's indices increase from front to back.

Why can the deque never be empty when we read it? We push `j = e - L` just before, and `e - L >= e - R` because `L <= R`, so it is never dropped in the same step.

Let's run it by hand on the first sample, from index 0, with `L = 2` and `R = 3`. The prefix sums are `0 5 -3 3 5 4 8 5`:

```text
e  new j  pre[j]  pops at back      deque      drop front?    cand
2  0      0       -                 [0]        no             pre[2]-pre[0] = -3
3  1      5       -                 [0, 1]     no             pre[3]-pre[0] = 3
4  2      -3      1, 0              [2]        no             pre[4]-pre[2] = 8
5  3      3       -                 [2, 3]     no             pre[5]-pre[2] = 7
6  4      5       -                 [2, 3, 4]  2 < 3: drop    pre[6]-pre[3] = 5
7  5      4       4 (5 >= 4)        [3, 5]     3 < 4: drop    pre[7]-pre[5] = 1
```

The best candidate is 8, at `e = 4` with `j = 2`: days 3 and 4. Look at row `e = 6`. Index 2 has the smallest prefix sum, `-3`, and it would give `8 - (-3) = 11`. But `2 < 6 - 3`, so the booking would be 4 days long, and index 2 is dropped. The deque forgets it, which a running minimum cannot do.

> **Note:** The deque runs over **prefix sums**, not over the profits themselves. The window is a range of **start positions**. This "window over prefix sums" is the step that turns a subarray problem into the sliding window minimum from the lesson.

Let's also run the second sample, where every day loses money, with `L = 1` and `R = 2`. The prefix sums are `0 -5 -7 -14 -17`:

```text
e  new j  pre[j]  pops at back      deque      drop front?    cand
1  0      0       -                 [0]        no             pre[1]-pre[0] = -5
2  1      -5      0                 [1]        no             pre[2]-pre[1] = -2
3  2      -7      1                 [2]        no             pre[3]-pre[2] = -7
4  3      -14     2                 [3]        no             pre[4]-pre[3] = -3
```

The prefix sums keep falling, so each new start pops the old one, and the deque always holds one index: the latest start, which means a one-day booking. That is right: when every day loses money, the shortest allowed booking is best, and here that is one day. The best candidate is `-2`, day 2 alone.

### Wrong turns

A first wrong turn is the running minimum with no upper limit, shown above. On the first sample it prints 11. **Lesson: read every limit in the statement. A maximum length means "forget old starts", and forgetting is what the deque is for.**

A second wrong turn is to start `best` at 0. It feels safe, "at worst we earn nothing", but an empty booking is not allowed. On the second sample, every booking loses money and the answer is `-2`; a `best` that starts at 0 prints 0. **Lesson: start a maximum at the first real candidate, or at the smallest possible value, never at a value that is not an answer.**

A third wrong turn is an off-by-one in the newest start. Pushing `j = e - L + 1` lets in bookings of `L - 1` days. On `-5 9 9 -5 -5` with `L = 3` it accepts the 2-day booking `9 9` and prints 18 instead of 13. With `L = 1` it even accepts an empty booking with total 0. **Lesson: turn the length rule into an index range on paper, `e - R <= j <= e - L`, and check it with the smallest case, `L = 1`.**

A fourth wrong turn is `int` sums in Java or C++. A long good season of `100000` days at up to `100000` a day passes `2147483647` long before the end. **Lesson: prefix sums grow with `n`; give them 64 bits.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `pre` have `n + 1` entries with `pre[0] = 0`? Yes.
- Does the loop over `e` start at `L`? Yes: no booking ends before day `L`.
- Is the newest start `j = e - L`, pushed **before** reading the front? Yes. Here the new item belongs to the window it is pushed for.
- Is the front dropped when it is `< e - R`? Yes, so a gap of exactly `R` stays allowed.
- Does `best` start at the first candidate, or at the smallest 64-bit value? Yes.
- Are `pre`, `cand` and `best` 64-bit? Yes.

A few notes on the languages:

- **C++**: `vector<long long>` for `pre`, `deque<int>` for the starts, `LLONG_MIN` as the first `best`.
- **Java**: `long[]` for `pre`, an `int[]` deque with `head` and `tail`, `Long.MIN_VALUE` as the first `best`.
- **Python**: no overflow; `best = None` until the first candidate.
- **C**: `long long` and `LLONG_MIN` from `limits.h`.
- **JavaScript**: sums stay within `±10^10`, far below `2^53`, so plain numbers are exact.

[[code-tabs]]

The code is two short loops: one for the prefix sums, one for the sliding window minimum over them.

## Testing / Reflection

Let's watch the code on the first sample, step by step: for each end, one new start joins the deque, a start that is too far back leaves, and the front gives the best booking that ends there.

[[visual:chaat-stall-dry-run]]

### What is the time complexity?

Building `pre` is `O(n)`. In the main loop every start index is pushed once and popped at most once. So the time complexity is **O(n)**.

| version | work per end | worst test |
|---|---|---|
| every end, every length | `O(R - L + 1)` | about `5 · 10^9` steps |
| running minimum (no upper limit) | `O(1)` | fast but wrong |
| deque over prefix sums | amortized `O(1)` | about `2 · 10^5` pushes and pops |

Let's count the anti test. It has `n = 100000`, `L = 1`, `R = 50000`. The brute force tries up to `50000` lengths for each end: for the last `50000` ends that is `50000 · 50000 = 2.5 · 10^9`, and the first ends add about half as much again, close to `3.75 · 10^9` additions and comparisons. The deque does at most `100000` pushes and `100000` pops.

### What is the space complexity?

`pre` has `n + 1` entries and the deque holds at most `R - L + 1` indices: **O(n)**.

### Why the front is the best start

At the moment we read the front for end `e`, the deque holds the starts `j` in `e - R .. e - L` that are not "beaten" by a later start with `pre <= pre[j]`. A beaten start can never be the smallest, because the start that beats it is in the window too, and stays longer. Among the starts that remain, `pre` rises from front to back, so the front is the smallest. Every step keeps this true: the back pops remove exactly the starts that the new one beats, and the front drop removes the one start that left the window.

### Two windows to keep apart

There are two different windows in this problem, and mixing them up causes most bugs:

- The **booking** is a window of **days**, `j + 1 .. e`, with length between `L` and `R`.
- The **deque** is a window of **start indices**, `e - R .. e - L`, with size `R - L + 1`.

When `L = R`, the deque's window has size 1, and the deque holds exactly one index: the answer is just "the best window of `L` days". When `L = 1` and `R = n`, the deque's window grows from the left forever and never drops anything, and the solution becomes the classic "price minus the lowest price so far" scan. Our general code covers both without a special case.

### Push before read, or read before push?

In the night-watch problem of this chapter, the new value is pushed **after** it is computed, because the window for night `i` is made of nights **before** `i`. Here the new start `j = e - L` is pushed **before** we read the front, because it is already allowed for the end `e`. The rule is the same in both: **push an item as soon as it belongs to the window you are about to read, and not earlier.** Before you write the loop, say which items are in the window for the current step. Then the order of the lines follows by itself.

### Reading the code once more

Read the main loop as four sentences. "One more start becomes allowed: the starts behind it with a bigger or equal prefix sum are useless now." "The oldest start may now be too far back." "The front is the best partner for this end." "Remember the best booking so far." The first two sentences are the lesson's sliding window minimum, word for word. The last two are the prefix-sum idea. Once you see the two parts, the code has nothing surprising in it.

### Interesting observations

- The answer is `max over e of (pre[e] - min of a window of pre)`. This "subtract the best of a sliding window" shape appears in many problems: best trade within `k` days, best subarray of bounded length, and DP steps like the one in the night-watch problem.
- If all profits are positive, the best booking is always `R` days long: more days only add. The upper limit then decides everything, which is why our "longrun" tests have a long good season with losses around it.
- If all profits are negative, the best booking is always `L` days long: each extra day only subtracts.
- The answer does not change if we add the same number to every prefix sum, because each candidate is a difference of two of them. That is why `pre[0] = 0` is only a convenience: any starting value would work.
- Every candidate is a real booking, so the largest candidate is always a real answer. We never print a total that no booking can reach, which is exactly what the `best = 0` bug does.
- The deque's values `pre[j]` rise from front to back. The prefix sums themselves can go up and down in any way.

### How to test your own code

Before you submit, try these small cases by hand:

- `7 2 3` with `5 -8 6 2 -1 4 -3`: must print `8`. Ignoring `R` gives 11.
- `4 1 2` with `-5 -2 -7 -3`: must print `-2`. A `best` from 0 gives 0.
- `5 3 5` with `-5 9 9 -5 -5`: must print `13`. Allowing `L - 1` days gives 18.
- `6 1 2` with `4 4 4 4 4 4`: must print `8`.
- `3 1 3` with `0 -1 0`: must print `0`. Here 0 is a real answer.

Then compare with the brute force on a few hundred random tests with `n` up to 15, profits from `-10` to `10`, and all choices of `L <= R`. Small profits matter: they make many equal prefix sums, and equal values are where `>=` against `>` in the back pop could matter. Here both are correct, because two starts with the same prefix sum give the same total, and the later one stays in the window longer. Still, a stress test is the quickest way to be sure of claims like that.

### How our anti tests are built

Random profits make most good bookings short, so even a slow program can look fine on them. Our anti tests are chosen to hurt each wrong idea. A test with `L = 1` and `R = 50000` makes the brute force try fifty thousand lengths for most ends. A test where every day loses money catches a `best` that starts at 0. A test with a long good season, longer than `R` and surrounded by deep losses, makes the running minimum without an upper limit print a booking that is far too long. A test with profits near `100000` on almost every day pushes the prefix sums past `2^31`.

### A quick check with L = R

Take `5 2 2` with `1 2 3 4 5`. Every booking is exactly 2 days, so the answer is the best pair of neighbours, `4 + 5 = 9`. In the code, the window of starts `e - 2 .. e - 2` has one index, so each step pushes `j = e - 2`, and the old front `e - 3` is dropped at once. The candidates are `3, 5, 7, 9`. If your code prints something else here, the bug is in the window bounds, not in the deque, because a window of size 1 leaves the deque nothing to decide. Small checks like this split a bug into "the index range is wrong" or "the deque logic is wrong", and that halves the search.

### Where this shows up for real

Bookings with a minimum and a maximum length are common: a hall that must be booked for at least 2 and at most 7 days, a machine lease of 3 to 12 months, a festival stall rented for a short season. Investors look for the best period of between one and six months in a price history. Engineers look for the window of between 10 and 60 seconds with the highest total signal from a sensor. Each time, prefix sums turn "a block of days" into "two indices", and the sliding window minimum picks the best partner. Once you know the pattern, you will spot it in problems that do not mention windows at all, only "at least" and "at most".

### Common mistakes

Almost every mistake here is in the bounds, not in the deque. Write the index range `e - R <= j <= e - L` at the top of your code as a comment, and check every line against it.

- Using the "at least `L`" trick and forgetting the upper limit.
- Starting `best` at 0 when every booking loses money.
- Pushing `e - L + 1` instead of `e - L`, which allows `L - 1` days.
- Dropping the front with `<= e - R`, which forbids exactly `R` days.
- Looping `e` from 1 and reading a window that has not started yet.
- `int` prefix sums.
- Running the deque over `p` instead of over `pre`.
- Clipping `e - R` at 0 by hand and then also dropping index 0 by mistake: let the front check do the work.

### Edge cases our tests check

One day with a profit and with a loss, `L = R`, `L = R = n`, `L = 1` with `R = 1` and with `R = n`, all losses, all zeros, a long good season longer than `R`, two good days that are too short alone, a small loss worth keeping inside a booking, totals of `±10^10`, and anti tests where trying every length takes billions of steps.

### Interview follow-ups

- "The committee wants to warn about the **worst** booking between `L` and `R` days." Flip the roles: for each end, subtract the **largest** prefix sum in the window, so keep a deque with falling `pre[j]`, and take the smallest candidate. Or simply negate every profit and run the same code.
- "Also print the days of the best booking." Store the `j` of the best candidate: the booking is `j + 1 .. e`.
- "Maximise the **average** profit instead of the total." That is a harder problem: binary search on the answer `x`, subtract `x` from every day, and ask "is there a booking with total `>= 0`?" Each check is this exact problem.
- "Two bookings that do not overlap, each between `L` and `R` days." Compute the best booking ending at or before each day from the left and starting at or after each day from the right, then combine.
- "Answer many questions: for each pair `(L, R)` in a list, print the best total." Each question costs `O(n)` with this method, so `q` questions cost `O(q · n)`. That is fine for a few hundred questions on `100000` days. For far more questions you need a different idea, and saying where your solution stops being enough is a good answer in itself.
- "The committee adds a rule: the booking cannot include day `x`." Split the days into the part before `x` and the part after `x`, and solve each.

**Reflection: prefix sums turn a block of days into a pair of indices, the length limits turn into a window of allowed starts, and the best start is a sliding window minimum over the prefix sums. A running minimum can only remember; the deque can also forget.**
