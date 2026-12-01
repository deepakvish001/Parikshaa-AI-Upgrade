## Problem

**There are `n` stalls; stall `i` is open during `[l, r)`, so it is open at moment `p` exactly when `l ≤ p < r`. For each of `q` moments, print how many stalls are open at that moment. Up to `2 · 10^4` stalls and `3 · 10^4` moments, with times up to `10^9`.**

```text
Input              Output
4 6                0
10 40              1
20 30              2
30 60              2
40 50              2
5 10 25 30 40 59   1
```

At moment 5 nothing has opened yet. At 10 the first stall opens. At 25 two stalls are open. At 30 the stall `[20, 30)` closes just as `[30, 60)` opens, so the count stays 2. At 40 the same happens again: `[10, 40)` closes and `[40, 50)` opens. At 59 only `[30, 60)` is left.

## Understand The Problem

Let's not jump to code. The question for one moment is easy; the work is to answer many moments without looking at every stall each time, and to get the two ends of a stall exactly right.

> **Note:** In an interview, for any "how many intervals contain this point" question, ask three things first: "is the start included?", "is the end included?" and "how many queries are there?". Here: yes, no, and up to `3 · 10^4`. The first two answers decide every `<` and `≤` in the code.

Let's break the statement into its **key parts**:

- A stall is **half-open**, `[l, r)`: open at moment `l`, already closed at moment `r`.
- So stall `i` counts for moment `p` exactly when **`l ≤ p < r`**.
- A stall that **closes** at `p` does not count at `p`; a stall that **opens** at `p` does.
- Stalls may **repeat** and may sit **inside** each other.
- We answer **many moments**, in the order they are given.
- If no stall is open, the answer is **`0`**.

Before any logic, let's write the shape of the function we will fill in:

```python
def stalls_open(stalls, moments):
    # stalls: list of (l, r); a stall is open at p exactly when l <= p < r
    # moments: list of moments p, in the order of the questions
    # return: a list with the number of open stalls for each moment, same order
    ...
```

We do not know what goes inside yet. But we know the input, the output and the size.

### Questions about the input

- How many stalls? **1 to `2 · 10^4`.**
- How many moments? **1 to `3 · 10^4`.**
- What range of times? **0 to `10^9`.** Too wide to keep an array with one cell per second.
- Are the stalls sorted? **No.** And the moments are not sorted either.
- Can a moment be before every stall or after every stall? **Yes.** Then the answer is 0.

### Questions about the method

- May we check every stall for every moment? **It is correct, but slow.** That is `2 · 10^4 · 3 · 10^4 = 6 · 10^8` tests.
- May we sort the stalls? **Yes.** The answer for a moment does not depend on the order of the stalls.
- May we sort the moments? **We may, but we must print the answers in the original order.** The method below does not even need to.
- Does a stall's start need to stay paired with its own end? **No**, and this is the surprise of this problem. We will see why.

### Questions about the output

- How big can an answer be? **At most `n`.** It fits in an `int`.
- Can it be 0? **Yes**, before the first opening, after the last closing, or in a quiet gap.
- How many lines? **Exactly `q`**, one per moment, in the input order.

### Questions about the order of work

- Does answering one moment change anything for the next? **No.** The stalls never change; every question is about the same evening.
- So can we do some work **once**, before the questions, and make every question cheap? **Yes.** That is the shape of almost every "many queries" problem: pay for preparation once, then pay little per query.
- How much preparation is fair? Anything up to about `O(n log n)`, the cost of one sort, is nothing next to `6 · 10^8`.

### Turning the story into numbers

Let's draw the first sample on a time line and mark the six moments:

```text
time        0    10   20   30   40   50   60
[10, 40)         [--------------)
[20, 30)              [----)
[30, 60)                   [--------------)
[40, 50)                        [----)
moments   5      10      25  30      40        59
```

Stand at each moment and count the bars that cover it. A bar covers its left end but not its right end. At moment 30, the bar `[20, 30)` has just ended and does not cover 30, while `[30, 60)` has just started and does. The same thing happens at 40. Counting bars by eye is exactly the brute force; the question is how to count them without walking along every bar.

## Coming Up With The Solution

Let's look at a few small examples first. Each one is chosen to break a wrong idea.

```text
stalls [0, 100) [0, 100) [100, 200), moments 99 100 200   ->  2 1 0
```

**Why this example?** It is the second sample. At 99 both copies of `[0, 100)` are open. At 100 they have closed and `[100, 200)` has opened: 1. At 200 everything is closed: 0. A solution that keeps a stall open at its closing moment prints `2 3 1`.

```text
stalls [5, 9), moments 4 5 8 9   ->  0 1 1 0
```

**Why this example?** One stall, and the four moments that test its edges. 5 is the first open moment, 8 the last one, 4 and 9 are outside. A solution that misses a stall opening exactly at `p` prints 0 at moment 5.

```text
stalls [0, 100) [10, 20) [30, 40), moments 15 35 50   ->  2 2 1
```

**Why this example?** Nested stalls. Sorted by start, the ends are `100, 20, 40`, which are **not** sorted. A solution that sorts the stalls as pairs and then binary searches the end column gets wrong counts here.

```text
stalls [10, 20), moments 0 1000000000   ->  0 0
```

**Why this example?** Moments far before and far after every stall. The answer is 0, and nothing should break at the extreme values.

```text
stalls [0, 10) [10, 20) [20, 30), moments 10 20   ->  1 1
```

**Why this example?** A chain of stalls that hand over to each other. At every handover moment exactly one stall is open: the new one. A solution that gets either bound wrong prints 2 (both counted) or 0 (neither counted) at 10 and 20.

Let's write down what we notice:

- A stall is open at `p` when it has **opened by `p`** (`l ≤ p`) and has **not closed by `p`** (not `r ≤ p`).
- Every stall that has **closed** by `p` (`r ≤ p`) has also **opened** by `p`, because `l < r ≤ p`.
- So the open stalls are "the opened ones" minus "the closed ones", and the second group sits entirely inside the first.

That gives the formula:

```text
open(p) = #(stalls with l <= p) - #(stalls with r <= p)
```

The first count only looks at starts. The second count only looks at ends. Neither needs to know which start belongs to which end. That is why we can sort the starts and the ends **separately**, and why it does not matter that this breaks the pairs.

Let's make the subtraction argument completely precise, with sets. Let `A` be the set of stalls with `l ≤ p` and `B` the set of stalls with `r ≤ p`. Every stall in `B` has `l < r ≤ p`, so it is also in `A`: `B` is a subset of `A`. The stalls open at `p` are those in `A` but not in `B`: they opened by `p` and have not closed by `p`. For a set and its subset, the size of the difference is the difference of the sizes: `|A − B| = |A| − |B|`. That is our formula. The subset fact is the one thing to check; without it, subtracting counts would be wrong.

Here is the same formula in story words. Every stall has a shutter. Count how many shutters have gone up by moment `p`, and how many have come down by moment `p`. A shutter cannot come down before it has gone up. So the number of stalls with the shutter up right now is the first count minus the second.

### Brute force

The first correct idea is the overlap test for every stall and every moment:

```python
def stalls_open(stalls, moments):
    res = []
    for p in moments:
        count = 0
        for l, r in stalls:
            if l <= p < r:            # open at p: opened, and not yet closed
                count += 1
        res.append(count)
    return res
```

This is what our `brute.py` does. It costs `n` tests per moment, `n · q` in all: `6 · 10^8` tests for the largest input. In C++ that might just squeeze in on a fast judge, but in Python it takes minutes, and the method itself does the same work again for every visitor. The idea that a second visitor asking about the same evening should cost as much as the first is what we want to remove.

What is wasted? For a moment `p`, the brute force asks every stall two questions: "did you open by `p`?" and "did you close by `p`?". But we only ever **add up** the answers. We do not need to know which stalls said yes, only how many. "How many starts are at most `p`?" is a question a sorted list answers with one binary search.

Could we at least stop the inner loop early? If the stalls are sorted by start, the loop can stop at the first stall with `l > p`, because all later stalls open even later. That halves the work on average, but for a moment late in the night every stall has `l ≤ p`, and the loop still visits all of them. The end condition gives no early stop at all, because ends are not sorted in that order. Half of `6 · 10^8` is still far too much for Python, and the worst case, a moment after every stall has opened, gets no help at all.

Could we instead precompute the answer for every second? With `+1` at each start and `−1` at each end in an array indexed by time, and prefix sums, each moment becomes one array lookup. That is the difference array, and it is a fine method when times are small. Here times go up to `10^9`, so the array would need `10^9` cells, about 4 GB. Sorting the starts and ends is a way to keep only the `2n` times where something happens, and to jump to the right place with a binary search instead of an index.

### Optimal

Sort a copy of the starts and a copy of the ends once. Then each moment costs two binary searches:

```text
starts = sorted(all l)
ends   = sorted(all r)
for each moment p:
    opened = number of values in starts that are <= p      # bisect_right(starts, p)
    closed = number of values in ends   that are <= p      # bisect_right(ends, p)
    answer opened - closed
```

Both counts use **`≤ p`**, and that is exactly where the half-open rule lives:

- A stall that opens **at** `p` must count as opened, so the starts count uses `≤`. With `<` (a lower bound), the stall opening at `p` is missed.
- A stall that closes **at** `p` must count as closed, so the ends count also uses `≤`. With `<`, a stall is kept open at its closing moment.

If the problem used closed stalls `[l, r]`, the second count would change to `r < p`. That is the only line that knows about the type of interval.

Let's run it by hand on the first sample, from index 0:

```text
starts (sorted)   10 20 30 40
ends   (sorted)   30 40 50 60
```

```text
moment p   opened = starts <= p     closed = ends <= p     open
5          0                        0                      0
10         1  (10)                  0                      1
25         2  (10, 20)              0                      2
30         3  (10, 20, 30)          1  (30)                2
40         4  (10, 20, 30, 40)      2  (30, 40)            2
59         4                        3  (30, 40, 50)        1
```

Look at moment 30. The start 30 counts as opened (the stall `[30, 60)` opens at 30) and the end 30 counts as closed (the stall `[20, 30)` has closed at 30). Both are right, and they cancel in the count: it stays 2.

And the nested example, `[0, 100)`, `[10, 20)`, `[30, 40)`, moments 15, 35, 50:

```text
starts (sorted)   0 10 30
ends   (sorted)   20 40 100

moment p   opened   closed   open
15         2        0        2
35         3        1        2
50         3        2        1
```

Notice that `ends` is sorted on its own, `20 40 100`, not in the order `100 20 40` that the stalls had when sorted by start. That is the whole difference between a right and a wrong answer here.

A **wrong turn** worth seeing: it feels natural to sort the stalls as pairs by start, so each stall stays one object, and then binary search the start column and the end column of that sorted list. The start column is sorted. The end column is not, as soon as one stall sits inside another. Binary search on an unsorted list returns nonsense, quietly, with no error. The lesson: a binary search is only as good as the order of the list it searches; when you need two different orders, keep two lists.

Why does the wrong method sometimes still give the right answer? When no stall sits inside another, sorting by start also sorts the ends, and the end column happens to be in order. Many small hand tests look like that, so the bug survives them. Only a test with a nested stall, like `[0, 100)` around `[10, 20)`, shows it. This is a good reason to include at least one nested case whenever you test interval code: it is the shape that breaks the most assumptions about order.

There is also a second correct method, an **offline sweep**. Sort the moments (remembering where each came from), make events `+1` at every start and `−1` at every end, and walk through events and moments together in time order. At a moment `p`, first apply every event at time `≤ p`, ends and starts alike, then record the running sum as the answer for `p`. This is the lesson's sweep with one more kind of event. It costs `O((n + q) log(n + q))` for the sort, about the same as the binary searches, but it must sort the moments and put the answers back in input order. The binary search method answers each moment on its own, which also works when moments arrive one at a time.

Here is the sweep on the first sample, as a check. Events at the same time are applied together, before the moment is answered:

```text
time   events at this time        running sum   moment asked here   answer
5      -                          0             5                   0
10     +1 (open [10, 40))         1             10                  1
20     +1 (open [20, 30))         2             -
25     -                          2             25                  2
30     -1 (close [20, 30)), +1    2             30                  2
40     -1 (close [10, 40)), +1    2             40                  2
50     -1 (close [40, 50))        1             -
59     -                          1             59                  1
60     -1 (close [30, 60))        0             -
```

The answers are `0 1 2 2 2 1`, the same as the binary searches. At time 30 both events are applied before the answer is read, so the order between them does not matter. It would matter only if we read the running sum **between** two events of the same time, which is exactly what a careless sweep does.

## Writing The Solution

If the examples and the pseudocode are done, the code is short. Some sanity checks before we write:

- Are `starts` and `ends` sorted **separately**? Yes. Not as pairs.
- Do both counts use **`≤ p`** (an upper bound)? Yes. A stall opening at `p` is open; a stall closing at `p` is closed.
- Is the answer `opened − closed`, and can it go negative? It cannot: every closed stall was opened first.
- Are the answers printed in the **input order** of the moments? Yes. We never sort the moments.
- Is the output collected and printed once? Yes. `3 · 10^4` separate prints are slow in Python and Java.

In C++ `upper_bound` gives the count of values `≤ p` directly. Java's `Arrays.binarySearch` cannot count duplicates, so we write a small loop `countAtMost`. C uses `qsort` and the same loop. In JavaScript we sort an `Int32Array`, whose `sort()` compares numbers by value; a plain array's `sort()` would compare them as strings and put `100` before `20`.

The `main` part reads `n` and `q`, then `n` lines `l r`, then one line with `q` moments. In every language we read all numbers as one stream of tokens, so it does not matter that the moments share a line. The answers are joined with newlines and written once.

[[code-tabs]]

> **Note:** All times fit in a 32-bit `int` (`10^9 < 2^31`), and so do all counts. But `lo + hi` in a binary search over indices is always small here; on arrays with more than `10^9` elements, write `lo + (hi - lo) / 2` or use `>>>` in Java, as our Java code does out of habit.

## Testing / Reflection

Let's watch the first sample: for each moment, the two counts and the answer.

[[visual:night-market-dry-run]]

### What is the time complexity?

Two sorts cost `O(n log n)`. Each moment then costs two binary searches, `O(log n)`. The time complexity is **`O((n + q) log n)`**.

```text
method                         n = 2 * 10^4, q = 3 * 10^4
check every stall per moment   6 * 10^8 tests
sort + two binary searches     about 1.2 * 10^6 steps
```

### What is the space complexity?

`O(n)` for the two sorted copies, plus `O(q)` for the answers.

### How to check an answer by hand

Pick one moment and draw the stalls around it. Count the bars that start at or before it, then the bars that end at or before it, and subtract. Then check the result the slow way: go through the stalls and test `l ≤ p < r` for each. The two must agree. When they do not, look first at stalls that start or end exactly at `p`; almost every bug in this problem lives there. Another good check: as `p` moves past a start, the answer goes up by one; as it moves past an end, it goes down by one; between two event times it never changes.

### Interesting observations

- The answer, as a function of `p`, is a step function. It only changes at starts and ends, so there are at most `2n` different "pieces" of time. Any moment inside one piece gets the same answer.
- If times were small, say up to `10^6`, a difference array over time would also work: `+1` at `l`, `−1` at `r`, prefix sums, then each moment is one lookup. With times up to `10^9` that array is too big, and sorting is the way to "compress" time.
- The formula never needs the pairs. That is rare: most interval problems need to know which start goes with which end. Counting problems often do not.
- `opened − closed` can also be read as "the number of starts minus the number of ends among all events at or before `p`", which is the running sum of the sweep. Both methods compute the same number in two ways.
- The busiest moment overall is the maximum of this step function, the lesson's peak question. Our queries ask for its value at chosen points instead.
- The preparation cost does not depend on `q`, and the per-moment cost does not depend on how many stalls are open. A moment in the busiest part of the night costs the same two binary searches as a moment when everything is closed.
- If there were only a handful of moments, say 5, the brute force would be the better choice: `5 · n` tests beat sorting. The method you pick depends on both sizes, not on `n` alone.
- A stall with `l = r` would be open at no moment at all. The constraints rule it out (`l < r`), but the formula would handle it anyway: it adds one to both counts at the same time and cancels out.

### Common mistakes

- Using a lower bound (`< p`) for the starts: a stall that opens at `p` is missed.
- Using a lower bound (`< p`) for the ends: a stall that closes at `p` is still counted.
- Sorting the stalls as pairs by start, then binary searching the ends of that list, which are not sorted.
- Sorting the moments to answer them, and then printing the answers in sorted order instead of the input order.
- Sorting a plain JavaScript array of numbers with `sort()` and no compare function: it sorts as strings.
- Testing every stall for every moment: correct, but `O(n · q)`.
- Building a difference array indexed by time when times go up to `10^9`: the array does not fit in memory.
- Adding special cases for moments before the first start or after the last end, and getting one of them wrong. The formula needs no special case: both counts are simply 0, or simply `n`.

How sure can we be? A **stress test**: thousands of random cases with up to 8 stalls, times up to 10, and moments chosen mostly at starts and ends, comparing with the brute force. The two bound bugs fail within a handful of cases, because they only show at the exact edges, and our moments aim at the edges.

### Edge cases our tests check

A single stall with moments at both edges and just outside; a moment where one stall closes and another opens; duplicate stalls; stalls that share starts or ends; nested stalls, where sorting pairs by start leaves the ends unsorted; moments before every stall and after every stall; times at `0` and `10^9`; `2 · 10^4` stalls with `3 · 10^4` moments, where testing every stall for every moment is too slow.

### Interview follow-ups

- "Moments arrive live, one by one." Our method already answers each moment on its own, in `O(log n)`.
- "Stalls are added and removed between questions." Two sorted arrays no longer work; keep the starts and ends in balanced trees or a Fenwick tree over compressed times, so each change and each question costs `O(log n)`.
- "How many stalls are open at some moment in `[x, y)`?" A stall touches the window when `l < y` and `r > x`. Count the complement again: stalls with `r ≤ x` or `l ≥ y`.
- "Which stalls are open at `p`?" Now the pairs matter. Sort by start, and for the stalls with `l ≤ p`, report those with `r > p`; with many questions, an interval tree does this in `O(log n + k)`.
- "Each stall has a rating; print the total rating of open stalls." Replace the counts with sums: prefix sums of ratings in the order of sorted starts, and in the order of sorted ends.
- "Find the moment with the most open stalls." That is the peak sweep from the lesson: sort all events, ends before starts at the same time, and keep the maximum running sum.
- "Each visitor asks about a moment `p` and a food type; count open stalls of that type." Group the stalls by type and keep two sorted lists per type. The same formula then works inside each group.
- "How long, in total, is at least one stall open?" That is the union length, the lesson's merge: sort by start, merge touching stalls, add up the block lengths.

**Reflection links a new idea to an old one: "is `p` inside `[l, r)`" is the lesson's two-sided overlap test, but asked for many points at once it splits into two one-sided counts, "opened by `p`" and "closed by `p`", and each one-sided count is a single binary search in its own sorted list.**
