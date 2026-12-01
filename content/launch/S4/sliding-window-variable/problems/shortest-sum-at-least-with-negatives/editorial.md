## Problem

**Given the profit or loss `a[1..n]` of `n` days and an amount `K`, find the length of the shortest block of consecutive days whose total is at least `K`. Days can be losses (negative). If no block reaches `K`, print `-1`.**

```
Input:
6 5
2 -1 2 -3 4 1

Output:
2
```

Days 5 and 6 give `4 + 1 = 5`, which reaches `K = 5` in 2 days. No single day is 5 or more, so 1 day is not enough. All 6 days also total `2 - 1 + 2 - 3 + 4 + 1 = 5`, but that block is 6 days long, and we want the shortest.

## Understand The Problem

Let's not jump to code. This problem looks exactly like one we solved in the lesson, "the shortest window with sum at least K". The lesson also said, at the end, that the trick breaks when numbers can be negative. This problem is that warning made real. So the first job is to understand **why** the old trick breaks, and only then to build the new one.

Let's take the statement apart.

- **A block is consecutive days.** Days 2, 3 and 4 form a block. Days 2 and 4 without day 3 do not.
- **A block has at least 1 day.** The empty block, with total 0, never counts.
- **The total includes the losses.** A rainy day with `-3` lowers the total of every block that contains it.
- **"At least `K`" includes equality.** A block with total exactly `K` reaches it. This is important: in Sample 1 the answer block totals exactly 5.
- **We print a length, not a total and not the days.** The answer is a count of days, between 1 and `n`, or `-1`.

> **Note:** In an interview, ask early: "Can the values be negative?" For sum problems, the answer changes the whole method. With only non-negative values, the 2-pointer window from the lesson is right and O(n). With negative values it is wrong, and you need prefix sums and a deque. Many people lose this problem because they never ask.

The shape of the solution, before we know it:

```
read n, K and a[1..n] -> find the shortest block with total >= K -> print its length or -1
```

### Questions about the input

- How many days? **From 1 to 2 · 10^5.** So O(n^2) is about 2 · 10^10 steps: too slow. We need about O(n) or O(n log n).
- How big is a day? **From -10^9 to 10^9.** It can be 0, it can be negative, and it can be large.
- How big is `K`? **From 1 to 10^15.** `K` does not fit in a 32-bit `int`, so we read it into `long long` (C++) or `long` (Java).
- Is `K` ever 0 or negative? **No, `K ≥ 1`.** So a block with total 0 never reaches `K`, and a block of only losses never reaches it either.
- Can every day be a loss? **Yes.** Then no block reaches `K` and the answer is `-1`.

### Questions about the output

- What is printed? **1 integer: the length.** Between 1 and `n`, or `-1`.
- Can the answer be `n`? **Yes,** when only the whole array reaches `K`. For example `2 2 2 2 2` with `K = 10`.
- How big can a block total get? Up to `2 · 10^5 · 10^9 = 2 · 10^14` in size. **That needs 64 bits.** An `int` holds only up to `2,147,483,647`, about `2.1 · 10^9`, so 3 days of `10^9` already overflow it.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few inputs by hand. We will need them later to test every idea.

**Example 1:** Sample 1, `a = 2 -1 2 -3 4 1`, `K = 5` → `2`.

**Why this example?** It has losses in the middle, an answer block at the very end, and a longer block (the whole array) that also reaches `K`. It is also the example that breaks the plain window from the lesson, as we will see in a moment.

**Example 2:** `a = 4 -2 5 2`, `K = 10` → `-1`.

**Why this example?** No block reaches `K`. The best total is 9, from all 4 days. It checks that we print `-1` and not 0 or `n`.

**Example 3:** `a = -4 3 3 -1 4`, `K = 6` → `2`.

**Why this example?** The very first day is a loss. Every block that starts on day 1 carries that `-4`. Days 2 and 3 give `3 + 3 = 6`. A method that cannot "throw away" a loss at the front fails here.

**Example 4:** `a = 3 -10 2 2`, `K = 4` → `2`.

**Why this example?** A gain, then a crash, then a recovery. The best block, days 3 and 4, starts right after the crash. Any start before the crash carries the `-10`. This is the input that breaks a deque without back pops, as we will see.

Let's start from day 1 and solve Example 1 by hand, the slow and honest way: for each first day, add days until the total reaches 5.

- Start at day 1: `2`, `2 - 1 = 1`, `1 + 2 = 3`, `3 - 3 = 0`, `0 + 4 = 4`, `4 + 1 = 5`. It reaches 5 at day 6: length 6.
- Start at day 2: `-1`, `1`, `-2`, `2`, `3`. Never reaches 5.
- Start at day 3: `2`, `-1`, `3`, `4`. Never.
- Start at day 4: `-3`, `1`, `2`. Never.
- Start at day 5: `4`, `5`. Reaches 5 at day 6: length 2.
- Start at day 6: `1`. Never.

The shortest is 2. Notice that from a start, we can stop at the first day where the total reaches `K`: any later end gives a longer block from the same start, so it can never be shorter.

Observations:

- **For a fixed start, the first end that reaches `K` is the best end.** Later ends only make the block longer.
- **Totals do not grow steadily.** From day 1 the total goes `2, 1, 3, 0, 4, 5`: up, down, up, down. Adding a day can lower the total.
- **A loss at the start of a block only hurts.** In Example 3 every block that starts with the `-4` is worse than the same block without it.

### A wrong turn: the plain window

The lesson taught a template for "shortest window with sum at least K":

```
l = 0, sum = 0
for r = 0 .. n - 1:
    sum += a[r]
    while sum >= K:
        best = min(best, r - l + 1)
        sum -= a[l]; l++
```

Let's run it on Example 1. `sum` goes `2, 1, 3, 0, 4`, never reaching 5. At `r = 5` (day 6) `sum = 5`: record length 6, then drop `a[0] = 2`, and `sum = 3`, which is below 5, so the window stops shrinking. The loop ends and prints **6. But this gives the wrong answer!** The answer is 2.

What went wrong? The window `[day 2 .. day 6]` has total 3. The template thinks "the sum is below `K`, so dropping more days from the front can only make it smaller". That is true when every day is 0 or more. Here day 2 is `-1` and day 4 is `-3`. Dropping them **raises** the total: days 5 and 6 alone give 5. The template never looks at them.

Example 3 is even worse. `sum` goes `-4, -1, 2, 1, 5`, never reaching 6, so the template prints `-1`, while days 2 and 3 give 6. The `-4` at the front is never dropped, because the template drops days only when the sum is already big enough.

**Lesson: the shrinking window works because, with non-negative values, a longer window never has a smaller sum.** That one fact lets it say "if this window is too small, every window inside it is too small too". With a negative value inside, a window inside can have a **bigger** sum than the window around it. The fact is gone, and the template with it.

### A second wrong turn: restart when the sum goes below 0

A natural repair: "a negative running sum at the front only hurts, so when the sum drops to 0 or below, throw the whole window away and start fresh at the next day." This is the idea behind Kadane's algorithm for the best sum, so it feels right.

It does fix Example 3: the `-4` makes `sum = -4 ≤ 0`, so the window restarts at day 2, then `3`, `6`, and 6 reaches `K`: length 2. It also fixes Example 4. But try `a = 2 -1 4`, `K = 4`. `sum` goes `2`, `1`, `5`. At day 3, `5 ≥ 4`: record length 3. Drop day 1: `sum = 3`, below 4, so the window stops. It prints **3. But this gives the wrong answer!** Day 3 alone is `4`, length 1.

The window `[day 2, day 3]` totals 3, below `K`. Dropping day 2, a loss, raises it to 4. The restart rule only throws away a front that is negative **as a whole**, so it cannot see that a shorter piece inside the window is better. Patching the template rule by rule does not end: for every rule there is an input with a loss in a slightly different place.

**Lesson: when the window's sum is not monotone, the decision "shrink or not" cannot be made from the window's sum alone. We need a way to compare all possible starts for an end, quickly.**

### Prefix sums turn blocks into pairs

Here is the change of view. Let `p[j]` be the total of the first `j` days:

```
p[0] = 0
p[j] = a[1] + a[2] + ... + a[j]
```

Then the block of days `i + 1` to `j` totals `p[j] - p[i]`. Every block is a pair `i < j` of prefix positions, and its length is `j - i`. For Example 1:

| j | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| a[j] | - | 2 | -1 | 2 | -3 | 4 | 1 |
| p[j] | 0 | 2 | 1 | 3 | 0 | 4 | 5 |

The answer block, days 5 to 6, is the pair `i = 4`, `j = 6`: `p[6] - p[4] = 5 - 0 = 5`, length `6 - 4 = 2`.

Now the question becomes: **find a pair `i < j` with `p[j] - p[i] ≥ K` and `j - i` as small as possible.** Rewrite the condition: `p[i] ≤ p[j] - K`. So:

**For each end `j`, we want the latest start `i < j` whose `p[i]` is at most `p[j] - K`.** A late start means a short block. A low `p[i]` means a big total.

Notice that the `p` array also explains the wrong turns. `p` goes `0, 2, 1, 3, 0, 4, 5`. It goes down at every loss. The plain window assumed `p` only goes up, so that "an earlier start is always at least as good as a later one for the total". With `p` going down at day 4, the later start `i = 4` has a **lower** `p` than the earlier starts `i = 1, 2, 3`, so it gives a bigger total and a shorter block at the same time. The plain window never considers it.

**A picture that helps.** Draw `p` as a line chart: day `j` on the x-axis, `p[j]` on the y-axis. A profit day moves the line up, a loss moves it down. A block from start `i` to end `j` reaches `K` exactly when the point at `j` is at least `K` higher than the point at `i`. So the question is: **which 2 points on the chart, the left one at least `K` below the right one, are closest together in x?** For Example 1 the line goes `0, 2, 1, 3, 0, 4, 5`. The deep valley at `x = 4` (height 0) and the end at `x = 6` (height 5) are 5 apart in height and only 2 apart in x. The plain window walks its left pointer from the far left, along the high ground, and never reaches that valley.

### Brute force

The plainest correct idea follows the hand run: for every first day, add days until the total reaches `K`, and stop there.

```
best = -1
for l = 1 .. n:
    total = 0
    for r = l .. n:
        total += a[r]
        if total >= K:
            best = (best == -1) ? r - l + 1 : min(best, r - l + 1)
            break
print best
```

It is clearly correct: every block is a pair `(l, r)`, and for each `l` it finds the first `r` that reaches `K`, which is the shortest block starting at `l`. `total` must be 64-bit.

How slow is it? When some block reaches `K` early from every start, the inner loop stops fast. But when few blocks reach `K`, or none, the inner loop runs to the end from every start. That is `n + (n - 1) + ... + 1 = n(n + 1) / 2` steps, about `2 · 10^10` for `n = 2 · 10^5`. In C++ that is far more than 1 second. Our hidden tests include a year of losses (no block reaches `K`) and a run of `+1` days with `K = n` (only the whole array reaches `K`), and the C++ brute force needs many seconds on them.

Where is the waste? For a fixed end `j`, the brute force tries every start. But most starts are hopeless: a start that is both earlier and higher than another start can never be the answer. Let's make that precise.

### Better

Fix an end `j`. Compare 2 starts `i1 < i2` with `p[i1] ≥ p[i2]`. The start `i2` is later (shorter block) **and** not higher (total at least as big). So for **every** end `j > i2`, the pair `(i2, j)` is at least as good as `(i1, j)`: if `(i1, j)` reaches `K`, so does `(i2, j)`, and it is shorter. **The start `i1` is dominated forever.** We can delete it.

What is left after deleting all dominated starts? A list of starts where later starts have strictly larger `p`. The list is increasing in both index and `p`. For Example 1, after reading `j = 0 .. 5`, the starts left are `4, 5` with `p = 0, 4`. The starts `0, 1, 2, 3` were all dominated by start 4, whose `p` is 0.

We can keep this list as a stack while we walk `j` from 0 to `n`: before adding `j`, pop every start at the top whose `p` is at least `p[j]` (each of them is dominated by `j`), then push `j`. And for each end `j`, because `p` increases along the list, the starts with `p[i] ≤ p[j] - K` form a prefix of the list. The best one is the last start of that prefix, which a binary search finds in O(log n).

That gives O(n log n), fast enough for 2 · 10^5 days. But there is one more observation, and it removes the `log`.

### Optimal

Here is the second observation. Suppose start `i` is the front of the list (the oldest start still there), and for the current end `j` we have `p[j] - p[i] ≥ K`. We record the length `j - i`. Can start `i` ever give a **shorter** block with a later end `j' > j`? No: `j' - i > j - i`. **So after we use start `i` once, it is used up, and we can delete it from the front.**

Now put both deletions together. The list needs 2 open ends: we delete dominated starts from the back, and used-up starts from the front. A structure with fast insert and delete at both ends is a **deque** (double-ended queue). For each end `j`, in order `j = 0, 1, ..., n`:

1. **Front pops:** while the deque is not empty and `p[j] - p[front] ≥ K`, record `j - front` as a candidate answer and pop the front.
2. **Back pops:** while the deque is not empty and `p[back] ≥ p[j]`, pop the back. Those starts are dominated by `j`.
3. **Push:** push `j` at the back. It is a start for future ends.

At the end, the smallest recorded length is the answer, or `-1` if nothing was recorded.

Why do the front pops find the best start for `j`? Because `p` increases along the deque, the starts that reach `K` with end `j` (those with `p[i] ≤ p[j] - K`) form a front part of the deque. We pop them one by one, and the last one we pop is the latest of them, the best start for this `j`. We record every one of them, and the minimum takes care of the rest. The earlier ones in that front part are used up anyway.

But wait: could a start popped at end `j` have been the best start for some later end? It would give a longer block with that end, and we already recorded the shorter one. So nothing is lost.

And could a start popped from the back have been needed? It is dominated by `j`, which stays in the deque until it is either used (its block is recorded) or dominated itself by an even later and lower start. Either way, whatever the popped start could do, a start still in the deque does at least as well.

Let's walk Example 1, `K = 5`. Remember `p = 0, 2, 1, 3, 0, 4, 5`.

| j | p[j] | front pops | back pops | deque after push | best |
|---|---|---|---|---|---|
| 0 | 0 | - | - | 0 | none |
| 1 | 2 | `2 - 0 = 2 < 5` | `0 < 2`, none | 0, 1 | none |
| 2 | 1 | `1 - 0 < 5` | `p[1] = 2 ≥ 1`: pop 1 | 0, 2 | none |
| 3 | 3 | `3 - 0 < 5` | none | 0, 2, 3 | none |
| 4 | 0 | `0 - 0 < 5` | pop 3, pop 2, pop 0 | 4 | none |
| 5 | 4 | `4 - 0 < 5` | none | 4, 5 | none |
| 6 | 5 | `5 - 0 = 5 ≥ 5`: record 2, pop 4; `5 - 4 < 5` | none | 5, 6 | 2 |

The answer is 2, matching the hand run. Look at `j = 4`: `p[4] = 0` is as low as `p[0]`, so even start 0 leaves. On a tie, the newer start wins, because it gives a shorter block with the same total. That is why the back pop uses `≥`, not `>`.

Let's also walk Example 4, `a = 3 -10 2 2`, `K = 4`. `p = 0, 3, -7, -5, -3`.

- `j = 0`: push 0. Deque: 0.
- `j = 1`, `p = 3`: `3 - 0 < 4`. No back pop (`0 < 3`). Deque: 0, 1.
- `j = 2`, `p = -7`: `-7 - 0 < 4`. Back pops: `p[1] = 3 ≥ -7`, pop; `p[0] = 0 ≥ -7`, pop. Deque: 2.
- `j = 3`, `p = -5`: `-5 - (-7) = 2 < 4`. No back pop. Deque: 2, 3.
- `j = 4`, `p = -3`: `-3 - (-7) = 4 ≥ 4`: record `4 - 2 = 2`, pop 2. `-3 - (-5) = 2 < 4`. Deque: 3, 4.

The answer is 2: days 3 and 4. The crash at day 2 made start 2 the lowest point, and the back pops cleared the old, higher starts 0 and 1 out of its way.

One more walk, Example 3, `a = -4 3 3 -1 4`, `K = 6`, because its loss is on day 1. `p = 0, -4, -1, 2, 1, 5`.

- `j = 0`: push 0. Deque: 0.
- `j = 1`, `p = -4`: `-4 - 0 < 6`. Back pop: `p[0] = 0 ≥ -4`, so start 0 leaves. Deque: 1.
- `j = 2`, `p = -1`: `-1 - (-4) = 3 < 6`. Deque: 1, 2.
- `j = 3`, `p = 2`: `2 - (-4) = 6 ≥ 6`: record `3 - 1 = 2`, pop 1. `2 - (-1) = 3 < 6`. Deque: 2, 3.
- `j = 4`, `p = 1`: `1 - (-1) = 2 < 6`. Back pop: `p[3] = 2 ≥ 1`, pop 3. Deque: 2, 4.
- `j = 5`, `p = 5`: `5 - (-1) = 6 ≥ 6`: record `5 - 2 = 3`; best stays 2. Pop 2. `5 - 1 = 4 < 6`. Deque: 4, 5.

The answer is 2, days 2 and 3. Notice what happened at `j = 1`: the loss on day 1 made start 1 lower than start 0, so start 0, "the block that includes the `-4`", left at once. That is exactly the "throw away the loss at the front" step that the plain window could not do. And at `j = 5` a second block reaching `K` was found, days 3 to 5 with `3 - 1 + 4 = 6`, but it is 3 days long, so the minimum keeps 2.

**And without the back pops?** The deque would keep starts 0, 1, 2, 3 in order. At `j = 4` the front is start 0, with `p[4] - p[0] = -3 < 4`, so the front loop stops at once, and start 2 behind it is never looked at. The program prints `-1`. The back pops are not an optimisation; they are what keeps `p` increasing along the deque, and the front loop relies on that order to stop early. On Sample 1 the same mistake prints 6.

> **Note:** The deque, and the "monotonic deque" idea in general, is taught fully in S5 with its own chapter: the sliding-window maximum, how to keep a deque sorted, and why each index is pushed and popped at most once. Here you need only the 3 steps above. In C++ it is `std::deque<int>`, in Java `ArrayDeque<Integer>`, and in C or JavaScript a plain array with 2 indexes, `head` and `tail`, works just as well.

**Why is it O(n)?** Every index `0..n` is pushed exactly once. Each pop, from the front or the back, removes an index that was pushed, so there are at most `n + 1` pops in total, over the whole run. The `while` loops can run many times for 1 value of `j`, as at `j = 4` in Example 1, but those pops are paid for by earlier pushes. The total work is O(n). This is the same amortised argument as the lesson's window: each element enters once and leaves once.

**C++.**

```cpp
vector<long long> p(n + 1, 0);
for (int i = 0; i < n; i++) p[i + 1] = p[i] + a[i];
int best = n + 1;
deque<int> dq;
for (int j = 0; j <= n; j++) {
    while (!dq.empty() && p[j] - p[dq.front()] >= k) {
        best = min(best, j - dq.front());
        dq.pop_front();
    }
    while (!dq.empty() && p[dq.back()] >= p[j]) dq.pop_back();
    dq.push_back(j);
}
// print best <= n ? best : -1
```

`best = n + 1` means "nothing found yet". It is a length no block can have, so at the end `best <= n` tells us a block was found. Always check `!dq.empty()` before `front()` or `back()`: on an empty `std::deque` they are undefined behaviour, which may crash or quietly read garbage.

**Java.**

```java
long[] p = new long[n + 1];
for (int i = 0; i < n; i++) p[i + 1] = p[i] + a[i];
int best = n + 1;
ArrayDeque<Integer> dq = new ArrayDeque<>();
for (int j = 0; j <= n; j++) {
    while (!dq.isEmpty() && p[j] - p[dq.peekFirst()] >= k) {
        best = Math.min(best, j - dq.pollFirst());
    }
    while (!dq.isEmpty() && p[dq.peekLast()] >= p[j]) dq.pollLast();
    dq.addLast(j);
}
// print best <= n ? best : -1
```

`peekFirst()` and `peekLast()` return `null` on an empty deque, and unboxing `null` throws a `NullPointerException`, so the `isEmpty()` checks matter here too. `k` is a `long`, and `p` is `long[]`, so `p[j] - p[...]` is computed in 64 bits.

**Why is it correct, in 1 paragraph?** Take the true answer, the pair `(i*, j*)` with `p[j*] - p[i*] ≥ K` and `j* - i*` smallest. When `j = j*`, is `i*` or something at least as good still in the deque? If `i*` was popped from the back, it was dominated by a later, not higher start `i'` with `i' < j*`, which gives a shorter block with the same end and a total at least as big, which contradicts that `(i*, j*)` is the shortest. If `i*` was popped from the front at an earlier end `j < j*`, then `(i*, j)` was recorded, and it is shorter than `(i*, j*)`, again a contradiction. So `i*` is still in the deque at `j = j*`. Every start in front of it has a smaller `p`, so it also reaches `K` with `j*` and gets popped and recorded, and then `i*` itself reaches the front and is recorded with length `j* - i*`. The minimum is found.

**Complexity boxes.** The brute force is O(n^2). Sorting the prefix totals loses the order of days, which we need for the lengths. The stack with binary search is O(n log n). The deque is O(n), and we cannot do better, because we must read all `n` numbers.

## Writing The Solution

If the 3 steps and the table are clear, the code is short. Sanity checks first:

- Is `p` of size `n + 1`, with `p[0] = 0`, so that blocks starting on day 1 are the pair `(0, j)`?
- Is index 0 pushed into the deque, at `j = 0`, before any end is checked?
- Are `p`, `K` and every difference `p[j] - p[i]` 64-bit?
- Does the front loop compare `p[j] - p[front] >= K`, with `>=`, so that a total exactly `K` counts?
- Does the back loop pop on `p[back] >= p[j]`, with `>=`, so that on a tie the newer start stays?
- Are both loops guarded by "the deque is not empty"?
- Is the order right: front pops, then back pops, then push?
- Is "nothing found" printed as `-1`?

**Why this order of the 3 steps?** The front pops for end `j` must happen before `j` is pushed, because a block needs at least 1 day: `j` cannot be a start for its own end, and the pair `(j, j)` would be the empty block. The back pops come after the front pops so that a start which reaches `K` with end `j` is always recorded before anything else can remove it. Could the back loop remove such a start first, if we swapped them? Only if `p[j] - p[i] ≥ K` and `p[i] ≥ p[j]` hold at once, which means `K ≤ p[j] - p[i] ≤ 0`. Our `K ≥ 1` rules that out, so here the swap would be harmless. Keep the order "front, back, push" anyway: it is the natural order, and it stays correct if a follow-up allows `K ≤ 0`.

**About the input size.** The largest tests have 2 · 10^5 days, about 600 KB of input. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`). The output is 1 number, so output speed does not matter here.

**About `K` in each language.** `K` can be `10^15`. In C++ read it into `long long`; in Java into `long` with `Long.parseLong`; in C with `%lld`. In Python every integer is exact. In JavaScript, `Number` holds every whole number up to `2^53 ≈ 9 · 10^15` exactly, and our prefix totals stay below `2 · 10^14` in size, so `Number` is safe; a `Float64Array` for `p` keeps it fast.

**Test it against the brute force.** A short stress loop, random arrays of length up to 10 with values from -9 to 9 and `K` from 1 to 20, compared with the brute force, finds the plain-window bug at once and the missing back pops within a few tries. It will not find an `int` overflow, because small values give small totals; that needs a test with values near `10^9` on purpose. Our hidden tests have 65,000 days of `10^9` each.

[[code-tabs]]

The C++ and Java code follow the 3 steps line by line. The C and JavaScript versions use a plain array `dq` with 2 indexes: the deque is `dq[head .. tail - 1]`, a front pop is `head++`, a back pop is `tail--`, and a push is `dq[tail++] = j`. Because every index is pushed once, an array of size `n + 1` is always enough, and `head` never passes `tail`. The Python version uses `collections.deque`, whose `popleft()` is O(1); popping index 0 of a plain Python `list` would be O(n) each time and would make the whole thing O(n^2).

## Testing / Reflection

Let's run the code on Sample 1. We watch each start join the deque, the back pops clear out starts that can never win, and the front pop record the answer at the last day.

[[visual:repair-money-dry-run]]

The deque grows to `0, 2, 3`, then the low point `p[4] = 0` clears it to just `4`. At the end `j = 6`, start 4 gives `5 - 0 = 5` and the answer 2 is printed.

**Time complexity:** O(n) to build `p`, and O(n) for the deque walk, because each of the `n + 1` indexes is pushed once and popped at most once. So O(n) in all, about `10^6` simple steps for `n = 2 · 10^5`, against about `2 · 10^10` for the brute force.

**Space complexity:** O(n) for `p` and the deque.

Interesting observations:

- **The plain window needs monotone prefix sums.** With non-negative values `p` never goes down, the latest start that reaches `K` only moves right, and 1 pointer `l` is enough. With losses `p` goes up and down, and the set of good starts is not a simple range any more.
- **Domination is the key idea.** An earlier start that is not lower than a later start is useless forever. Throwing away useless candidates is what turns a list of all starts into a short, sorted deque.
- **"Used up" is the second key idea.** Once a start has reached `K`, later ends can only lengthen its block. So it can leave from the front.
- **The deque holds the lower-left staircase of the prefix totals.** Indexes go up and `p` goes up along it. Every new low point clears out everything above it.
- **The answer can be the whole array, or 1 day.** Both are tested: `+1` on every day with `K = n`, and any single day of at least `K`.
- **A 0-total block never reaches `K` here,** because `K ≥ 1`. If a follow-up allows `K ≤ 0`, the empty block and the order of the steps need care.

How we tested it:

- The brute force, trying every first day, checked every small test.
- Samples 1 and 3 and a hidden test with a loss at the front catch the plain window.
- A gain, a crash and a recovery, repeated many times, catches a deque without back pops.
- Totals equal to `K` exactly, and equal prefix totals, check `>=` in both loops.
- 65,000 days of `10^9` with `K = 6.5 · 10^13`, and `K = 3 · 10^9` with 3 days of `10^9`, catch an `int` prefix.
- 2 · 10^5 days of losses, and 2 · 10^5 days of `+1` with `K = n`, catch the O(n^2) brute force.
- `K = 10^15`, above any possible total, checks the `-1` case at the largest `K`.

Common mistakes:

- Using the plain shrinking window from the lesson; it is correct only without negative values.
- Forgetting the back pops, so the deque is not sorted and the front loop stops too early.
- Popping the back with `>` instead of `>=`; this is still correct but keeps useless starts. Popping the front with `>` instead of `>=` is wrong: a total exactly `K` must count.
- Keeping `p` or `K` in a 32-bit `int`.
- Forgetting `p[0] = 0` or not pushing index 0, so blocks that start on day 1 are never found.
- Calling `front()` on an empty `std::deque`, or popping index 0 of a Python list in a loop.

Related problems in this chapter: `shortest-stretch-reach-target` (the same question with only non-negative values, where the plain window is right), `budget-longest-stretch` (the longest window with a sum limit) and `min-window-all-letters` (a shortest window where the condition is about counts, not sums).

Interview follow-ups:

- **What if all values are known to be non-negative?** Then `p` never decreases and the plain 2-pointer window is enough, with O(1) extra space. Say this first: it shows you know why the deque is needed.
- **What if we want the longest block with total at least `K`?** For each end `j` we now want the earliest start with `p[i] ≤ p[j] - K`. Keep the prefix minimum: the earliest starts with small `p` form a decreasing staircase from the left, and a binary search or a 2-pointer walk from the right finds the answer in O(n log n) or O(n).
- **What if we want the number of blocks with total at least `K`?** Count, for each `j`, the starts with `p[i] ≤ p[j] - K`. That needs an order-statistics structure, a Fenwick tree over sorted prefix totals or a merge sort count, in O(n log n).
- **What if the condition is "at most `K`" instead?** Flip the signs: a block with total at most `K` is a block of `-a` with total at least `-K`, so the same deque works on the negated array.
- **What if the days arrive one by one as a stream?** The deque method already reads each day once and keeps only the deque, so it works on a stream; only `p[j]` for the indexes in the deque must be stored.

**Revision card:** prefix totals `p[0..n]`, 64-bit; deque of starts with `p` strictly increasing; for each end `j`: pop the front while `p[j] - p[front] >= K` (record `j - front`), pop the back while `p[back] >= p[j]`, push `j`; answer the minimum or `-1`; O(n).

**When a window's sum can go down as the window grows, stop moving 2 pointers and start comparing prefix totals: keep only the starts that could still win.**
