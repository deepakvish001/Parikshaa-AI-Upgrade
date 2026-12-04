## Problem

**`n` stops stand on a ring, and stop `i` earns `a_i` rupees (maybe negative). Choose a stretch of `1` to `k` stops in a row, going clockwise, possibly past stop `n` into stop `1`. Print the biggest total such a stretch can earn.**

```text
Input          Output
6 3            7
3 -5 2 2 -4 4
```

The best stretch is stop 6 and then stop 1: 4 + 3 = 7. It crosses the end of the list, which is allowed because the road is a ring.

## Understand The Problem

Let's not jump to a solution. A student who starts typing after one quick read usually solves a slightly different problem. A student who first writes down what is asked, what is given and what can go wrong usually makes fewer mistakes. It is a small system, and it takes only a few minutes. This is a revision problem: the story never says "prefix sum" or "deque", so we must find those ideas ourselves.

> **Note:** In a real interview, this is the moment to talk. Ask the interviewer questions before you write anything. "Can the list be empty?" "Can the numbers be negative?" "Can the answer be zero?" Each answer takes ten seconds, and each one can change the solution. Here we play both roles: we ask the questions and we answer them from the statement.

### The statement, part by part

Let's break the statement into its **key parts**, and say what each part means for the solution.

- **The stops form a ring.** After stop `n` comes stop `1`. So there is no "end of the list". A stretch may start at stop 5 of 6 and go on to stop 6, then stop 1, then stop 2. *This is the first trap: a plain loop over the array stops at the end, and the ring does not.*
- **A stretch is a run of stops in a row, clockwise, with no gaps.** Raju cannot skip a stop and cannot turn back. Once we know where the stretch starts and how many stops it has, the stretch is fixed.
- **Its length is at least 1 and at most `k`.** So the stretch is never empty, and it can be short. The limit is an upper limit, not a target. *This is the second trap: "at least 1" decides what the answer is when every stop loses money.*
- **`k ≤ n`.** So no stop is used twice in one stretch. This also means a stretch never meets itself on the ring.
- **Earnings can be negative.** Adding one more stop can make the total smaller. So "longer is better" is false, and any idea that grows a stretch greedily is in danger.
- **We print one number**, the biggest total. We never print the stretch. So which stretch gives the total does not matter.

Before any logic, let's write the shape of the function we will fill in. We do not know its body yet. But we know its input, its output and their types.

```cpp
long long bestStretch(const vector<int>& a, int k) {
    // return the biggest total of 1..k stops in a row around the ring
}
```

The list `a` has `n` numbers, and `n` is `a.size()`, so we do not pass it. The result is `long long` and not `int`. We will see why in a moment.

### Questions about the input

Let's ask the usual questions about a list of numbers. Each answer is one word or one range. The questions are small, but one different answer can change the whole solution.

- **Can the list be empty?** No. `n ≥ 1`. There is always at least one stop, so there is always an answer.
- **How small can `k` be?** `k = 1` is allowed. Then every stretch is a single stop, and the answer is the best single stop.
- **How big can `k` be?** `k = n` is allowed. Then even the whole ring is a legal stretch.
- **Is the list sorted?** No. The earnings come in the order of the road. Sorting would destroy the order, and the order is the whole point of "in a row".
- **Can there be duplicates?** Yes. Many stops can earn the same amount. Two equal prefix sums will show up later, and we will have to decide which one to keep.
- **Can an earning be negative?** Yes, down to `-10^5`.
- **Can an earning be 0?** Yes.
- **Can all earnings be negative?** Yes. Raju still has to work one stop.
- **Is stop 1 special?** No. It is only the place where the diary begins. A stretch may start at any stop. If we rotate the list, the answer does not change.

### Questions about the numbers

- **How big can one total be?** A stretch has at most `10^5` stops, and each earns at most `10^5` rupees. So a total can reach `10^5 · 10^5 = 10^10`. A 32-bit `int` holds only about `2.1 · 10^9`. So the answer needs 64 bits.
- **How big do the helper sums get?** Later we will add up the earnings along a line of about `2 · 10^5` stops. Those running sums can reach `2 · 10^10` and go as low as `-2 · 10^10`. They need 64 bits too. *A helper array has a type as well, and it can overflow even when the final answer does not.*
- **Can the answer be negative?** Yes, when every stop loses money.
- **Can the answer be zero?** Yes, for example when every stop earns 0. But zero must come from a real stretch, never from "working no stop at all".

### Questions about the output

- **How many numbers do we print?** One.
- **Always an answer?** Yes. At least one stretch exists, so the maximum exists.
- **If many stretches give the same total?** We print the total only, so it does not matter which stretch it was.

> **Note:** Two quiet traps live in the numbers. First, "at least one stop" means the answer must **not** start at 0. If it does, a ring of losses prints 0, which is the earning of an empty stretch, and that is not allowed. Start the answer at minus infinity, or at the first real total. Second, every sum, including the helper sums, must be 64-bit. Both mistakes pass the samples that most people try first, and both fail the hidden tests.

Now we understand the input and the output, and we know the traps. The basic picture is clear, so let's find the solution.

> **Note:** If your picture of the problem is wrong, nothing later can fix it. It is better to spend two more minutes here than twenty minutes later on a solution to the wrong problem. If a test fails after you submit, come back to these questions first. Very often the answer is already written here.

## Coming Up With The Solution

This is the longest part, and it is the part that matters. We will not write the final program here; small pieces of code only show each idea. We will look at examples, find what is true in all of them, and build the solution from those facts.

Three ideas will fit together in this problem: **cutting the ring open**, **turning a stretch into a difference**, and **keeping the smallest value of a sliding window**. We will find them one by one, and each will come from an example, not from memory.

### Let's look at some examples

A good set of examples has an easy one, a tricky one, an edge case and, when possible, a case where the obvious idea fails. Let's pick five.

```text
n = 4, k = 2, a = 1 1 1 1   ->  2
```

**Why this example?** It is the easiest one to think about, and it shows what the limit `k` does. Every stop earns 1, so longer is better, and only `k` stops it. The best stretch has exactly 2 stops: 2. If a program lets in one stop too many, it prints 3. If it lets in one stop too few, it prints 1. So this tiny example tells us right away whether our window has the right width.

```text
n = 6, k = 3, a = 3 -5 2 2 -4 4   ->  7
```

**Why this example?** It is our first sample, and it has the **ring** in it. Inside the list, the best stretch is stops 3 and 4: 2 + 2 = 4. But the best stretch of the ring is stop 6 and then stop 1: 4 + 3 = 7. It runs off the end of the list and comes back to the start. Any solution that forgets the ring prints 4. Also, the best stretch here has 2 stops, although `k = 3`. So the limit is not always used up.

```text
n = 4, k = 2, a = -3 -1 -4 -2   ->  -1
```

**Why this example?** It is our second sample, and it is the **no good answer** case. Every stop loses money. Raju must work at least one stop, so the answer is the least bad stop, which is stop 2: -1. A solution that starts its answer at 0 prints 0, and 0 is the earning of working nothing.

```text
n = 6, k = 6, a = 2 -3 2 -3 2 -3   ->  2
```

**Why this example?** Here the limit `k` is as big as the ring, but a long stretch is bad. Every time we add a `-3` after a `2`, the total goes down. The best stretch is one single stop with a `2`. So "take as many stops as allowed" is a wrong idea, and this example shows it with small numbers.

```text
n = 7, k = 3, a = 4 -6 5 -2 -3 6 -1   ->  9
```

**Why this example?** It is a random-looking example with a mix of everything: good stops, bad stops, a wrap and a window that needs to forget old starts. It is not a special case; it is what a hidden test looks like. The best stretch is stops 6, 7 and 1: 6 - 1 + 4 = 9, and it wraps. We will trace it fully, because it is the one we choose.

### The example we choose

We choose the last one, `n = 7, k = 3, a = 4 -6 5 -2 -3 6 -1`. Why?

- It **has an answer that wraps**, so it covers the ring.
- It has negative stops, positive stops, and no zero, so no case is hidden.
- The best stretch uses all `k = 3` stops, so the limit really matters.
- It is not too small and not too big. Seven numbers fit in our head, and we can write all of them on a line.

The other examples are not wasted. We will come back to each of them, because each one checks one trap.

### What we notice

Before we think about speed, let's write down what is true.

- **The answer is at least the best single stop.** A single stop is a legal stretch, because `k ≥ 1`. So the answer is never smaller than the biggest `a_i`.
- **The answer is at most `k · 10^5`**, since a stretch has at most `k` stops and each earns at most `10^5`. That is why a total can reach `10^10`.
- **We must look at every stop at least once**, because the best stretch can be anywhere. So the time is at least `O(n)`.
- **A stretch is fixed by two numbers**: where it starts, and how many stops it has. There are `n` starts and up to `k` lengths, so there are up to `n · k` stretches. This is the size of the search space.
- **Rotating the ring does not change the answer.** The problem has no special stop.
- **With `k = n`, every start gives a whole-ring stretch of the same total.** Many different starts give one total. This hints that a stretch and its start are not as independent as they look.

> **Note:** Do not try to decide yet which observation will help. Write them all down. In a real interview, saying them aloud also shows the interviewer that you think before you code. Some of these will be used, and some will be thrown away. That is normal.

### Brute force

The first idea is the one anybody has. Try every start, and for every start try every length.

Let's start at index 0 of our chosen example and do it by hand. The numbers are `4 -6 5 -2 -3 6 -1`, and `k = 3`.

```text
start 0 (stop 1):  4                         = 4
                   4 - 6                     = -2
                   4 - 6 + 5                 = 3
start 1 (stop 2): -6                         = -6
                  -6 + 5                     = -1
                  -6 + 5 - 2                 = -3
start 2 (stop 3):  5                         = 5
                   5 - 2                     = 3
                   5 - 2 - 3                 = 0
start 3 (stop 4): -2                         = -2
                  -2 - 3                     = -5
                  -2 - 3 + 6                 = 1
start 4 (stop 5): -3                         = -3
                  -3 + 6                     = 3
                  -3 + 6 - 1                 = 2
start 5 (stop 6):  6                         = 6
                   6 - 1                     = 5
                   6 - 1 + 4                 = 9    (wraps: stop 6, 7, 1)
start 6 (stop 7): -1                         = -1
                  -1 + 4                     = 3
                  -1 + 4 - 6                 = -3   (wraps: stop 7, 1, 2)
```

The biggest of these 21 totals is 9, from the start at stop 6. In code, the `% n` handles the ring, and we add one stop at a time so each step costs `O(1)`.

```python
best = None
for start in range(n):
    total = 0
    for length in range(1, k + 1):
        total += a[(start + length - 1) % n]
        if best is None or total > best:
            best = total
```

It is correct, and it is our file `brute.py`. Notice that `best` starts as `None`, not as 0. Notice also that we did **not** add `a[start]` again for each length; we kept a running total. This is the first small saving: the work for length 3 reuses the work for length 2.

### The complexity box

Let's see what the numbers allow. The input can have `n = 10^5` and `k = 10^5`, and the time limit is about one second, which is roughly `10^8` to `10^9` simple steps for C++.

| Time | Steps for `n = 10^5` | Verdict | What it usually means |
|---|---|---|---|
| `O(n · k)` | up to `10^10` | too slow | try every start and every length |
| `O(n log n)` | about `1.7 · 10^6` | fine | sort, heap, or binary search |
| `O(n)` | `10^5` to `2 · 10^5` | fine | one pass with a stack, queue or deque |
| `O(log n)` | about 17 | not needed | a closed formula or binary search |

Our brute force is the first row. For `n = 10^5` and `k = 5 · 10^4` it is `5 · 10^9` steps. Our own tests include such sizes on purpose, so the brute force will run out of time.

So the target is the second or the third row. If we find `O(n log n)`, we pass. If we find `O(n)`, we pass with room.

> **Note:** Do not wait for the perfect solution. Say in the interview: "The brute force is `O(n · k)`. It is correct but too slow at `10^5`. Let me find what it repeats." This sentence alone earns points: you named a solution, you named its cost and you named the way to improve it.

### Where does the brute force repeat itself?

Look at the table above. The start at stop 5 computes `-3`, `-3 + 6`, `-3 + 6 - 1`. The start at stop 6 computes `6`, `6 - 1`, `6 - 1 + 4`. The two starts share the stops 6 and 7, but they add them again from zero.

The total of a stretch is a **sum of a part of a list**. Whenever we sum many parts of the same list, there is a standard tool to stop repeating: the **prefix sum**.

Let `P[j]` be the sum of the first `j` numbers, with `P[0] = 0`. Then the stretch from position `s` up to position `j - 1` (zero-based) has total `P[j] - P[s]`. Its length is `j - s`. Let's check it on our chosen example. The prefix sums of `4 -6 5 ...` start `P[0] = 0`, `P[1] = 4`, `P[2] = -2`, `P[3] = 3`. The stretch `-6 5` sits at positions 1 and 2, so it should earn `P[3] - P[1] = 3 - 4 = -1`. And indeed `-6 + 5 = -1`. The stretch has `3 - 1 = 2` stops, and indeed it has 2.

Now every stretch costs `O(1)` after one pass of preparation. But there are still `n · k` stretches, so we only moved the cost from the adding to the choosing. We need one more idea.

### One more idea: fix the end

Instead of fixing the start and growing the stretch, **fix the end `j`** and ask: which start is best?

The stretch ending just before position `j` earns `P[j] - P[s]`. The length is `j - s`, and it must be between 1 and `k`. So `s` can be any number from `j - k` to `j - 1`. For one fixed `j`, the number `P[j]` is fixed. To make the difference as big as possible, we want `P[s]` as **small** as possible.

So: **for each end `j`, the best stretch ending there is `P[j]` minus the smallest `P[s]` for `s` from `j - k` to `j - 1`.**

And the answer is the biggest of these over all `j`.

Look at what `s` does when `j` goes up by one: the range `j - k .. j - 1` moves one step to the right. One start leaves on the left, one start enters on the right. This is a **sliding window**, and we want its **minimum**.

> **Note:** This is the key step, and it is worth reading twice. The question changed from "which stretch is best?" (two choices: start and length) to "what is the smallest prefix sum in a window?" (one question about single numbers). Changing a question about pairs into a question about single values is a very common move in array problems.

### The ring, once more

We still have to deal with the wrap. A stretch like "stop 6, stop 7, stop 1" runs off the end of the list. The fix is simple. Write the list twice, one copy after the other:

```text
4 -6 5 -2 -3 6 -1 | 4 -6 5 -2 -3 6 -1
```

Now "stop 6, stop 7, stop 1" is plain: positions 5, 6 and 7 of the long line (zero-based). In general, **every stretch of the ring with at most `k ≤ n` stops is a plain stretch of the long line that starts in the first copy.** The condition `k ≤ n` is what makes the second copy enough: a stretch never needs a third copy, because it never has more than `n` stops.

We do not even need the whole second copy. A stretch starts at a position from `0` to `n - 1` and has at most `k` stops, so it ends at a position of at most `n - 1 + k - 1`. So the first `m = n + k - 1` numbers of the long line are enough. For our example, `m = 7 + 3 - 1 = 9`.

### Tempting wrong turns

We now have the idea of "fix the end, take the smallest prefix sum in a window". Before we build it, let's look at four ideas that look just as good, and see exactly where each one breaks. This is useful twice: it protects us in the interview, and it shows which part of the statement each idea forgets.

#### Wrong turn 1: a window of exactly `k` stops

"The limit is `k`, so slide a window of `k` stops around the ring and keep the biggest sum." This is easy to code and it is fast. Let's try it on the first sample, `n = 6, k = 3, a = 3 -5 2 2 -4 4`. The six windows of 3 stops are:

```text
3 -5 2    = 0
-5 2 2    = -1
2 2 -4    = 0
2 -4 4    = 2
-4 4 3    = 3
4 3 -5    = 2
```

The biggest is 3. The right answer is 7.

**But this gives the wrong answer!** The best stretch has only 2 stops (stop 6 and stop 1). Adding a third stop, the `-5` of stop 2, makes it worse, and a window of exactly 3 is forced to take it. On the second sample (`-3 -1 -4 -2`, `k = 2`) the windows are `-4`, `-5`, `-6`, `-5`, so this idea prints -4, and the right answer is -1.

**Lesson:** "at most `k`" is not "exactly `k`". When numbers can be negative, a shorter stretch can win. The window must cover all the possible *starts*, not fix one length.

#### Wrong turn 2: Kadane, the best stretch of any length

"Kadane's algorithm finds the best stretch of any length in one pass. For a ring there is a known trick: the best wrapping stretch is the whole total minus the worst stretch inside. Let's use that." It is a good tool, but it answers a different question. Let's feed it `n = 4, k = 2, a = 1 1 1 1`. With no limit, the best stretch is the whole ring: 4. The right answer is 2, because Raju may work at most 2 stops.

**But this gives the wrong answer!** Kadane's idea never looks at the length of the stretch. It would need to know "at most `k`", and it has no place to keep that. Even on a plain line, without the ring, it prints 4 here.

**Lesson:** a tool that is right for a problem **without** the limit is not right for the problem **with** the limit. Read the constraint list, and ask which tool can see each one. Kadane can see negatives and rings (with the trick). It cannot see `k`. We will use Kadane in one variant at the end, where `k = n`, because there it is right.

#### Wrong turn 3: forgetting the ring

Suppose we do build the prefix sums and the window, but only on the `n` numbers of the list, not on the long line. On the first sample, the best stretch inside the list is stops 3 and 4: 2 + 2 = 4. The wrapping stretch, stop 6 and stop 1, is never seen. Our program prints 4.

**But this gives the wrong answer!** The correct answer is 7.

**Lesson:** "after stop `n` comes stop `1`" is not a decoration of the story. It changes the set of legal stretches. Whenever a statement says ring, circle or cyclic, ask: which stretches did my loop leave out?

#### Wrong turn 4: starting the answer at 0

Suppose the whole method is right, but the code starts with `best = 0`, because that is what most "maximum sum" solutions do. On the second sample the true answer is -1. Every gain we compute is negative, so none of them beats 0. The program prints 0.

**But this gives the wrong answer!** A stretch of 0 stops is not allowed, and 0 here is the earning of such an empty stretch.

**Lesson:** the words "at least 1" in the statement decide the first value of the answer. Start at minus infinity, or at the first real total. And always test with all numbers negative.

> **Note:** All four ideas above are shown with a real output next to the real answer. When you meet a new idea in an interview, do the same: take the smallest example that has the one feature your idea forgets (the ring, the limit, a negative number), run the idea by hand, and compare. It takes one minute, and it finds a wrong idea before the interviewer does.

### Better

We can already beat the brute force. The idea "for each end `j`, the best start has the smallest `P[s]` for `s` in `[j - k, j - 1]`" needs only a **structure that gives the minimum of a changing set**. The standard one is a **min-heap**.

Here is the plan:

1. Double the ring to `m = n + k - 1` numbers and build `P[0..m]`.
2. For each end `j` from 1 to `m`: push the new start `(P[j - 1], j - 1)` into a min-heap.
3. While the top of the heap has a start older than `j - k`, pop it. That old start is too far.
4. The top is now the smallest allowed `P[s]`. The best stretch ending at `j` earns `P[j] - top`.
5. Keep the biggest of these.

Step 3 is called **lazy deletion**. A heap cannot remove an item from the middle, so we leave old items inside and throw them away only when they reach the top. This is fine, because an old item that is not on top cannot hurt the minimum.

Let's check that it works. We will run it on our chosen example. The prefix sums are `P = 0 4 -2 3 1 -2 4 3 7 1`. At `j = 9` the heap holds the starts `0..8`, and the top is the smallest `P` with `s ≥ 6`: those are `P[6] = 4`, `P[7] = 3`, `P[8] = 7`, so the smallest is `P[7] = 3`. The gain is `P[9] - 3 = 1 - 3 = -2`. This agrees with the deque run we will see in a minute.

Each start is pushed once and popped at most once, and each heap operation costs `O(log m)`. So the time is `O(n log n)`, and the space is `O(n)`. For `n = 10^5` this is about `1.7 · 10^6` steps, and it passes. If you are asked to write something in ten minutes in an interview, this is a good, safe answer.

But the heap does more work than needed. It keeps the **whole order** of all the starts in the window, and we only need the minimum. Is there a cheaper structure?

### Optimal

Look at the heap again. There is a start `t` and a newer start `u` (so `t < u`) with `P[t] >= P[u]`. Which one will ever be the best?

- The newer start `u` has a prefix sum that is not bigger. So for every end where both are allowed, `u` gives a stretch at least as big as `t`.
- And the newer start stays in the window longer. So there is no end where `t` is allowed and `u` is not.

So `t` is **never** better than `u`, for any end, now or later. We can throw `t` away at once. If we always do this, the starts we keep are in the order "older first, and their `P` strictly grows". The smallest `P` is then **at the front**. And when the window moves, the old starts leave from the front.

That is a **monotonic deque**. It is a queue where we add at the back, pop from the back when the new item is better, and drop from the front when an item is too old.

#### The deque

The deque holds **start positions** `s`. The oldest start is at the front, and the newest at the back. Their prefix sums grow from front to back. For each end `j`, we do three things:

1. **A new start becomes possible:** `s = j - 1`. Before we add it at the back, pop every back entry with `P[back] >= P[j - 1]`. Those starts are older **and** not smaller, so `j - 1` is at least as good for every future end.
2. **An old start becomes too far:** while the front is older than `j - k`, drop it. A stretch from it to `j - 1` would have more than `k` stops.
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

Two small points are important. The new start `j - 1` is pushed **before** we read the front. So a stretch of exactly one stop (from `j - 1` to `j - 1`) is always allowed, and the window is never empty when we read it. And `best` starts as "nothing yet", never as 0.

#### Hand run on our chosen example

Now we run our chosen example, `n = 7`, `k = 3`, `a = 4 -6 5 -2 -3 6 -1`. Here `m = 7 + 3 - 1 = 9`, so the long line is `4 -6 5 -2 -3 6 -1 4 -6`, and the prefix sums are:

```text
index:  0   1   2   3   4   5   6   7   8   9
P:      0   4  -2   3   1  -2   4   3   7   1
```

We write the deque from front to back, as start positions.

```text
j = 1: push 0                           deque [0]        gain P1 - P0 = 4 - 0 = 4       best 4
j = 2: push 1 (P=4)                     deque [0, 1]     gain P2 - P0 = -2 - 0 = -2     best 4
j = 3: push 2 (P=-2): pop 1, pop 0      deque [2]        gain P3 - P2 = 3 + 2 = 5       best 5
j = 4: push 3 (P=3)                     deque [2, 3]     gain P4 - P2 = 1 + 2 = 3       best 5
j = 5: push 4 (P=1): pop 3              deque [2, 4]     gain P5 - P2 = -2 + 2 = 0      best 5
j = 6: push 5 (P=-2): pop 4, pop 2      deque [5]        gain P6 - P5 = 4 + 2 = 6       best 6
j = 7: push 6 (P=4)                     deque [5, 6]     gain P7 - P5 = 3 + 2 = 5       best 6
j = 8: push 7 (P=3): pop 6              deque [5, 7]     gain P8 - P5 = 7 + 2 = 9       best 9
j = 9: push 8 (P=7), front 5 < 9 - 3    deque [7, 8]     gain P9 - P7 = 1 - 3 = -2      best 9
```

The answer is 9, the same as the brute force. It came at `j = 8` with start 5: positions 5, 6 and 7 of the long line, which are stop 6, stop 7 and stop 1. That is `6 - 1 + 4 = 9`. All three of our observations show up in this one table:

- At `j = 3`, `j = 5`, `j = 6` and `j = 8`, **back pops** happen, and in each case the older start had a bigger or equal prefix sum, so it could never win.
- At `j = 6`, start 2 and start 5 both have `P = -2`. We popped start 2 because of the `>=`. The newer one is just as good and lives longer.
- At `j = 9`, the **front drop** happens: start 5 is too old, because from start 5 to the end 9 would be 4 stops, and `k = 3`. Without this drop, the gain at `j = 9` would be `1 - (-2) = 3`, which comes from the 4-stop stretch `6 -1 4 -6`. We would still print 9 here, but on other inputs the missing drop gives a wrong answer.

#### Hand run with a front drop

The trace above has only one front drop. Let's look at a case where the drop is the only thing that works. Take `a = 1 1 1 1`, `k = 2`. Then `m = 5`, the line is `1 1 1 1 1`, and `P = 0 1 2 3 4 5`.

```text
j = 1: deque [0]                    gain 1 - 0 = 1   best 1
j = 2: deque [0, 1]                 gain 2 - 0 = 2   best 2
j = 3: push 2, drop 0 (0 < 3 - 2)   deque [1, 2]     gain 3 - 1 = 2   best 2
j = 4: push 3, drop 1               deque [2, 3]     gain 4 - 2 = 2   best 2
j = 5: push 4, drop 2               deque [3, 4]     gain 5 - 3 = 2   best 2
```

The prefix sums only grow, so nothing is popped from the back. The window limit alone keeps each stretch at 2 stops. Without the drop, the answer would grow to 5. If the drop is written as "front older than `j - k - 1`" the answer is 3, and if it is written as "front older than or equal to `j - k`" it is 1. They print 3 and 1.

#### Hand run on the second sample

`a = -3 -1 -4 -2`, `k = 2`. The line is `-3 -1 -4 -2 -3`, and `P = 0 -3 -4 -8 -10 -13`.

```text
j = 1: push 0                           deque [0]    gain -3 - 0 = -3        best -3
j = 2: push 1 (P=-3): pop 0             deque [1]    gain -4 + 3 = -1        best -1
j = 3: push 2 (P=-4): pop 1             deque [2]    gain -8 + 4 = -4        best -1
j = 4: push 3 (P=-8): pop 2             deque [3]    gain -10 + 8 = -2       best -1
j = 5: push 4 (P=-10): pop 3            deque [4]    gain -13 + 10 = -3      best -1
```

The prefix sums only fall, so every new start pops the one before it, and the deque always holds one start: the newest. Each gain is one stop. The best is -1. This matches the story: when every stop loses money, work as few stops as you can. The `best` started as "nothing yet", so the first gain, -3, became the best, and the later -1 beat it.

#### Hand run on the tiny ring with the wrap

Take `n = 5`, `k = 2`, `a = 5 -1 -1 -1 5`. The best stretch is stop 5 and then stop 1: 5 + 5 = 10, and it wraps. The line has `m = 5 + 2 - 1 = 6` numbers, `5 -1 -1 -1 5 5`, and the prefix sums are `0 5 4 3 2 7 12`.

```text
j = 1: push 0                           deque [0]       gain 5 - 0 = 5      best 5
j = 2: push 1 (P=5)                     deque [0, 1]    gain 4 - 0 = 4      best 5
j = 3: push 2 (P=4): pop 1; drop 0      deque [2]       gain 3 - 4 = -1     best 5
j = 4: push 3 (P=3): pop 2              deque [3]       gain 2 - 3 = -1     best 5
j = 5: push 4 (P=2): pop 3              deque [4]       gain 7 - 2 = 5      best 5
j = 6: push 5 (P=7)                     deque [4, 5]    gain 12 - 2 = 10    best 10
```

At `j = 6` the allowed starts are 4 and 5, and their prefix sums are 2 and 7, so the front is start 4. The gain is `12 - 2 = 10`: positions 4 and 5 of the line, which are stop 5 and stop 1. Without the doubled part, the line would stop at index 5, and the best would be 5.

#### Equal prefix sums

What if two prefix sums are equal? Take `a = 0 0 0 0 0` and `k = 3`. All prefix sums are 0. With `>=` in the back pop, every new start pops the previous one, and the deque has 1 entry all the time. The gain is always `0 - 0 = 0`, and the answer is 0. With a strict `>` the deque would keep all equal starts, up to `k` of them, and the answer would be the same. So both versions are right. We use `>=` because it keeps the deque small, and the newer of two equal starts lasts longer.

#### Why is it `O(n + k)`?

Each of the `m = n + k - 1` starts enters the deque exactly once. It leaves at most once, from the back (a pop) or from the front (a drop). Every turn of either `while` loop removes one start. So the loops run at most `m` times in all, plus the `m` pushes, and the whole pass is `O(n + k)`, which is `O(n)` because `k ≤ n`. This is the cost check of the revision lesson again: **a `while` inside a `for` is linear when every item is removed at most once.**

Do not be fooled by the nested loops. If the inner loop could start again from the beginning for each `j`, it would be `O(n · k)`. Here the inner loops only continue where the last turn stopped, and the total of all their turns is bounded by the total number of pushes. This is called an **amortized** bound: a single step may cost a lot (for example, `j = 6` in our trace popped 2 starts), but the average over the whole run is `O(1)` per step.

#### Hearing the signals

When you read a problem, certain phrases point to a tool. This problem has four of them.

- **"After stop `n` comes stop `1`"**: a ring. Double the array, or use `% n`.
- **"Stops in a row", "the total of a stretch"**: prefix sums turn each stretch into a difference of two numbers.
- **"At most `k`" for a stretch that moves right one step at a time**: a sliding window. We need its minimum, and the window moves by one step: a monotonic deque.
- **"Can be negative" and "at least one"**: the starting value of the answer matters, and "longer is better" is false.

Why a deque, and not a stack? The window loses its **oldest** starts at the front and gains new ones at the back, and the back also loses items that are no longer useful. A stack works at one end only. A plain queue cannot pop the back. The deque does both.

> **Note:** A min-heap would also pass, as we saw. The deque is shorter, linear, and needs no tie-breaking. But the heap is not a bad answer in an interview. A good plan is to say the heap first, because it is easy to get right, and then say "the heap keeps more order than we need; a deque keeps just enough". This shows you know both.

### Proof sketch: why the deque never loses the answer

A fast solution that is not proved is a guess that passed the samples. Let's argue in two steps that the method prints the right number. The argument is short, and it is the same argument you would give an interviewer.

**Claim A. The answer of the ring problem equals the answer of the line problem.** The line problem is: on the first `m = n + k - 1` numbers of the doubled list, find the biggest `P[j] - P[s]` with `0 ≤ s < j ≤ m` and `j - s ≤ k`.

- Every legal stretch of the ring starts at some stop `t` (zero-based, `0 ≤ t < n`) and has `ℓ` stops with `1 ≤ ℓ ≤ k`. Put it on the line at positions `t, t + 1, ..., t + ℓ - 1`. The last position is at most `n - 1 + k - 1 = m - 1`, so the whole stretch is inside the first `m` numbers. Its total is `P[t + ℓ] - P[t]`, with length `ℓ ≤ k`. So every ring stretch is a line stretch, with the same total.
- Every line stretch from `s` to `j - 1` with `j - s ≤ k ≤ n` has at most `n` stops, so on the ring, starting at stop `s mod n`, it visits `j - s` different stops. The numbers it adds are `a[s mod n], a[(s + 1) mod n], ...`, exactly the stops of the ring stretch. So its total is a legal ring total.

The two sets of totals are the same, so their maximums are the same. Here `k ≤ n` is used: without it, a line stretch could pass the same stop twice, and it would not be a legal ring stretch.

**Claim B. For each end `j`, the front of the deque is a start with the smallest `P[s]` among `j - k ≤ s ≤ j - 1`.** We prove it by thinking about the starts that are *not* in the deque.

- A start `s` could leave in two ways. It could be **dropped from the front**, because `s < j - k`. Then it is not in the window, so it does not matter.
- Or it could be **popped from the back**, when a newer start `u` came with `P[s] >= P[u]`. Then `s < u`, so as long as `s` is in the window, `u` is in the window too (the window is a range that moves right, so it loses the oldest first). And `P[u] <= P[s]`, so `u` is a start at least as good as `s`. By repeating the same argument, the one that popped `u`, if there is one, is at least as good as `u`, and so on.
- So at every end, for every start `s` in the window that is **not** in the deque, there is a start in the deque that is in the window and has a prefix sum that is not bigger.
- The deque keeps its prefix sums in growing order from front to back, because each push pops everything that is bigger or equal. So the front has the smallest of them.

Putting the two together: the front has the smallest `P` among all the starts in the window (those in the deque, and those removed for a better one). So `P[j] - P[front]` is the biggest stretch total ending at `j`. The method takes the biggest of these over all `j`, and by Claim A that is the answer.

**One more check: the deque is never empty when we read it.** We push `j - 1` before we drop from the front. The new start `j - 1` is never older than `j - k`, because `k ≥ 1`. So the drop loop stops at the latest at the new start, and the front exists.

### Variants, solved

A good interview often changes the problem a little after you solve it. The method here is flexible, so each change below is a small change of the code. Each variant below agrees with a brute force on random small rings; try it yourself. The numbers below are for the first sample, `n = 6, k = 3, a = 3 -5 2 2 -4 4`.

#### Variant 1: print where the best stretch is

"Also print the stop where the best stretch starts, and how many stops it has." Whenever `best` improves, we know the front of the deque and `j`. The start position on the line is the front, so the stop is `front % n + 1` (one-based). The number of stops is `j - front`.

```python
if best is None or gain > best:
    best = gain
    best_stop = window[0] % n + 1
    best_len = j - window[0]
```

On the first sample this prints stop 6 and length 2, with total 7. This is the stretch `4 3`. If two stretches give the same total, this code keeps the first one it meets, which is the one with the smaller end `j`.

#### Variant 2: at least `L` stops and at most `k`

"The stretch must have at least `L` stops, with `1 ≤ L ≤ k`." The stretch ending before position `j` can now start from `j - k` up to `j - L`, no later. So at step `j`, the new start that becomes allowed is `j - L`, not `j - 1`. Everything else is the same: pop from the back, drop from the front, read the front. And `j` starts from `L`, because shorter lines have no legal stretch.

```python
for j in range(L, m + 1):
    s = j - L
    while window and pre[window[-1]] >= pre[s]:
        window.pop()
    window.append(s)
    while window[0] < j - k:
        window.popleft()
    gain = pre[j] - pre[window[0]]
```

On the first sample with `L = 2`, the answer is 7 (the best stretch already had 2 stops). With `L = 3`, which is the same as "exactly 3 stops" because `k = 3`, the answer is 3: the stretch stop 5, stop 6, stop 1, that is `-4 + 4 + 3 = 3`. This is the same 3 we got from the fixed-window idea in wrong turn 1, and it is right here, because here the question *is* "exactly 3". With `L = 1` the code is our solution.

#### Variant 3: the worst stretch

"Print the **smallest** total of a stretch of 1 to `k` stops." Change every sign: replace each `a_i` by `-a_i`, run the same code, and print the answer with its sign changed. On the first sample the smallest total is -5, which is the single stop 2. And the code on the negated list gives 5, so we print -5. There is no need to write a second deque.

#### Variant 4: a straight road, no ring

"The road is a line, not a ring: stop `n` is the last." Then there is no doubling. Use `m = n` and the same loop. On the first sample with `k = 3` the answer is 4, the stretch of stops 3 and 4. This is exactly what the "forgot the ring" mistake prints, so wrong turn 3 is the correct answer to this variant.

#### Variant 5: no limit at all, `k = n`

When `k = n`, the window is as long as the whole list, and the front drop never happens for the first `n` ends. The same code works, in `O(n)`. But there is another way, and it is a common interview question: **the best stretch of the ring is either a stretch inside the list, or a stretch that wraps.** A stretch that wraps is the whole ring minus a stretch inside (the part it skips). So:

```text
answer = max( best stretch inside (Kadane),  total - worst stretch inside )
```

On the first sample, the total is `3 - 5 + 2 + 2 - 4 + 4 = 2`. The best inside is 4. The worst stretch inside is -5 (the single stop 2, or also `-5 2 2 -4`). So the wrapping best is `2 - (-5) = 7`, and the answer is `max(4, 7) = 7`. The same as our code prints for `k = 6`. There is one trap: if the worst stretch inside is the **whole** list (when every stop is negative), then `total - worst` is the empty stretch, which is not allowed. In that case use the Kadane answer alone. This trick is neat, but it only works for `k = n`; for smaller `k` it breaks (wrong turn 2), and our deque method covers both.

> **Note:** If you are asked a variant and you do not see the trick at once, go back to the three steps of this solution: can I cut the ring open, can I write the quantity as a difference of prefix sums, and what is the thing I need from the window? Almost every variant changes only one of these three steps.

## Writing The Solution

If the examples and the plan are done, this part is easy. The thinking was above; now it is only typing. Before we write, let's go through the sanity checks, one by one.

- Are the prefix sums 64-bit, over `m = n + k - 1` numbers taken with `i % n`? Yes.
- Is the new start `j - 1` pushed before the front is read, so a one-stop stretch is always there? Yes.
- Does the back pop use `>=`, so the newer of two equal prefix sums stays? Yes. (Strict `>` is also right, but it keeps more.)
- Is the front dropped while it is older than `j - k`, so the stretch has at most `k` stops? Yes. Not `j - k - 1`, not `<=`.
- Does `best` start below every possible total, not at 0? Yes. In C++ it is `LLONG_MIN`, in Java `Long.MIN_VALUE`.
- Is every index inside its array? The array `pre` has `m + 1` places, and `j` goes up to `m`. The deque array has at most `m` starts. Yes.
- For `n = k = 1`, the line has one number, `j = 1` gives that number, and it is printed even when it is negative? Yes.
- Does the code read `n` numbers and not `m`? Yes. Only the `i % n` reads the ring again.

[[code-tabs]]

> **Note:** The tabs above show the same solution in five languages. The C, Java and JavaScript versions keep the deque in an array with a `head` and a `tail`. Each start is written once at the tail, and the head only moves forward. This is the idea of the circular buffer from the queue chapter, without the circle, because at most `m` starts ever enter. C++ and Python use their built-in deque.

### The C++ solution, line by line

Here is the whole C++ program. After it, we walk through it from the top.

```cpp
#include <bits/stdc++.h>
using namespace std;

long long bestStretch(const vector<int>& a, int k) {
    int n = a.size();
    // Walk the ring twice: index i of the long line is stop i % n. Ends up to n + k - 1 are enough.
    int m = n + k - 1;
    vector<long long> pre(m + 1, 0);  // sums reach about 2 * 10^10: 64 bits
    for (int i = 0; i < m; i++) pre[i + 1] = pre[i] + a[i % n];
    // window holds start indices; their prefix sums grow from front to back.
    deque<int> window;
    long long best = LLONG_MIN;
    for (int j = 1; j <= m; j++) {
        while (!window.empty() && pre[window.back()] >= pre[j - 1]) window.pop_back();
        window.push_back(j - 1);
        // A start older than j - k would make the stretch longer than k stops.
        while (window.front() < j - k) window.pop_front();
        long long gain = pre[j] - pre[window.front()];  // viz: try
        if (gain > best) {
            best = gain;  // viz: better
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << bestStretch(a, k) << '\n';
    return 0;
}
```

**Lines 1 and 2.** `#include <bits/stdc++.h>` brings in all the standard tools, and `using namespace std;` lets us write `vector` instead of `std::vector`.

**Line 4.** The function `bestStretch` takes the list `a` by constant reference (no copy) and the limit `k`. It returns a `long long`, because the answer can reach `10^10`.

**Line 5.** `n` is the number of stops. `a.size()` is an unsigned number, and putting it in an `int` is fine because `n ≤ 10^5`.

**Lines 6 and 7.** The comment says what the next line does. `m = n + k - 1` is the length of the long line we need, as we found in the proof. For `n = 7` and `k = 3` it is 9.

**Line 8.** `pre` has `m + 1` places, all 0 at first. It is `vector<long long>`, so each place has 64 bits. This is the line that stops the `int` overflow (see the `int` row in Common mistakes below).

**Line 9.** The loop builds the prefix sums. Place `i + 1` is place `i` plus the stop `i % n`. When `i` goes past `n - 1`, the `% n` goes back to stop 0. This is how the doubled ring exists: we never copy the list, we only read it twice. After this loop, `pre[0] = 0` and `pre[j]` is the sum of the first `j` numbers of the long line.

**Lines 10 and 11.** `window` is a `std::deque<int>`. It holds start positions, not prefix sums. We can find the prefix sum of a start any time by `pre[start]`. The comment says the prefix sums grow from the front to the back.

**Line 12.** `best` starts at the smallest `long long`. So any real gain beats it.

**Line 13.** The loop over the ends, `j` from 1 to `m`. The end `j` means the stretch includes the number at place `j - 1` as its last stop.

**Line 14.** The back pop. While the deque is not empty and the prefix sum at its last start is `>=` the prefix sum at the new start `j - 1`, remove the last start. The check `!window.empty()` goes **first**, so we never read `back()` of an empty deque.

**Line 15.** Push the new start `j - 1` at the back. Now the deque is in growing order from front to back, and it is never empty.

**Lines 16 and 17.** The front drop. While the front start is older than `j - k`, remove it. The new start is in the deque, so this loop cannot empty it, and there is no empty check here.

**Line 18.** The gain: the prefix sum at the end minus the prefix sum at the front start. This is the biggest total of a stretch that ends at `j`.

**Lines 19 to 21.** If the gain beats `best`, update `best`. The comments `viz: try` and `viz: better` mark the lines that the dry-run picture follows.

**Line 23.** Return `best`.

**Lines 26 to 35.** `main` turns off the sync of `cin` with `scanf` and unties `cin` from `cout` (fast input), reads `n` and `k`, reads `n` numbers into `a`, and prints the answer with a new line. Reading `n` numbers is `O(n)`, and the fast input matters when `n = 10^5`.

Now the Java program.

### The Java solution, line by line

```java
import java.io.*;
import java.util.*;

public class Main {
    static long bestStretch(int[] a, int k) {
        int n = a.length;
        // Walk the ring twice: index i of the long line is stop i % n. Ends up to n + k - 1 are enough.
        int m = n + k - 1;
        long[] pre = new long[m + 1];  // sums reach about 2 * 10^10: 64 bits
        for (int i = 0; i < m; i++) pre[i + 1] = pre[i] + a[i % n];
        // The deque is an int array with a head and a tail: start indices, prefix sums growing.
        int[] window = new int[m + 1];
        int head = 0, tail = 0;
        long best = Long.MIN_VALUE;
        for (int j = 1; j <= m; j++) {
            while (tail > head && pre[window[tail - 1]] >= pre[j - 1]) tail--;
            window[tail++] = j - 1;
            // A start older than j - k would make the stretch longer than k stops.
            while (window[head] < j - k) head++;
            long gain = pre[j] - pre[window[head]];  // viz: try
            if (gain > best) {
                best = gain;  // viz: better
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(bestStretch(a, k));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
```

Java has no built-in deque with indexes that is faster than an array, and we know that every start enters once. So we use an `int` array as the deque, with two numbers, `head` and `tail`.

**Line 4.** The class must be called `Main`.

**Line 5.** `bestStretch` takes an `int[]` and the limit `k`, and returns a `long`. Java's `long` is 64 bits, so it holds `10^10`.

**Lines 6 to 10.** `n` is the length, and `m = n + k - 1`. `pre` is a `long[]` of `m + 1` places. The loop builds the prefix sums. The sum `pre[i] + a[i % n]` is a `long` plus an `int`, so Java makes it `long`, and nothing overflows. If `pre` were an `int[]`, this line would be the bug.

**Lines 11 to 13.** `window` is an `int[]` of `m + 1` places. `head` is the index of the front, and `tail` is the index just after the back, so the deque is the places `head` up to `tail - 1`. At first both are 0, so it is empty.

**Line 14.** `best` starts at `Long.MIN_VALUE`.

**Line 15.** The loop over the ends, same as in C++.

**Line 16.** The back pop. It is the same as C++, with two changes: the check "not empty" is `tail > head`, and "remove the last" is `tail--`. We do not erase anything from the array; moving `tail` back is enough, because the next push writes over the place.

**Line 17.** The push: write `j - 1` at the place `tail`, then move `tail` forward. The deque has at most `m` pushes in total, so `tail` never goes past `m`, and `m + 1` places are enough.

**Line 19.** The front drop (line 18 is its comment): while the start at `head` is older than `j - k`, move `head` forward. Again nothing is erased. `head` never passes `tail - 1`, because the newest start is not too old.

**Line 20.** The gain, as in C++.

**Lines 21 to 23.** Update `best`.

**Line 25.** Return it.

**Lines 28 to 34.** `main` uses our small `In` class, which reads numbers fast through a `BufferedReader` and a `StringTokenizer`. Never use `Scanner` for `10^5` numbers, because it is slow. It reads `n` and `k`, fills the array, and prints the answer.

> **Note:** A short check before you submit: run the program on the two samples and on `1 1 / -7`. It should print 7, -1 and -7. If the last one prints 0, your `best` starts at 0. If the first one prints 4, you forgot the ring. These three runs take one minute and catch most mistakes.

## Testing / Reflection

Let's watch the code on the first sample, `n = 6, k = 3, a = 3 -5 2 2 -4 4`. For each end on the doubled line, the deque gives the best start. We see the gain, and we see every time it beats the best so far: first 3, then 4, then 7. Use the slider to move one step at a time, and look at the deque at each step.

[[visual:chai-dry-run]]

Here is what to look for in the picture.

- At `j = 1` the gain is 3: the single stop 1. This is the first real total, so `best` becomes 3.
- At `j = 3` the deque has only start 2. The prefix sum there is `-2`, the smallest so far, so it pushed the starts 0 and 1 out of the back.
- At `j = 4` the gain is 4 (stops 3 and 4). This is the best stretch inside the list, which is what a solution with no wrap would print.
- At `j = 7` the gain is 7. The end is the position 6 of the long line, which is stop 1 again, so the stretch is stop 6 and stop 1. **This is the only place where the ring matters.** It is the step that a program with no doubling never reaches.

### What is the time complexity?

Building the prefix sums takes `m = n + k - 1` steps. The deque pass takes at most `m` pushes, at most `m` pops and drops together, and `m` gains. So the time is `O(n + k)`, which is `O(n)` because `k ≤ n`. The brute force is `O(n · k)`, and the heap method is `O(n log n)`.

Let's put the numbers next to each other for the largest input, `n = k = 10^5`:

| Method | Time | Steps | Verdict |
|---|---|---|---|
| Brute force, every start and length | `O(n · k)` | about `10^10` | too slow |
| Prefix sums and a min-heap | `O(n log n)` | about `3.4 · 10^6` | passes |
| Prefix sums and a monotonic deque | `O(n + k)` | about `6 · 10^5` | passes with room |

The heap count, `3.4 · 10^6`, is `2 · 10^5` operations times about 17 levels.

### What is the space complexity?

`O(n + k)`. The prefix sums have `m + 1` places, and the deque holds at most `m` starts. We could save the deque by keeping only the numbers that are alive (at most `k`), and we could save the prefix array by building each sum while we walk. But `10^5` numbers of 8 bytes is under 2 MB, so there is no need.

### Interesting observations

- **The ring costs one copy, nothing more.** Doubling turns a ring into a line, and the limit `k ≤ n` makes sure that a stretch never meets itself. We never hold a second array of earnings, only the prefix sums.
- **Rotating the list does not change the answer.** That is a cheap self-test. Rotate a random small ring and check that your program prints the same number. If it does not, your ring handling has a bug.
- **The deque here keeps a minimum, so its prefix sums grow from front to back.** For a window maximum they would fall. The code is the same except for one comparison. If you can write one, you can write the other, and our chapter's problem about the brightest diya on a ring is the maximum version of this very same window.
- **When the prefix sums only fall, the deque holds one start, and every stretch is one stop.** When they only rise, nothing is popped from the back, and only the window limit works. The real inputs are in between, and both ends of this scale are in our tests.
- **A wrong solution to one problem is the right solution to a neighbour.** The no-wrap code solves the straight road. The `k` fixed window solves "exactly `k` stops". The Kadane idea solves "any length". When a program fails, ask which problem it solves, and what the statement changed.
### Common mistakes

Here are the mistakes, with what each one does and a verdict.

| Mistake | What happens | Verdict |
|---|---|---|
| Doubling the array but stopping the ends at `n` | The wrapping stretch is never seen. Sample 1 prints 4, not 7. | Wrong answer |
| Starting `best` at 0 | A ring of losses prints 0. Sample 2 prints 0, not -1. | Wrong answer |
| `int` prefix sums | The sums wrap. For `n = 25000`, `k = 25000` and every stop `100000`, the answer is 2500000000, and the Java program with `int` sums prints 2147400000. | Wrong answer |
| Front dropped at `j - k - 1` | A stretch of `k + 1` stops. On `1 1 1 1` with `k = 2` it prints 3, not 2. | Wrong answer |
| Front dropped when `<= j - k` | A stretch of `k - 1` stops. On `1 1 1 1` with `k = 2` it prints 1, not 2. | Wrong answer |
| A fixed window of exactly `k` stops | Sample 1 prints 3, not 7. | Wrong answer |
| Kadane with no limit | `1 1 1 1` with `k = 2` prints 4, not 2. | Wrong answer |
| Reading the front before pushing the new start | The deque can be empty at the first step. | Crash or garbage |
| Checking `back()` before `!empty()` | Reads an empty deque. | Undefined behaviour |
| Using `>` instead of `>=` in the back pop | The deque keeps equal starts. The answer is the same. | Still correct |
| A line longer than `n + k - 1` | Extra ends are legal ring stretches. | Still correct, a bit slower |
| Trying every start | The brute force: about `5 · 10^9` steps at `n = 10^5`, `k = 5 · 10^4`. | Too slow |

> **Note:** Look at the "Still correct" rows. A change that does not break the answer is also worth knowing. It tells you which part of the code is the rule (the `>=` is a choice, the `j - k` is a rule) and which is a free choice. In an interview you can say: "I use `>=`, but `>` is also right; I chose it to keep the deque short."

### Edge cases our tests check

- One stop, earning or losing (`n = k = 1`).
- `k = 1`, where the answer is the best single stop, and `k = n`, where the whole ring is allowed.
- All stops negative, so the answer is the least bad one, and all stops equal.
- The best stretch that wraps from the last stop to the first, and a wrap that is needed to skip a bad stop in the middle.
- A case where `k + 1` stops would be better, so a window one too wide fails.
- A ring with alternating signs, where the best stretch is one stop.
- Rings of `10^5` stops with totals near `10^10`, which break `int`.
- Big `k` with big `n`, where trying every start runs out of time.

### Related problems

Each of these uses one of the three tools of this problem, so solving them makes the idea stronger.

- **Buy and sell the khoya within k days** (`mithai-buy-sell-within-k`): the straight-line cousin. For each sell day, the cheapest buy day in a window of `k` days is found by the same deque with the same drop rule. It is this problem without the ring and without the prefix sums, so it is the best one to try first.
- **Brightest diya in every arc** (`rangoli-diya-ring-brightest`): the ring is walked twice, with virtual indices, and a window maximum is kept. It is the "double the ring" and "deque" ideas without the prefix sums.
- **Strike-offs in the udhaar diary** (`udhaar-diary-strike-off`): prefix sums and a stack, with the idea that a repeated running sum means a zero-sum run. It shows the other side of prefix sums: equal values, not small values.
- **Redraw the brackets on the blackboard** (`blackboard-bracket-redraw`): the stack as a counter and the idea that every item is pushed and popped once. It trains the amortized argument that we used for `O(n + k)`.

### Interview follow-ups

- "Also print where the best stretch starts and how long it is." Keep the start from the front of the deque whenever `best` improves; the length is `j - front`. (Variant 1.)
- "At least `L` stops and at most `k`." The new start to add at step `j` is `j - L`, not `j - 1`. (Variant 2.)
- "Print the worst stretch." Negate the numbers. (Variant 3.)
- "No limit on the length, but still a ring." Then `k = n`, and the same code works. The Kadane trick (the total minus the worst stretch inside) also works, if you handle the all-negative case. (Variant 5.)
- "What if there is no ring?" Use `m = n`. (Variant 4.)
- "How would you test it?" Write the brute force, generate thousands of random rings of 1 to 8 stops with numbers from -6 to 6, and compare. Also rotate the ring and check the answer stays the same. Also test `k = 1` and `k = n`.
- "Each stop may be worked at most once, but Raju may work two separate stretches." This needs a small DP over the line on top of the window idea. It is a good next exercise.
- "Raju may now pass stop 1 more than once (`k > n` allowed)." Whole laps add the ring total `T`. If `T ≤ 0`, laps never help, so use `min(k, n)` with the same code. If `T > 0`, let `q = (k - 1) div n` and `k' = k - q · n`. The answer is the larger of `q · T + best(k')` and `(q - 1) · T + best(n)` (the second only if `q ≥ 1`), where `best(x)` is our answer with limit `x`.
- "The earnings change every evening, and the question is asked every evening." Then the prefix sums change too. A segment tree whose nodes store sum, best prefix, best suffix and best inside (and the same four for the minimum, for the wrapping case) answers each change in `O(log n)`, for the case without the limit `k`.

### Revision card

- **Idea:** double the ring, take prefix sums `P`, and for each end `j` the best stretch is `P[j]` minus the smallest `P[s]` for `j - k ≤ s ≤ j - 1`. A monotonic deque keeps that smallest value.
- **Cost:** `O(n + k)` time, `O(n + k)` space, each start pushed once and removed once.
- **Traps:** forgetting the wrap, starting the answer at 0, `int` sums, a window of `k + 1`, and trying every start.

**Reflection: this problem joined three tools of the revision. Doubling cut the ring open, prefix sums turned each stretch into a difference, and a monotonic deque kept the smallest prefix sum of a sliding window of starts, so every end was answered in `O(1)` amortized time.**
