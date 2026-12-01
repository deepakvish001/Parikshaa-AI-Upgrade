## Problem

**`n` stops stand on a ring, and stop `i` earns `a_i` rupees (maybe negative). Choose a stretch of `1` to `k` stops in a row, going clockwise, possibly past stop `n` into stop `1`. Print the biggest total such a stretch can earn.**

```text
Input          Output
6 3            7
3 -5 2 2 -4 4
```

The best stretch is stop 6 and then stop 1: 4 + 3 = 7. It crosses the end of the list, which is allowed because the road is a ring.

## Understand The Problem

This is a revision problem. It talks about a chai cart and a ring road, not about prefix sums or deques. Let's read slowly and find the ideas hiding inside it before we write any code.

Let's break the statement into its **key parts**:

- The stops form a **ring**: after stop `n` comes stop `1`.
- A stretch is a run of stops **in a row**, clockwise, with **no gaps**.
- Its length is **at least 1** and **at most `k`**, and `k ≤ n`, so no stop is used twice.
- Earnings can be **negative**. Adding a stop can make the total smaller.
- We print **one number**: the biggest total.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long bestStretch(const vector<int>& a, int k) {
    // return the biggest total of 1..k stops in a row around the ring
}
```

We don't know the body yet. But we know the input, the output and their types.

### Questions about the input

- Can `k` be 1? **Yes.** Then the answer is the best single stop.
- Can `k` be `n`? **Yes.** Then even the whole ring is allowed.
- Can every earning be negative? **Yes.** Raju still works one stop.
- Can an earning be 0? **Yes.**
- Is stop 1 special for Raju? **No.** It is only where the diary begins. A stretch may start anywhere, and the list could be rotated without changing the answer.

### Questions about the numbers

- How big can a total be? **`10^5` stops times `10^5` rupees `= 10^{10}`.** That does not fit in a 32-bit `int`.
- How big do prefix sums get? On the doubled line, about **`2 · 10^{10}`**, and as low as `-2 · 10^{10}`. 64 bits again.
- Can the answer be negative? **Yes**, when every stop loses money.

### Questions about the output

- One number? **Yes**, the best total. We never print the stretch itself.

> **Note:** Two quiet traps live in the numbers. First, "at least one stop" means the answer must **not** start at 0, or an all-negative ring prints 0, the earnings of an empty stretch. Start it at minus infinity, or at the first real total. Second, every sum, including the prefix sums, must be 64-bit.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Three ideas will fit together here. Let's find them one by one.

**Observation 1: the ring can be cut open.** A stretch that wraps, like stop 6 then stop 1, is awkward because it runs off the end of the list. Write the list twice, one copy after the other: `3 -5 2 2 -4 4 3 -5 2 2 -4 4`. Now "stop 6 then stop 1" is a plain stretch at positions 5 and 6 of this long line. Every stretch of the ring with at most `k ≤ n` stops is a plain stretch of the long line that starts in the first copy.

**Observation 2: a stretch sum is a difference of two prefix sums.** Let `P[j]` be the sum of the first `j` numbers of the long line, with `P[0] = 0`. The stretch from position `s` to position `j - 1` earns `P[j] - P[s]`. Its length is `j - s`.

**Observation 3: for a fixed end, we want the smallest prefix sum in a window.** Fix the end `j`. The length must be between 1 and `k`, so `s` must be between `j - k` and `j - 1`. To make `P[j] - P[s]` as big as possible, we want the **smallest** `P[s]` in that range. As `j` moves right by one, the range of `s` also moves right by one. That is a **sliding window minimum**, the job of the monotonic deque.

Let's look at three examples before we look for speed.

```text
n = 6, k = 3, a = 3 -5 2 2 -4 4   ->  7
```

**Why this example?** It is our first sample. The best stretch wraps around: stop 6 then stop 1, 4 + 3 = 7. Inside the list, the best is only 2 + 2 = 4. Any solution that forgets the ring prints 4.

```text
n = 4, k = 2, a = -3 -1 -4 -2   ->  -1
```

**Why this example?** It is our second sample. Every stop loses money. Raju must work at least one stop, so the answer is the least bad stop, -1. A solution that starts its answer at 0 prints 0, which is what an empty stretch would earn.

```text
n = 4, k = 2, a = 1 1 1 1   ->  2
```

**Why this example?** Longer is better here, so the limit `k` really bites. The best is exactly 2 stops: 2. A window that is one too wide lets 3 stops in and prints 3. This is one of our edge tests.

### Brute force

The first idea is to try every start and every length:

```python
best = None
for start in range(n):
    total = 0
    for length in range(1, k + 1):
        total += a[(start + length - 1) % n]
        if best is None or total > best:
            best = total
```

It is correct, and it is our `brute.py`. The `% n` takes care of the ring. Adding one stop at a time keeps each step `O(1)`, but there are `n · k` steps. For `n = 10^5` and `k = 5 · 10^4` that is `5 · 10^9`, far too many for one second. Our anti tests have exactly such sizes.

Two other ideas look tempting, and both fail:

- **Kadane's algorithm** finds the best stretch of any length in `O(n)`, and there is a known trick for rings: the best wrapping stretch is the total minus the worst inside stretch. But neither part respects the limit of `k` stops. A long run of small positive numbers breaks both.
- **A plain sliding window of exactly `k` stops** is fast, but the best stretch may be shorter than `k`, for example when the stops next to a good one are negative.

**Lesson: "at most `k`" with negative numbers needs a window over the possible starts, not one fixed window and not an unlimited stretch.**

### Optimal

We combine the three observations: double the ring, take prefix sums, and keep a sliding window minimum of the prefix sums with a monotonic deque.

#### How long must the line be?

A stretch starts at a position `s` from `0` to `n - 1` (one start per stop) and has at most `k` stops. So it ends before position `n - 1 + k`. We only need the first `m = n + k - 1` numbers of the doubled line, and ends `j` from `1` to `m`. The extra starts in the second copy are harmless: a stretch that starts at position `n + t` is the same as the one starting at `t`, so it never gives a total that is not allowed.

#### The deque

The deque holds **start positions** `s`, oldest at the front and newest at the back, and their prefix sums **grow** from front to back. So the front always holds the smallest prefix sum among the starts we still keep. For each end `j`:

1. **A new start becomes possible:** `s = j - 1`. Before we add it at the back, pop every back entry with `P[back] >= P[j - 1]`. Those starts are older **and** not smaller, so `j - 1` is at least as good for every future end, and it will stay in the window longer. They can never be the best again.
2. **An old start becomes too far:** if the front is older than `j - k`, the stretch from it to `j - 1` would have more than `k` stops. Drop it.
3. **The best stretch ending here** earns `P[j] - P[front]`. Compare it with the best so far.

```python
for j in range(1, m + 1):
    while window and pre[window[-1]] >= pre[j - 1]:
        window.pop()
    window.append(j - 1)
    while window[0] < j - k:
        window.popleft()
    gain = pre[j] - pre[window[0]]
    if best is None or gain > best:
        best = gain
```

Two small points are worth a look. The new start `j - 1` is pushed **before** we read the front, so a stretch of exactly one stop (from `j - 1` to `j - 1`) is always possible, and the window is never empty when we read it. And `best` starts as "nothing yet", not as 0, so a ring of losses gives the least bad stop.

#### Hand run from index 0

Let's run the first sample. The doubled line, from index 0, is `3 -5 2 2 -4 4 3 -5` (`m = 6 + 3 - 1 = 8` numbers), and the prefix sums are:

```text
index:  0   1   2   3   4   5   6   7   8
P:      0   3  -2   0   2  -2   2   5   0
```

Now the ends `j = 1..8`, with `k = 3`. The deque is written front to back, as start positions.

```text
j = 1: add start 0                       deque [0]       gain P1 - P0 = 3 - 0 = 3      best 3
j = 2: add start 1 (P=3 > 0)             deque [0, 1]    gain P2 - P0 = -2 - 0 = -2    best 3
j = 3: add start 2 (P=-2): pop 1, pop 0  deque [2]       gain P3 - P2 = 0 + 2 = 2      best 3
j = 4: add start 3 (P=0)                 deque [2, 3]    gain P4 - P2 = 2 + 2 = 4      best 4
j = 5: add start 4 (P=2)                 deque [2, 3, 4] gain P5 - P2 = -2 + 2 = 0     best 4
j = 6: add start 5 (P=-2): pop 4, 3, 2   deque [5]       gain P6 - P5 = 2 + 2 = 4      best 4
j = 7: add start 6 (P=2)                 deque [5, 6]    gain P7 - P5 = 5 + 2 = 7      best 7
j = 8: add start 7 (P=5)                 deque [5, 6, 7] gain P8 - P5 = 0 + 2 = 2      best 7
```

The answer is 7, as expected. It came at `j = 7` with start 5: positions 5 and 6 of the long line, which are stop 6 and stop 1. At `j = 6` the start 2 was popped although it had the same prefix sum as start 5 (`-2`): the newer one is just as good and lives longer, so the `>=` in the pop is right.

In this run no start ever got too old, because a smaller prefix sum always came in time and pushed the old ones out from the back. The third example shows the front drop.

#### Hand run with a front drop

`a = 1 1 1 1`, `k = 2`, so `m = 5`, the line is `1 1 1 1 1`, and `P = 0 1 2 3 4 5`.

```text
j = 1: deque [0]                    gain 1 - 0 = 1   best 1
j = 2: deque [0, 1]                 gain 2 - 0 = 2   best 2
j = 3: deque [0, 1, 2], 0 < 3 - 2: drop 0, deque [1, 2]   gain 3 - 1 = 2   best 2
j = 4: deque [1, 2, 3], drop 1      gain 4 - 2 = 2   best 2
j = 5: deque [2, 3, 4], drop 2      gain 5 - 3 = 2   best 2
```

The prefix sums only grow, so nothing is ever popped from the back, and the window limit is what keeps each stretch at 2 stops. Without the drop the answer would grow to 5, the whole ring and more.

#### Hand run on the second sample

`a = -3 -1 -4 -2`, `k = 2`: the line is `-3 -1 -4 -2 -3`, `P = 0 -3 -4 -8 -10 -13`. The prefix sums only fall, so every new start pops the one before it, and the deque always holds just the newest start. Each gain is a single stop: -3, -1, -4, -2, -3. The best is -1. With falling prefix sums the best stretch is always one stop long, which matches the story: when every stop loses, work as few as possible.

#### Why the back pop never throws away the answer

The back pop removes starts for good, so we must be sure that none of them could ever be the best start later. Take a start `t` that is popped when the new start `j - 1` arrives. Then `t < j - 1` and `P[t] >= P[j - 1]`.

- For every later end `j'`, the start `j - 1` is still inside the window whenever `t` is, because `j - 1` is newer: the window drops old starts first.
- And for that end, `P[j'] - P[j - 1] >= P[j'] - P[t]`, because `P[j - 1]` is not bigger.

So `j - 1` is at least as good as `t` for every end where `t` is still allowed, and it stays allowed longer. Throwing `t` away loses nothing. This is the same "a newer and better item hides an older one" reasoning as in the monotonic stack: the old item can never be the answer again, so it may leave at once.

The front drop is simpler: a start older than `j - k` is too far for the end `j`, and the ends only move right, so it is too far for every later end too.

#### A tiny ring by hand, with the wrap

Take `n = 5`, `k = 2`, `a = 5 -1 -1 -1 5`. The best stretch is stop 5 then stop 1, 5 + 5 = 10, and it wraps. Let's check the method finds it. The line has `m = 5 + 2 - 1 = 6` numbers, `5 -1 -1 -1 5 5`, and the prefix sums are:

```text
index:  0   1   2   3   4   5   6
P:      0   5   4   3   2   7  12
```

At `j = 6` the allowed starts are `4` and `5` (`j - k = 4`). Their prefix sums are `2` and `7`, so the front of the deque is start 4, and the gain is `P6 - P4 = 12 - 2 = 10`. Positions 4 and 5 of the line are stop 5 and stop 1. Every other end gives at most 5. The answer is 10. Without the doubled part, the line would stop at index 5 and the best would be 5.

#### Why double, and not just think in `% n`?

We do use `% n`: the doubled line is never stored as a second array of earnings, only read through `a[i % n]` while building the prefix sums. What matters is that the **prefix sums** run over a line longer than the ring. Then a wrapping stretch is still a difference `P[j] - P[s]` with `s < j`, and all the window logic works without any special case. Trying to handle the wrap inside the window logic instead (for example "if the start is after the end, add the total of the ring") is possible, but every extra case is a new place for an off-by-one. Cutting the ring open first keeps the hard part, the deque, exactly as it was in its own chapter.

#### When longer is worse

The limit `k` is an upper bound, not a target. Take `n = k = 6` and `a = 2 -3 2 -3 2 -3`. Every stretch of two or more stops contains a `-3` next to a `2`, so it earns at most `2 - 3 + 2 = 1`. The best is a single stop: 2. The method finds it without any special care: at an end just after a `2`, the newest start (the `2` itself) has the smallest prefix sum among the allowed starts, because each earlier pair `2 -3` pushed the prefix sum down by 1. So the deque's front is that newest start, and the gain is the single stop. A solution that always takes exactly `k` stops prints `-3`; one that takes the whole ring prints `-3` too. This is one of our edge tests.

#### Wrong turns worth seeing

**Wrong turn 1: forgetting the ring.** Running the deque on the `n` numbers only misses every wrapping stretch. The first sample gives 4. **Lesson: "after the last comes the first" means doubling the array (or using `% n` everywhere).**

**Wrong turn 2: the empty stretch.** Starting `best` at 0 is a habit from problems where taking nothing is allowed. Here it is not, and the second sample prints 0. **Lesson: read "at least one" as a rule about the starting value of the answer.**

**Wrong turn 3: `int` prefix sums.** The deque compares prefix sums, and on the doubled line they reach `2 · 10^{10}`. In `int` they wrap, the deque's order breaks, and even the subtraction overflows. **Lesson: the sizes of helper arrays count too, not only the answer.**

**Wrong turn 4: a window one too wide.** Dropping the front only when it is older than `j - k - 1` allows `k + 1` stops. On `1 1 1 1` with `k = 2` that prints 3. **Lesson: check the window bounds on a case where the limit is the only thing that stops the stretch.**

**Wrong turn 5: every start.** Correct, and `O(n · k)`. **Lesson: when the work for each end overlaps with the work for the previous end, a sliding structure can share it.**

#### Why is it `O(n + k)`?

Each of the `m = n + k - 1` starts enters the deque once and leaves it at most once, from the back (a pop) or from the front (a drop). Every turn of either `while` loop removes one start. So the loops run at most `2m` times in all, and the whole pass is `O(n + k)`, which is `O(n)` since `k ≤ n`. This is the cost check of the revision lesson again: a `while` inside a `for` is linear when each item is removed at most once.

#### Hearing the signals

- "After stop `n` comes stop `1`": a **ring**. Double the array.
- "Stops in a row", "the total of a stretch": **prefix sums** turn each stretch into a difference.
- "At most `k`" for a running end: a **sliding window**. We need its minimum, and the window moves one step at a time: a **monotonic deque**.
- "Can be negative" and "at least one": the starting value of the answer matters.

Why a deque and not a stack? The window loses its **oldest** starts at the front and gains new ones at the back. A stack can only work at one end; a queue cannot pop the back. The deque does both.

> **Note:** A min-heap of `(P[s], s)` would also work: push each start, and while the top is older than `j - k`, pop it. That is `O(n log n)` and passes. The deque is shorter and linear, and its order (prefix sums growing from front to back) is exactly the order of the window-maximum problems of the monotonic deque chapter, turned upside down.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are the prefix sums 64-bit, over `m = n + k - 1` numbers taken with `i % n`? Yes.
- Is the new start `j - 1` pushed before the front is read, so a one-stop stretch is always there? Yes.
- Does the back pop use `>=`, so the newer of two equal prefix sums stays? Yes.
- Is the front dropped while it is older than `j - k`, so the stretch has at most `k` stops? Yes.
- Does `best` start below every possible total, not at 0? Yes.
- For `n = k = 1`, the line has one number, `j = 1` gives that number, and it is printed even when negative? Yes.

[[code-tabs]]

The C, Java and JavaScript references keep the deque as an array with a `head` and a `tail` index. Each start is written once at the tail; the head only moves forward. This is the circular-buffer idea of the queue chapter, without the circle, because at most `m` starts ever enter.

## Testing / Reflection

Let's watch the code on the first sample. For each end on the doubled line, the deque gives the best start, and we see the gain and every time it beats the best so far: 3, then 4, then 7.

[[visual:chai-dry-run]]

### What is the time complexity?

Building the prefix sums is `O(n + k)`, and the deque pass is `O(n + k)` because each start is pushed and removed at most once. So the time complexity is `O(n + k)`, which is `O(n)`. The brute force is `O(n · k)`.

### What is the space complexity?

`O(n + k)` for the prefix sums and the deque.

### Interesting observations

- Doubling turns a ring into a line, and the limit `k ≤ n` makes sure that a stretch never meets itself.
- The answer does not change if the list is rotated. That is a cheap self-test: rotate a random small ring and check that your program prints the same number.
- Prefix sums turn "the best stretch ending at `j`" into "the smallest prefix sum in a window", a question about single values.
- The deque here keeps a **minimum**, so its values grow from front to back. For a window maximum they would fall. The code is the same except for one comparison.
- When the prefix sums only fall (every stop negative), the deque holds one start, and every stretch is one stop. When they only rise (every stop positive), nothing is ever popped from the back and only the window limit works. Our tests have both.

### Common mistakes

- Forgetting the wrap, or doubling the array but stopping the ends at `n`.
- Starting the answer at 0.
- `int` prefix sums.
- Off-by-one in the window: `k + 1` stops, or `k - 1`.
- Reading the front before pushing the new start, so the deque can be empty.
- Trying every start.

### Edge cases our tests check

One stop, earning or losing; `k = 1` and `k = n`; all stops negative; all equal; the best stretch that wraps from the last stop to the first; a case where `k + 1` stops would be better; a whole ring with alternating signs, where the best is one stop; rings of `10^5` stops with totals near `10^{10}`; and big `k`, where trying every start runs out of time.

### Interview follow-ups

- "Also print where the best stretch starts and how long it is." Keep the start from the front of the deque whenever `best` improves; the length is `j - front`.
- "At least `L` stops and at most `k`." Then the new start to add at step `j` is `j - L`, not `j - 1`; the rest is the same.
- "No limit on the length, but still a ring." Then `k = n`, and the same code works. The Kadane trick (total minus the worst inside stretch) also works, if you handle the all-negative case.
- "Each stop may be worked at most once, but Raju may work two separate stretches." That needs a small DP over the line on top of the window idea; it is a good next exercise.
- "Two carts start from the same stop and go opposite ways." Then the clockwise and the anticlockwise stretches are both runs of the ring; run the same pass on the reversed list as well, and combine as the story asks.
- "The earnings change every evening, and the question is asked each evening." Then the prefix sums change too; a segment tree storing sums and best prefixes and suffixes answers each evening in `O(log n)` per change.

**Reflection: this problem joined three tools of the revision. Doubling cut the ring open, prefix sums turned each stretch into a difference, and a monotonic deque kept the smallest prefix sum of a sliding window of starts, so every end was answered in `O(1)` amortized time.**
