## Problem

**Announcements come with gaps `g[i]` (seconds since the previous one) and loudness `v[i]`. Announcement `i` happens at time `t[i] = g[1] + ... + g[i]`. For every `i`, print the largest `v[j]` with `j ≤ i` and `t[i] − t[j] ≤ w`. There can be `10^5` announcements, and `w` can be as large as `10^7`.**

```text
Input                       Output
7 4                         60
0 1 2 2 0 4 6               90
60 90 50 70 40 45 30        90
                            90
                            90
                            70
                            30
```

The times are 0, 1, 3, 5, 5, 9 and 15. The 90 at time 1 stays on screen until time 5, when it is exactly 4 seconds old. At time 15, every earlier announcement is more than 4 seconds old, so only the 30 itself is left. The 50 at time 3 is never on screen at all: a louder announcement is always close by.

## Understand The Problem

Let's not jump to code. In window problems, most bugs come from a fuzzy idea of which elements are inside the window, so let's make that exact first.

> **Note:** In an interview, always ask "is the window a number of items or a span of time?" and "is the edge included?". A window of the last 4 items and a window of the last 4 seconds look alike on paper but need different code.

Let's break the statement into its **key parts**:

- The input gives **gaps**, not times. The time of announcement `i` is a **running sum** of the gaps.
- Gaps can be **0**: several announcements can share the same second.
- The window of announcement `i` is a span of **time**: from `t[i] − w` to `t[i]`, **both ends included**.
- Announcement `i` is always in its own window, so the answer is never empty.
- We print **one number per announcement**: the largest loudness in its window.

Before any logic, let's write the shape of the function we will fill in:

```python
def loudest_recent(g, v, w):
    # g[i]: seconds since the previous announcement (the first: since time 0)
    # v[i]: loudness of announcement i
    # return: a list; item i is the largest v[j] with j <= i and t[i] - t[j] <= w
    ...
```

### Questions about the input

- How many announcements? **From 1 to `10^5`.**
- How big are the gaps? **From 0 to 50 seconds.** So all times stay below `5 · 10^6`, and they never go down.
- How big is `w`? **From 0 to `10^7`.** With `w = 0` only the same second counts; with a huge `w` every earlier announcement counts.
- How loud? **From 1 to 120 decibels.** Values repeat a lot.

### Questions about the method

- May we, for each announcement, look back at every announcement in its window? **Correct, but slow.** When `w` covers everything, that is `1 + 2 + ... + n`, about `5 · 10^9` looks for `n = 10^5`.
- Do the windows move only forward? **Yes.** Times never go down, so `t[i] − w` never goes down either. Once an announcement leaves the window of some `i`, it is out of every later window too. This is the property that makes a deque work.
- Is the window size fixed? **No.** It holds as many announcements as fall in `w` seconds: none extra after a quiet hour, hundreds during a busy minute.

### Questions about the output

- How many numbers? **`n`, one per line.**
- What range? **1 to 120.** No overflow anywhere: times fit easily in 32 bits too, but we keep them in 64-bit integers in C++, Java and C anyway, which costs nothing.

### From gaps to times

The monitor stores gaps because they are small numbers, but every rule in the statement talks about times. So the very first step is a **prefix sum**: `t[0] = g[0]`, and `t[i] = t[i − 1] + g[i]`. For the first sample:

```text
g:  0  1  2  2  0  4  6
t:  0  1  3  5  5  9  15
```

From now on we only use `t`. Two facts about `t` matter later. First, `t` **never decreases**, because no gap is negative. Second, equal neighbours in `t` (here the two 5s) are announcements in the same second; the difference between them is 0, so they are always in each other's window.

Why not ask for the times directly? It is a real design choice in loggers: gaps are short to store and easy to send. For us, it is one extra line of code and one extra chance to get an off-by-one, so it is worth a careful look. A quick check: the last time must equal the sum of all gaps. For the first sample, `0 + 1 + 2 + 2 + 0 + 4 + 6 = 15`, and indeed `t[6] = 15`.

## Coming Up With The Solution

Let's look at a few examples first.

```text
w = 0, gaps 1 1, loudness 5 9
times 1, 2
answers: 5 (alone), 9 (alone)
```

**Why this example?** With `w = 0` and different times, each window has exactly one announcement. It checks that "`t[i] − t[j] ≤ w`" with `w = 0` keeps the announcement itself.

```text
w = 5, gaps 0 5 5 5 5 5, loudness 60 50 40 30 20 10
times 0 5 10 15 20 25
answers: 60 60 50 40 30 20
```

**Why this example?** Every gap is exactly `w`. So each announcement still sees the one just before it, which is exactly `w` seconds old, and nothing older. If you test with `<` instead of `≤`, every answer from the second one on changes.

```text
w = 3, gaps 0 0 0 0 10 0, loudness 100 90 80 70 1 2
times 0 0 0 0 10 10
answers: 100 100 100 100 1 2
```

**Why this example?** After the gap of 10 seconds, the four announcements at time 0 all leave the window **in the same step**. Code that removes at most one old item per step (as in a window of a fixed number of items) would still show 90.

```text
w = 4, times 0 1 3 5 5 9 15, loudness 60 90 50 70 40 45 30
answers: 60 90 90 90 90 70 30
```

**Why this example?** It is the first sample and it has all three effects: the edge of the window (time 1 seen from time 5), a value hidden behind a louder one (50 is never shown), and two old items leaving at once (at time 15).

Let's write down what we notice:

- As `i` grows, the window `[t[i] − w, t[i]]` only **moves forward**. Items join at the back (the newest one) and leave at the front (the oldest ones).
- An item that is **older and not louder** than a newer item will never be the answer again: the newer one stays in the window longer and is at least as loud.
- Leaving is decided by **time**, so the number of items that leave in one step can be anything from 0 to all of them.

### Brute force

For each announcement, walk back over the earlier ones while they are inside the window, and take the loudest.

```python
def loudest_recent(g, v, w):
    t, now = [], 0
    for x in g:
        now += x
        t.append(now)
    res = []
    for i in range(len(v)):
        best = 0
        j = i
        while j >= 0 and t[i] - t[j] <= w:
            best = max(best, v[j])
            j -= 1
        res.append(best)
    return res
```

This is **`O(n · m)`**, where `m` is the number of announcements in a window. When `w` is large and every announcement stays in the window, `m` grows up to `n`, and we do about `n^2 / 2 = 5 · 10^9` steps for `n = 10^5`. Our anti tests do exactly that. Since the times never go down, the walk back can stop at the first announcement that is too old: everything before it is older still.

What could be faster? Let's go through the usual boxes:

- **Sorting**: we must answer in the order of the announcements; sorting by loudness would mix up the windows.
- A **heap** of `(loudness, time)`: push each announcement; before reading the top, pop it while it is too old. Correct and `O(n log n)`. Items that are too old but not on top stay inside the heap, but that does no harm, because they are popped as soon as they reach the top.
- A **monotonic deque**: keep only the items that can still become the answer, in order. Each item enters once and leaves once: `O(n)`.

> **Note:** Both the heap and the deque work here because the window only moves forward. If the left edge could jump back (for example if the times were not sorted), an item we threw away might be needed again, and neither trick would be safe.

**Wrong turn.** The lesson's window maximum removes **one** item from the front per step: "if the front index is `i − k`, pop it". It is tempting to copy that and write "if the front is too old, pop it". Try the third example above: at time 10 the deque holds the indices of 100, 90, 80, 70 (all at time 0, falling loudness) and then the new 1. One `if` removes the 100, and the front is now 90, which is also 10 seconds old. The screen would show 90 instead of 1. **Lesson: in a window of a fixed number of items exactly one item leaves per step, so `if` is enough; in a window of time any number can leave, so the front check must be a `while`.**

### Optimal

We keep a deque of **indices** of announcements, with these rules:

- indices are in time order: oldest at the front, newest at the back;
- their loudness **falls** from front to back (strictly, if we pop equal values);
- the **front** is the loudest announcement still inside the window.

For each announcement `i`, three steps:

1. **Pop from the back** every index `j` with `v[j] ≤ v[i]`. Such an announcement is older and not louder than `i`, so `i` covers it: as long as `j` is in a window, `i` is in it too, and `v[i] ≥ v[j]`.
2. **Push `i`** at the back.
3. **Pop from the front while** `t[i] − t[front] > w`. Those announcements are more than `w` seconds old.

Then `v[front]` is the answer for `i`.

Why does step 3 come after step 2, and can the deque become empty? Since `t[i] − t[i] = 0 ≤ w`, index `i` itself is never popped from the front. So after step 3 the deque still holds at least `i`, and reading the front is always safe.

Why `> w` and not `≥ w`? The statement says an announcement made **exactly** `w` seconds earlier still counts: `t[i] − t[j] ≤ w` keeps it. So we drop it only when the difference is **strictly** greater than `w`.

Why is popping at the back safe even though the front decides by time? The back pop removes `j` because of `i`. Later, the window's left edge moves forward; `j` is older than `i` (or the same second, with a smaller index), so `j` leaves the window **no later** than `i`. While `j` would still be in the window, `i` is there too and at least as loud. So removing `j` early never changes an answer.

Let's run the first sample. Times: `0 1 3 5 5 9 15`, `w = 4`. The deque is written as `index(loudness)` from front to back.

```text
i  t   v    pop back        push   pop front (t[i]-t[f] > 4)   deque           answer
0  0   60   -               0      -                           0(60)           60
1  1   90   0 (60)          1      -                           1(90)           90
2  3   50   -               2      -                           1(90) 2(50)     90
3  5   70   2 (50)          3      -  (5-1 = 4, stays)         1(90) 3(70)     90
4  5   40   -               4      -                           1(90) 3(70) 4(40)  90
5  9   45   4 (40)          5      1 (9-1 = 8)                 3(70) 5(45)     70
6  15  30   -               6      3 (15-5 = 10), 5 (15-9 = 6) 6(30)           30
```

The answers are `60 90 90 90 90 70 30`, the expected output. Look at row 3: the difference `5 − 1 = 4` equals `w`, so index 1 stays and the 90 is still shown. Look at row 6: two indices leave at the front in the same step.

The second sample has `w = 0`. Times are `3 3 3 8 8`.

```text
i  t  v     deque after the three steps   answer
0  3  50    0(50)                         50
1  3  100   1(100)                        100
2  3  70    1(100) 2(70)                  100
3  8  60    3(60)          (1 and 2 left: 8 - 3 = 5 > 0)   60
4  8  60    4(60)          (3 popped at the back: 60 <= 60) 60
```

In row 4 the back pop uses `≤`, so the older 60 is replaced by the newer one. Either way the answer is 60.

Now the burst example from above, `w = 3`, times `0 0 0 0 10 10`, loudness `100 90 80 70 1 2`, because it is the one that breaks the `if` version:

```text
i  t   v    pop back     deque before the front check     pop front                deque      answer
0  0   100  -            0(100)                           -                        0(100)     100
1  0   90   -            0(100) 1(90)                     -                        same       100
2  0   80   -            0(100) 1(90) 2(80)               -                        same       100
3  0   70   -            0(100) 1(90) 2(80) 3(70)         -                        same       100
4  10  1    -            0 1 2 3 4(1)                     0, 1, 2, 3 (10 > 3)      4(1)       1
5  10  2    4 (1)        5(2)                             -                        5(2)       2
```

In row 4 the front check pops four indices in one step. With `if`, only index 0 would leave and the screen would show 90.

**A second wrong turn.** Another shortcut that looks fine on the first sample: "the window has about `w / (average gap)` announcements, so use the window of the lesson with that many items". Or even simpler, "`w` is the number of announcements". Try `w = 2`, gaps `0 10 0 0 0`, loudness `120 1 2 3 4`. In time, the 120 at time 0 is 10 seconds older than everything else, so from the second announcement on it is out: the answers are `120 1 2 3 4`. Counting items instead, the second announcement still sees the 120 one item back and prints 120. **Lesson: the input decides what "the last `w`" means. Here gaps of 0 and gaps of 50 make the number of items per window change wildly, so only the times can decide.**

**Why is the front the loudest announcement in the window?** As in every deque problem, it helps to write the promise the deque keeps after the three steps for announcement `i`:

1. Every index in the deque is inside the window of `i`.
2. Loudness falls strictly from front to back.
3. Every announcement in the window that is **not** in the deque was popped at the back by a newer announcement that is at least as loud, and that newer announcement is still in the window.

Part 3 holds because whoever popped `j` is newer than `j`, so it leaves the window no earlier than `j` would have. If the popper itself was popped later, its own popper is newer and louder still, and so on: there is always a chain that ends at an index still in the deque, at least as loud as `j`. So the loudest announcement of the window is either in the deque or covered by an index in it, and inside the deque the front is the loudest. That is why reading `v[front]` is enough.

**The heap version, for comparison.** Push `(−v[i], t[i])` into a min-heap (or `(v[i], t[i])` into a max-heap). Before reading the top, pop it while `t[i] − top time > w`. The top is then the loudest announcement still in the window. Old announcements that are not on top are left inside the heap, which is fine: they cannot become the answer before they reach the top, and then they are popped. This is `O(n log n)`, and a good fallback in an exam if the deque does not come to mind. The deque is faster and uses less memory, because it throws away covered announcements at once instead of carrying them until they reach the top.

**How many steps?** Each index is pushed once. Each index is popped at most once, from the back or from the front. The prefix sum is one pass. So everything is **`O(n)`**, a few hundred thousand simple steps for `n = 10^5`.

Pseudocode:

```text
t = running sums of g
deque = empty
for i = 0 .. n - 1:
    while deque not empty and v[back] <= v[i]: pop back
    push i at the back
    while t[i] - t[front] > w: pop front
    answer[i] = v[front]
```

## Writing The Solution

Some sanity checks before we write:

- Is `t[i]` the sum of `g[0..i]` **including** `g[i]`? Yes. The first gap counts from time 0, so `t[0] = g[0]`, not 0.
- Is the front check a `while`, not an `if`? Yes.
- Does the front check use `> w`? Yes; an announcement exactly `w` seconds old stays.
- Is `i` pushed **before** the front check? Yes. Then the deque is never empty when we read it.
- Does the back pop compare loudness, and the front pop compare times? Yes. Mixing them up is a common slip: the back is about "who can still win", the front about "who is still allowed".

In C++, Java, C and JavaScript we use an **`int[]` deque with `head` and `tail`**, as in the lesson. The C reference builds the whole output in one buffer and writes it with one `fwrite`, because `10^5` separate `printf` calls are slower than needed. Python collects the answers in a list and joins them once. Java uses a `StringBuilder` for the same reason, and C++ appends to one `string`. With `10^5` lines of output, printing line by line with a flush after each one (for example `endl` in C++) can cost more time than the whole algorithm, so it is a habit worth keeping in every problem with long output.

[[code-tabs]]

> **Note:** The times here stay below `5 · 10^6`, so 32-bit integers would hold them. We still keep them in 64-bit variables in C++, Java and C. If a follow-up allows bigger gaps or more announcements, the code is already safe, and `w` up to `10^7` is compared with a 64-bit difference.

## Testing / Reflection

Let's watch the first sample: for each announcement, its time, the oldest time still allowed, and the loudness at the front of the deque.

[[visual:loudest-recent-dry-run]]

### What is the time complexity?

The running sum of the gaps is one pass. In the main loop, each index is pushed once and popped at most once, so the time complexity is **`O(n)`** in total, even though one step can pop many indices. That is the **amortized** argument of the lesson: a single step can be expensive, but the total over all steps is at most `2n` pops.

```text
method               n = 10^5, w covers everything
look back            about 5 * 10^9 steps
heap                 about 1.7 * 10^6 steps
monotonic deque      about 3 * 10^5 steps
```

### What is the space complexity?

`O(n)`: the times, the answers and the deque. The deque holds at most the announcements of one window. It is largest when the loudness keeps falling and `w` is large, because then nothing is popped at the back.

### Interesting observations

- The deque does not care whether the window is counted in items or in seconds. Only the front test changes: `front ≤ i − k` for items, `t[i] − t[front] > w` for seconds. The back test is the same in both.
- With `w = 0` the problem becomes "the loudest announcement of the same second, so far". The deque then empties at the front every time the second changes.
- When every gap is 0, all announcements share one time, and the answer is a running maximum.
- When `w` is at least the total time, nothing ever leaves at the front, and the answer is again a running maximum. The deque then holds the "record breakers seen from the right": every announcement louder than everything after it.
- A quiet announcement can **never** be shown if a louder one comes in the same second or soon after: in the first sample the 50 at time 3 is never on screen.
- The size of the deque says something real about the platform: it is the number of announcements that could still become the loudest one on screen. On a busy platform with falling loudness it is long; when a very loud announcement comes, it shrinks to one at once.
- The answers never go up and down at random: they can drop only when the front leaves at the left edge, and rise only when a new loud announcement arrives.

### Common mistakes

- Using `if` instead of `while` at the front. After a long gap several items are too old.
- Dropping an item that is exactly `w` seconds old (`≥ w` instead of `> w`).
- Reading `w` as a number of announcements and comparing indices instead of times.
- Forgetting the running sum and using the gaps as times.
- Starting the running sum so that `t[0] = 0`, which shifts every time by `g[0]`. That one is harmless here (all times shift by the same amount, and only differences matter), but it is a sign of muddled thinking; in other problems the absolute time matters.
- Reading the front **before** pushing `i`: the deque may be empty, and `i` itself may be the loudest.
- Walking back over the whole window for every announcement: correct, but `O(n^2)` when `w` is large.

Before the big tests, two quick checks on any output catch most slips:

- Line `i` is **at least** `v[i]`, because the announcement itself is always in its window. If any line is smaller, the front was read before `i` was pushed, or the wrong array was read.
- If a line is **bigger** than `v[i]`, the louder announcement must really be within `w` seconds. Pick one such line and check the time difference by hand; this catches `w` read as a count and the `if` at the front.

How sure can we be? A **stress test** with the brute force: thousands of random inputs with up to 12 announcements, gaps from 0 to 3 (so many share a second, and many differences equal `w`), loudness from 1 to 3 (many ties) and `w` from 0 to 6. The `≥` bug and the `if` bug show up in the first few dozen tests.

### Edge cases our tests check

One announcement; `w = 0` with different and with equal times; the largest `w` and the largest gaps; gaps that are exactly `w`; a long gap after a burst, so that four or more items leave at once; all in the same second; all equally loud; few announcements spread over a long time (time matters, not counts); falling loudness, so the deque keeps everything until it is too old; `10^5` announcements with `w` covering all of them, where looking back runs out of time.

### Interview follow-ups

- "Show the quietest instead of the loudest." Flip the back test to `v[back] ≥ v[i]`; the front test stays.
- "Show both, and alarm when loudest − quietest > 30." Keep two deques side by side, one for the max and one for the min; both use the same front test.
- "The monitor must answer queries 'loudest between times `x` and `y`' in any order." The window no longer moves only forward, so the deque does not apply. Use a sparse table or a segment tree over the announcements, and binary search the times to find the index range.
- "Average loudness of the last `w` seconds." No deque needed: a running sum and two pointers, because a sum can be "un-added" when an item leaves, and a max cannot.
- "Announcements may arrive out of order by a few seconds." Then the times are not sorted, and the front test breaks. Ask how late an announcement can arrive; with a known delay bound you can buffer and sort small batches first.
- "What if `w` is different for every announcement?" If `t[i] − w[i]` never goes down as `i` grows, the same deque works. If it can go back, an item already popped may be needed again, and you need a range-maximum structure.

**Reflection links a new idea to an old one: the window maximum from the lesson removed exactly one item per step because its window counted items, and the same deque works for a window of time once the front check becomes a `while`, because the only thing that changed is how many items can grow too old at once.**
