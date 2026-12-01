## Problem

**`n` shows run over minute ranges `[l, r]`, both ends included. `q` visitors arrive at minutes `t`. For each visitor, in the input order, print the length `r - l + 1` of the shortest show running at their minute, or `-1` if none is running.**

```text
Input          Output
4 5            3
1 10           10
3 5            10
4 8            1
12 12          -1
4 9 2 12 11
```

At minute 4, three shows run and `3 5` is the shortest. At minute 9 only `1 10` is left. At minute 11 nothing runs.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a ladder problem with a hidden topic. Two clues stand out: "shows over ranges of minutes" (intervals) and "the shortest one, again and again" (a heap). When a problem asks many questions about a set that changes in a fixed direction, try answering the questions **sorted**, not in the order they are asked. That is called answering **offline**.

Let's break the statement into its **key parts**:

- A show is an interval `[l, r]`. It is running at minute `t` exactly when `l ≤ t ≤ r`. The end minute **counts**.
- The length of a show is `r - l + 1`, the number of minutes it runs.
- Each visitor asks one question: the **smallest length** among shows running at minute `t`.
- If no show runs at `t`, the answer is `-1`.
- Answers are printed in the **input order** of the visitors.
- Up to `100000` shows and `100000` visitors, minutes up to `10^9`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<long long> shortestShows(vector<pair<long long, long long>> shows, const vector<long long>& times);
```

### Questions about the input

- Are the shows sorted? **No.** Neither the shows nor the visitors.
- Can two shows be the same? **Yes.** That is fine; both have the same length.
- Can a show last one minute? **Yes**, when `l = r`. Its length is 1.
- Can minutes be as large as `10^9`? **Yes.** So we cannot make an array with one cell per minute.

### Questions about the output

- One line per visitor? **Yes**, `q` lines, in the input order.
- Can two visitors share a minute? **Yes**, and they get the same answer.
- Which show if several have the shortest length? It does not matter: only the **length** is printed.

### Questions about the speed

- Can every visitor scan every show? That is `n · q`, up to `10^10` checks. **No.**
- Can we mark minutes in an array? Minutes go up to `10^9`. **No**, not directly.
- So we need about `(n + q) log n` work: sorting plus a heap.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
shows: 1 10, 3 5, 4 8, 12 12     times: 4 9 2 12 11   ->  3 10 10 1 -1
```

**Why this example?** It is the first sample. Minute 4 sees three shows at once. Minute 9 comes after two of them ended. Minute 11 falls in a gap, and minute 12 hits a one-minute show. The times are also **not sorted**, so printing in the wrong order shows up at once.

```text
shows: 5 9, 7 11, 9 9, 1 100     times: 9 10 12 100 101   ->  1 5 100 100 -1
```

**Why this example?** It is the second sample, and it tests the end minute. At minute 9 both `5 9` and `9 9` end, but they still run in minute 9. If a code treats `r` as "already over", minute 9 would answer 5 instead of 1. Minute 100 is the last minute of `1 100`, and minute 101 is just after it.

```text
shows: 1 100, 40 60, 50 50       times: 50 40 60 61   ->  1 21 21 100
```

**Why this example?** Nested shows. The tiny show `50 50` sits inside `40 60`, which sits inside `1 100`. At minute 50 the answer is 1; at 40 and 60 it is 21; at 61 only the big show is left, so the answer is 100. Nested shows check that a short show inside a long one wins while it runs and disappears as soon as it ends.

### Which tool, and why

The clues point to two S5 tools at once. **Intervals and a sweep**: sort the shows by start and move through time in one direction. **A heap with lazy deletion**: among the shows that have started, we want the smallest length, again and again, while some of them quietly expire. Neither tool alone is enough. A sweep without a heap must search the started shows each time. A heap without the sweep has no order in which shows can be added and removed. Together, they give `O((n + q) log n)`.

### Brute force

For every visitor, look at every show:

```text
for each visitor t:
    best = -1
    for each show (l, r):
        if l <= t <= r and (best == -1 or r - l + 1 < best):
            best = r - l + 1
    print best
```

It is obviously right and it is our `brute.py`. But with `n = q = 100000` that is `10^10` checks. Even our smaller anti tests (36000 shows and 72000 visitors, kept small so the input file stays under 1 MB) need `2.6 · 10^9` checks, and the C++ version runs for several seconds.

### Optimal

**Step 1: answer the visitors in time order.** The answers do not depend on each other. So we may answer them in any order we like, if we remember where each answer goes. Sort the visitor indexes by time, answer in that order, and write each answer to `ans[j]`, where `j` is the visitor's position in the input. At the end, print `ans` from `0` to `q - 1`.

Why is time order nice? Because as `t` grows, the set of running shows changes in a very simple way:

- a show **joins** when `t` reaches its `l`;
- a show **leaves** when `t` passes its `r`, and it never comes back, because `t` only grows.

**Step 2: shows join in order of start.** Sort the shows by `l`. Keep a pointer `k` into this sorted list. Before answering time `t`, move every show with `l ≤ t` into a pool and advance `k`. Every show joins the pool exactly once.

**Step 3: the pool is a min-heap by length.** We need the smallest length among the pool's shows that are still running. Put each show in a min-heap as the pair `(length, end)`. The top is the shortest show in the pool.

**Step 4: lazy deletion.** Some shows in the pool have already ended. We do not search for them. We only care whether the **top** has ended. If the top's `end < t`, it is over, now and for every later visitor, so we pop it and look at the new top. We stop when the top is still running (`end ≥ t`) or the heap is empty. Ended shows deeper in the heap stay there; they do no harm, because the top is the only one we read, and when one of them reaches the top, it will be popped then.

```text
sort shows by l; sort visitor indexes by t
k = 0
for each visitor j in time order:
    t = times[j]
    while k < n and shows[k].l <= t: push (length, r) of shows[k]; k += 1
    while heap not empty and top.r < t: pop
    ans[j] = top.length if heap not empty else -1
print ans in input order
```

**Step 5: why the top is the right answer.** After the popping loop, the top is running (`l ≤ t` because it joined, `r ≥ t` because it was not popped). Is it the shortest running show? Every running show has `l ≤ t`, so it has joined the heap. It has not been popped, because a pop happens only to a show whose `r` was below some earlier or current time, and a running show has `r ≥ t`. So every running show is in the heap. The top has the smallest length of everything in the heap, so it is at most the length of any running show. And it is running itself. So it is the shortest running show.

That last check, "it is running itself", is why we must pop until the top is alive. A heap whose top is an ended show would answer with a show that is not on stage.

### Hand run of the first sample

The visitors sorted by time are minutes `2, 4, 9, 11, 12` (input positions `2, 0, 1, 4, 3`). The shows sorted by start are `1 10, 3 5, 4 8, 12 12`.

```text
t = 2:  push (10, 10)                    heap top (10, 10) -> ans[2] = 10
t = 4:  push (3, 5), push (5, 8)         heap top (3, 5)   -> ans[0] = 3
t = 9:  top (3, 5): 5 < 9, pop
        top (5, 8): 8 < 9, pop           heap top (10, 10) -> ans[1] = 10
t = 11: top (10, 10): 10 < 11, pop       heap empty        -> ans[4] = -1
t = 12: push (1, 12)                     heap top (1, 12)  -> ans[3] = 1
ans = 3 10 10 1 -1
```

That matches the expected output, printed in input order.

### Hand run of the second sample

The second sample is the one about end minutes. The visitors are already in time order: `9, 10, 12, 100, 101`. The shows sorted by start are `1 100, 5 9, 7 11, 9 9`.

```text
t = 9:   push (100, 100), (5, 9), (5, 11), (1, 9)
         top (1, 9): 9 < 9? no, keep          -> ans[0] = 1
t = 10:  top (1, 9): 9 < 10, pop
         top (5, 9): 9 < 10, pop
         top (5, 11): 11 < 10? no             -> ans[1] = 5
t = 12:  top (5, 11): 11 < 12, pop
         top (100, 100)                       -> ans[2] = 100
t = 100: top (100, 100): 100 < 100? no        -> ans[3] = 100
t = 101: top (100, 100): 100 < 101, pop       -> ans[4] = -1
```

Notice the two tests that say "no" at minutes 9 and 100. They are exactly the places where `r <= t` would have popped a running show. At minute 9 the `<=` version would pop `(1, 9)` and `(5, 9)`, and answer 5 instead of 1.

### Sorting with the original index

Step 1 needs one small technique in every language: sort the visitors by time, but remember who they were. The usual way is to sort the **indexes** `0, 1, ..., q - 1` with a comparator that looks at `times[index]`, and leave `times` itself untouched.

- **C++**: `iota` fills `0..q-1`, then `sort` with a lambda `times[a] < times[b]`.
- **Java**: an `Integer[]` of indexes and `Arrays.sort` with a comparator. (A plain `int[]` cannot take a comparator.)
- **Python**: `sorted(range(q), key=lambda j: times[j])`.
- **C**: `qsort` on an `int` array, with a comparator that reads a global pointer to `times`.
- **JavaScript**: `times.map((_, j) => j).sort((a, b) => times[a] - times[b])`. Never call `sort()` without a comparator on numbers: it sorts them as strings.

Then the answer loop walks the sorted indexes and writes `ans[j]`. The final print walks `ans` from 0. This pattern, "sort indexes, answer, write back", is the heart of every offline query problem.

### Wrong turns

**Wrong turn 1: printing in sorted order.** After sorting the visitors, it is easy to append each answer to a list and print the list. But that list is in **time** order. In the first sample it prints `10 3 10 -1 1`. Always store the answer at the original index.

**Wrong turn 2: the end minute.** "A show from 5 to 9" runs in minute 9. If the popping test is `r <= t` instead of `r < t`, a show is thrown away in its last minute. The second sample catches it at minute 9.

**Wrong turn 3: a heap ordered by end.** In many interval problems the heap is keyed by the end time, because the question is "is anything still running?" or "which room frees first?". Here the question is "which running show is shortest?". A heap keyed by end returns the running show that ends **first**, which can be a long show that started very early. With shows `1 10` and `5 20`, at minute 6 the end-keyed heap answers 10, because `1 10` ends first; here that is right only by luck, since `5 20` is longer (16). Now take shows `1 7` (length 7) and `6 8` (length 3): at minute 6 the end-keyed heap answers 7, but the shortest is 3. Small examples can agree by luck, which is why the brute force comparison matters.

**Wrong turn 4: removing ended shows from the middle.** "When a show ends, find it in the heap and delete it." A binary heap cannot delete from the middle quickly, and it does not need to. Lazy deletion is the standard S5 trick: delete only from the top, and only when it matters.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are the shows sorted by start, and the visitors by time, with their indexes kept? Yes.
- Does a show join when `l <= t`? Yes, a show starting exactly at `t` is running.
- Is the pop condition `r < t`? Yes, the end minute is included.
- Is the answer written to `ans[j]`, the original index? Yes.
- Does an empty heap give `-1`? Yes.

A few notes on the languages:

- **C++**: `priority_queue` is a max-heap by default. Use `greater<>` with pairs `(length, end)` for a min-heap.
- **Java**: `PriorityQueue` is a min-heap by default. With `long[]` elements, give a comparator on index 0.
- **Python**: `heapq` is a min-heap on tuples; `(length, end)` compares by length first.
- **C**: no heap in the standard library, so we write `heap_push` and `heap_pop` on an array of structs, and use `qsort` for the sorting.
- **JavaScript**: also no heap; the reference has a small one with arrays `[length, end]`.

[[code-tabs]]

The code is three sorted walks woven together: shows by start, visitors by time, and the heap by length.

## Testing / Reflection

Let's watch the code on the first sample: the visitors in time order, shows joining the heap, ended shows leaving the top, and the answers landing at their input positions.

[[visual:mela-shows-dry-run]]

### What is the time complexity?

Sorting the shows is `O(n log n)` and sorting the visitors is `O(q log q)`. Every show is pushed once and popped at most once, so all heap work is `O(n log n)` in total, no matter how the pops are spread over the visitors. Each visitor also reads the top once. The **time complexity** is `O((n + q) log(n + q))`. For `n = q = 100000` that is a few million steps, against `10^10` for the brute force.

### What is the space complexity?

`O(n + q)`: the sorted lists, the heap of at most `n` shows, and the answer array.

### Why lazy deletion is safe here

Lazy deletion works only when a removed item can **never** become valid again. Here that is true because the visitors are processed in increasing time. A show with `r < t` is over for this visitor and for every later visitor. If the visitors came in random order, a show that is over for minute 50 might still be running for a visitor at minute 30, and we could not throw it away. That is the deep reason for Step 1: sorting the queries makes "ended" permanent.

### Reading the code once more

The two `while` loops come in a fixed order: first push the shows that have started, then pop the shows that have ended. Could we pop first? We could, but a show that starts and ends before `t` would then be pushed after the popping and stay on top. For example, with a show `3 5` and a visitor at 9, pushing after popping would leave `(3, 5)` on top and answer 3. Pushing first, then popping, is always right.

Equal times need no special care. Two visitors at the same minute are answered one after the other; the second finds nothing new to push and nothing new to pop, and gets the same answer.

### Why the slow idea is really slow

On our biggest anti test there are 36000 shows and 72000 visitors. The scan does one check per (visitor, show) pair: `36000 · 72000 ≈ 2.6 · 10^9` checks, each with two compares and sometimes a subtraction. Our C++ version needs about 6 to 10 seconds there, against a limit of 1 second. At the true limits, `10^5` of each, it would be `10^10` checks. The heap method on the same test does about `36000` pushes, at most `36000` pops and `72000` reads of the top, plus two sorts: well under a tenth of a second even in Python.

### Interesting observations

- The answer, as a function of the minute, can only change at the start or end of some show. So there are at most `2n` "events", and a different method could precompute the answer between events. The heap method does not need that, but it is good to know the answer is a step function.
- If we asked for the **longest** running show instead, the same code works with a max-heap by length.
- If we asked for **how many** shows run at `t`, a heap is not needed: two sorted arrays of starts and ends and two binary searches answer it. That is the `night-market-stalls-open-count` problem in the intervals chapter.
- The heap can hold shows that ended long ago, deep inside. That is wasted memory, but at most `n` items, so it is fine.

### Another way to see it: one sweep over events

You can also describe the method as one sweep over a single sorted list of **events**. Each show gives a "start" event at minute `l`, and each visitor gives a "question" event at minute `t`. Sort all events by minute, with starts before questions at the same minute (a show starting at `t` is running at `t`). Walk the events: a start pushes `(length, end)`, and a question pops ended tops and reads the answer. This is exactly our code, with the two sorted lists merged into one. Thinking in events helps when a problem has more kinds of changes, for example shows that are cancelled at a given minute: they simply become a third kind of event.

We do not need "end" events at all. An ended show is noticed only when it reaches the top of the heap and a question needs that top. That is the saving that lazy deletion gives: no work is spent on shows that never matter again.

### Quick checks on any answer

- An answer is either `-1` or a length between 1 and `10^9`.
- If `-1` is printed for minute `t`, no show may contain `t`. Check it against the brute force on small tests.
- A visitor at minute `l` of a show of length `L` must get an answer of at most `L`.
- Two visitors at the same minute must get the same answer.

### How our anti tests are built

- **36000 shows and 72000 visitors** with minutes up to 99999. The numbers are kept short so the file stays under 900 KB, and still the scan does about `2.6 · 10^9` checks. That is several seconds in C++.
- **Visitors on the edges**: many visitors arrive exactly at a show's first or last minute, or one minute outside. This catches `r <= t` and `l < t`.
- **A few very long shows and many short ones**: the show that ends first is often a long one, which breaks a heap ordered by end.
- **Unsorted visitor times** everywhere, against printing in sorted order.

### How to test your own code

Write the brute force (it is ten lines) and compare on thousands of random small tests with minutes from 1 to 20. Small minute ranges create many ties, many shared end minutes and many empty gaps, which is where the bugs hide. Then run one big test for speed.

### Common mistakes

Most of these come from habits built in other interval problems.

- Printing the answers in sorted order.
- Treating the end minute as excluded.
- A heap keyed by end time instead of length.
- A max-heap in C++ by forgetting `greater<>`.
- Popping before pushing.
- Sorting the visitor times themselves and losing track of who asked what.
- In JavaScript, calling `sort()` on numbers without a comparator, which sorts them as text: `10` before `9`.
- Scanning all shows for every visitor: right, but too slow.

### Edge cases our tests check

One show and one visitor, a visitor too early, a visitor exactly on a one-minute show and one minute late, the longest possible show, repeated shows at minute `10^9`, three equal shows, nested shows, a gap between shows, short shows at both ends of a long show, visitors in reverse order, a staircase of equal lengths, visitors exactly at show edges, all answers `-1`, and the same long show for everybody.

### Where this shows up for real

A booking system that must suggest "the shortest available slot covering this moment", a network router that matches an address to the most specific (smallest) range containing it, and a calendar that shows the most specific event at a given time all ask this question. The offline sweep with a heap is how they are answered in batch.

Closer to home, think of a railway enquiry screen at a junction. Each train occupies a platform for a range of minutes, and a passenger who walks in at minute `t` wants the train that leaves soonest among those standing at a platform. That is our problem with "leaves soonest" in place of "shortest". The station computer does not scan every train for every passenger. It sorts the day's questions, sweeps through the day, and keeps the standing trains in a heap. The pattern is the same: sort the questions, let the data change in one direction, and keep the best candidate on top.

### Interview follow-ups

- "Visitors come online, one at a time, in any order." Lazy deletion no longer works. A segment tree over compressed minutes, storing the minimum length over each range of minutes, answers each query in `O(log n)`.
- "Print the index of the shortest show, and the smallest index on ties." Store `(length, index, end)` in the heap.
- "Each show also has a ticket price; print the cheapest running show." Same code with the price as the key.
- "Shows can be cancelled between visitors." Mark cancelled shows and pop them lazily too, the same way as ended ones.
- "Answer with the shortest show that starts at or after the visitor's minute, not one that is running." Now the order flips: sweep the minutes **downward**, push shows as `t` falls below their start, and the heap again gives the smallest length. Many interval questions are this same sweep in one direction or the other.
- "Count the visitors who find no show." Count the `-1` answers; or, faster, sort the minutes and merge with the union of the shows.

**Reflection: when queries can be answered in any order, sort them so the data changes in one direction. Then "joined" and "ended" become permanent, a heap holds the candidates, and lazy deletion throws away the ended ones only when they reach the top.**
