## Problem

**A match runs from minute `0` to minute `T`. Each of `n` students offers one camera shift `[l, r)`. Pick the fewest shifts so that every moment from `0` to `T` is inside at least one picked shift, or print `-1` if no choice works. A shift that starts exactly where another one ends is a smooth handover. There are up to `5 · 10^4` shifts in all.**

```text
Input            Output
2                3
5 10             -1
0 3
2 6
1 4
5 10
6 8
3 5
4 6
0 2
3 5
```

In the first match, `[0, 3)` starts the coverage, `[2, 6)` takes over before minute 3 and reaches minute 6, and `[5, 10)` takes over before minute 6 and reaches the end. That is 3 cameras. Two are not enough: the only shift that starts at minute 0 ends at minute 3, and no shift that starts by minute 3 reaches past minute 6. In the second match nobody films from minute 2 to minute 3, so the answer is `-1`.

## Understand The Problem

Let's not jump to code. Covering problems look easy, and most wrong answers come from a rule that was read too fast: what counts as a gap, where coverage must begin, and what "fewest" really asks for.

> **Note:** In an interview, for any "cover a range with intervals" problem, ask three things before you code: "is the end of an interval included?", "does a touching pair leave a gap?" and "what do I print if the range cannot be covered?". Here the answers are: no, no, and `-1`.

Let's break the statement into its **key parts**:

- The range to cover is **`[0, T)`**: from minute `0` up to minute `T`.
- Each shift is **half-open**, `[l, r)`: it films at minute `l` and stops at the moment minute `r` begins.
- **Touching shifts join**: `[0, 5)` and `[5, 9)` together cover `[0, 9)` with no gap.
- A shift may **stick out** past `T`. The part after `T` does no harm.
- We want the **fewest** shifts, not which ones. Many groups may tie; we print only the count.
- If there is any moment with no possible camera, the answer is **`-1`**.

Before any logic, let's write the shape of the function we will fill in:

```python
def fewest_cameras(shifts, T):
    # shifts: list of (l, r) pairs, one per student; a shift films [l, r)
    # T: the match runs from minute 0 to minute T
    # return: the fewest shifts whose union covers [0, T), or -1
    ...
```

We do not know what goes inside yet. But we know the input, the output and the size.

### Questions about the input

- How many shifts in one match? **1 to `5 · 10^4`**, and the same bound for all matches together.
- How long is a match? **1 to `10^6` minutes.** Far too long to mark minute by minute.
- Can a shift be empty? **No.** `l < r` always.
- Can shifts repeat or sit inside each other? **Yes.** Nothing is promised about order or overlap.
- Do the shifts come sorted? **No.**

### Questions about the method

- May we try every group of shifts? **No.** There are `2^n` groups.
- May we sort the shifts? **Yes.** A shift is just a pair of numbers; their order in the input means nothing.
- Is there a "next decision" structure? **Yes.** Once minutes `0` to `x` are covered, the only question left is how to cover from `x` on.
- Does it matter which shifts covered the past? **No.** Only the first moment that is still uncovered matters. Two different histories that both cover `[0, x)` leave exactly the same problem behind.

### Questions about the output

- How big can the answer be? **At most `n`.** It fits in an `int`.
- When is it `-1`? **When some moment in `[0, T)` is in no shift at all.** If every moment is in some shift, then taking all shifts works, so an answer exists.
- Is `0` ever printed? **No.** `T ≥ 1`, so minute 0 needs a camera.

### Turning the story into numbers

Let's draw the first match on a number line. Each row is one shift, and the dashes are the minutes it films:

```text
minute      0 1 2 3 4 5 6 7 8 9 10
[0, 3)      - - -
[1, 4)        - - -
[2, 6)          - - - -
[3, 5)            - -
[5, 10)                 - - - - -
[6, 8)                    - -
```

Minute 0 has only one camera that can film it: `[0, 3)`. So that shift is forced. After it, minutes 0, 1 and 2 are covered, and the first uncovered moment is minute 3. Which shifts can take over at minute 3? Those that have started by then: `[1, 4)`, `[2, 6)` and `[3, 5)`. The one that goes farthest is `[2, 6)`. After it, the first uncovered moment is minute 6, and the shifts that have started by then are `[5, 10)` and `[6, 8)`. `[5, 10)` goes to the end. Three picks.

The picture already shows the whole method. We never asked "which group is best?"; we only asked, again and again, "who can take over now, and who goes farthest?".

## Coming Up With The Solution

Let's look at a few small examples first. Each one is chosen to break a wrong idea.

```text
T = 10, shifts [0, 5) [5, 10)        ->  2
```

**Why this example?** The handover at minute 5 is exact. The first shift stops at the moment minute 5 begins, and the second starts at that very moment. No moment is lost. A solution that demands a real overlap (`l < cur` instead of `l <= cur`) prints `-1` here.

```text
T = 8, shifts [0, 3) [4, 8)          -> -1
```

**Why this example?** Minute 3 is in no shift: `[0, 3)` has stopped and `[4, 8)` has not started. A solution that thinks a shift also covers its end minute, as if it were `[0, 3]`, joins the two and prints `2`.

```text
T = 5, shifts [1, 10)                -> -1
```

**Why this example?** One huge shift, but it starts at minute 1. Minute 0 has no camera. A solution that begins counting from the earliest start instead of from minute 0 prints `1`.

```text
T = 10, shifts [0, 3) [1, 5) [2, 10) ->  2
```

**Why this example?** This is the classic trap. Walking the shifts by start, each one pushes the covered end further: 3, then 5, then 10. Counting every shift that pushes the end gives `3`. But `[1, 5)` was never needed: `[2, 10)` had already started by minute 3 and goes much further. The right choice looks ahead to the farthest shift, not just the next one.

```text
T = 10, shifts [0, 100)              ->  1
```

**Why this example?** A shift may run past the end of the match. The part after minute 10 is simply not needed.

Let's write down what we notice:

- Some shift must cover minute `0`, and so it must start at `0`.
- Once `[0, cur)` is covered, the next picked shift must contain the moment `cur`. So it must start at or before `cur` and end after `cur`.
- Among those candidates, the one with the **largest `r`** is never a worse choice than any other.

The last point is the heart of the method, so let's argue it carefully, with an **exchange argument**. Suppose some best group of shifts takes `[a, b)` to cover moment `cur`, while the candidate with the largest end is `[a', b')`, with `b' ≥ b`. Swap `[a, b)` for `[a', b')` in that group. Is everything still covered? Moments before `cur` were covered by other shifts of the group (or by earlier picks), so they still are. Moments from `cur` to `b` are covered by `[a', b')`, because `a' ≤ cur` and `b' ≥ b`. Moments after `b` were covered by other shifts of the group, and they are still there. So the new group covers everything and has the same size. Doing this swap at every step turns any best group into the greedy one, so the greedy count is the best count.

There is a second half to the proof: the `-1` answer. The greedy says `-1` only when no shift with `l ≤ cur` ends after `cur`. Then the moment `cur` is in no shift at all: shifts that start after `cur` have not begun, and shifts that start by `cur` have all stopped by then. No group, however large, can cover a moment that no shift covers. So `-1` is never printed by mistake.

Why not sort by **end** instead, as in the classic greedy that chooses the most meetings that do not clash? Because the question is different. There we wanted to **leave room** for later meetings, so the meeting that ends first was the safe choice. Here we want to **reach far**, so the shift that ends last among the ones that can take over is the safe choice. Sorting by end would put `[0, 3)` and `[1, 4)` before `[0, 100)`, and we would have to look at the whole list anyway to see that `[0, 100)` covers everything. The sort by start is what gives us the growing prefix of candidates.

### Brute force

The first correct idea uses the rule above without any cleverness about order. Keep `cur`, the first moment not yet covered. Each round, scan **all** shifts, and among those with `l ≤ cur`, take the largest `r`. If no shift goes past `cur`, print `-1`.

```python
def fewest_cameras(shifts, T):
    cur, count = 0, 0
    while cur < T:
        reach = cur
        for l, r in shifts:          # scan everything, every round
            if l <= cur and r > reach:
                reach = r
        if reach == cur:
            return -1                # nobody can take over at cur
        cur = reach
        count += 1
    return count
```

This is correct, and it is also what our `brute.py` does. But how fast is it? Each round costs `n` steps, and there is one round per picked shift. If the answer is large, say `5 · 10^4` short shifts that are all needed in a chain, that is `5 · 10^4 · 5 · 10^4 = 2.5 · 10^9` steps. Far too slow, in any language.

What is wasted? In round 5 we look again at shifts that we already looked at in round 4, and in round 3, and in round 1. A shift with `l ≤ cur` in round 4 still has `l ≤ cur` in round 5, because `cur` only grows. Its `r` was already counted into an older `reach`. We keep asking questions whose answers we already know.

### Optimal

The fix is to **sort the shifts by start**. Then the shifts with `l ≤ cur` are always a **prefix** of the sorted list, and that prefix only grows as `cur` grows. One pointer `i` walks the list once over the whole run:

```text
sort shifts by l
cur = 0, count = 0, i = 0
while cur < T:
    reach = cur
    while i < n and shifts[i].l <= cur:      # every new shift that can take over now
        reach = max(reach, shifts[i].r)
        i += 1
    if reach == cur: return -1               # a gap at moment cur
    cur = reach
    count += 1
return count
```

Three questions every reader should ask here.

First, **is it fine that a shift read in an earlier round is never read again?** Yes. Suppose shift `s` was read in round 3 but not picked. Its end `r` was at most the `reach` of round 3, which became `cur`. So in every later round, `r ≤ cur`: the shift ends before the moment we need to cover, and it can never help again.

Second, **why can `reach` start at `cur`?** Because we only care whether some shift goes **past** `cur`. A shift that ends exactly at `cur` does not cover the moment `cur`. If `reach` is still `cur` after reading every candidate, the moment `cur` has no camera, so the match cannot be covered.

Third, **why is the whole loop linear after the sort, when it has a loop inside a loop?** Count the work by what it touches. The inner loop does one step per shift it reads, and every shift is read at most once, because `i` only moves forward and is never reset inside one match. The outer loop does a constant amount of work per round, and every round picks one shift, so there are at most `n` rounds. Together that is at most `2n` steps. This style of counting, "charge each step to the item it consumes", is called **amortized** counting, and it is the same reason the lesson's merge is one pass.

Let's run it by hand on the first match, from index 0. After the sort the shifts are:

```text
index    0       1       2       3       4        5
shift    [0, 3)  [1, 4)  [2, 6)  [3, 5)  [5, 10)  [6, 8)
```

```text
round   cur   read shifts (l <= cur)         reach   pick?   count
1       0     [0, 3)                         3       yes     1
2       3     [1, 4) [2, 6) [3, 5)           6       yes     2
3       6     [5, 10) [6, 8)                 10      yes     3
stop: cur = 10 >= T = 10                                     answer 3
```

Every shift was read exactly once, and the answer is 3, as expected.

Now the second match, `T = 5`, sorted as `[0, 2)`, `[3, 5)`, `[4, 6)`:

```text
round   cur   read shifts (l <= cur)         reach   pick?   count
1       0     [0, 2)                         2       yes     1
2       2     none: [3, 5) starts at 3 > 2   2       gap     -> -1
```

At moment 2 no new shift can start, and `reach` is still 2. The answer is `-1`.

One more run, on the second sample: `T = 12`, shifts sorted as `[0, 4)`, `[2, 7)`, `[4, 9)`, `[9, 15)`.

```text
round   cur   read shifts (l <= cur)         reach   pick?   count
1       0     [0, 4)                         4       yes     1
2       4     [2, 7) [4, 9)                  9       yes     2
3       9     [9, 15)                        15      yes     3
stop: cur = 15 >= T = 12                                     answer 3
```

Two details show up here. In round 2, `[4, 9)` starts exactly at `cur = 4` and is read, because the test is `<=`. And in round 3, `cur` jumps to 15, past `T = 12`, so the loop must stop on `cur >= T`, not on `cur == T`. The shift `[2, 7)` was a candidate in round 2 but lost to `[4, 9)`; it is never looked at again, and it never needs to be.

A **wrong turn** worth seeing: after sorting, it is tempting to simplify the loop to "for each shift in order, if it starts by `cur` and ends after `cur`, take it". That is the trap of the fourth example: it takes every shift that improves the end, one by one, instead of the best one among all that could take over. The inner `while` loop is what makes the method look at **all** candidates before it commits to one. The lesson: in a greedy step, collect the whole candidate set first, then choose.

How badly can that wrong turn miss? Take shifts that start one minute apart and are each 50 minutes long: `[0, 50)`, `[1, 51)`, `[2, 52)`, and so on, with `T = 100`. Every shift ends one minute later than the one before, so the wrong loop takes all of them, about 51 shifts. The real answer is 2: `[0, 50)` and then `[50, 100)`, the shift that ends last among all those that have started by minute 50. The wrong loop is off by a factor of 25, not by one. Our tests contain exactly this kind of staircase.

## Writing The Solution

If the examples and the pseudocode are done, the code is short. Some sanity checks before we write:

- Does `cur` start at **0**, not at the first shift's start? Yes. Minute 0 must be covered too.
- Is the test for "can take over" **`l <= cur`**? Yes. Touching is a smooth handover.
- Is the gap test **`reach == cur`** after reading all candidates? Yes. Then no shift covers moment `cur`.
- Does the loop stop at **`cur >= T`**, not `cur == T`? Yes. The last shift may stick out past `T`, so `cur` can jump over it.
- Is the pointer `i` **never reset** between rounds? Yes. That is what makes the pass linear.
- Is the pointer **reset for each match**? Yes. Each call of the function sorts its own list and starts its own `i`.

All values are at most `10^6`, so a 32-bit `int` is enough everywhere. The `main` part reads `t` matches one after another; for each match it reads `n` and `T`, then `n` pairs, calls the function and adds one line to the output. All the output is collected and printed once at the end, which matters in Python and Java when there are `10^4` matches. In Java we sort an `int[][]` with a comparator on the start; in C we use `qsort` on a small struct; in JavaScript we sort an array of pairs with `(x, y) => x[0] - y[0]`, which is safe because the numbers are small enough that the difference never overflows.

[[code-tabs]]

> **Note:** In C++ we call `std::max` with the `std::` written out. With `using namespace std`, naming your own helper `max` would clash with the library one, and some judges then pick the wrong function. It is a good habit to write library names in full in contest code.

## Testing / Reflection

Let's watch the first sample: each shift as it is read, each pick, and the gap in the second match.

[[visual:camera-cover-dry-run]]

### What is the time complexity?

Sorting costs `O(n log n)`. After that, the pointer `i` moves forward only, so the inner loop runs at most `n` times in total over all rounds, and there are at most `n` rounds. The time complexity is **`O(n log n)`** for one match, and `O(N log N)` for the whole input with `N ≤ 2 · 10^5` shifts.

```text
method                         5 * 10^4 shifts, all needed
scan all shifts every round    about 2.5 * 10^9 steps
sort + one pointer             about 8 * 10^5 steps
```

### What is the space complexity?

`O(n)` for the list of shifts. The greedy itself needs only `cur`, `reach`, `count` and `i`.

### How to check an answer by hand

When a test prints a number you do not trust, two quick checks help. To see that the answer is **not too small**, look at the moment `0`: list the shifts that cover it and take the farthest end, `e1`. Then look at the moment `e1`: list the shifts that cover it and take the farthest end, `e2`. Each step is forced to need one more shift, so the number of steps until you pass `T` is a lower bound, and it is exactly what the greedy computes. To see that the answer is **not too big**, write down the picked shifts and check that each one starts at or before the end of the one before it, that the first starts at `0`, and that the last ends at or after `T`. If both checks agree, the number is right.

### Interesting observations

- The answer never needs more than one shift that starts at minute 0: the greedy takes the longest of them, and any other one ends sooner.
- The picked shifts have strictly growing starts and strictly growing ends. A new pick always comes from the shifts read in the latest round, and those start after the moment where the round before looked, which is after the start of the previous pick.
- Duplicate shifts change nothing. The greedy reads both and picks at most one, because after the first is picked, `cur` has moved to its end and the copy can no longer go past it.
- If you print the picked shifts too, you get one best group. There may be other best groups: in the first match `[3, 5)` cannot replace `[2, 6)`, but in other inputs two candidates often reach equally far.
- The method works the same on real numbers instead of whole minutes. Nothing in it uses the fact that times are integers, except the meaning of a "1-minute" gap in the story.
- The problem is the mirror image of the lesson's merge. Merge asks "which blocks does the union form?"; this one asks "how few pieces build one block from `0` to `T`?". Both start by sorting by start, and both walk the list once.

### Common mistakes

- Testing `l < cur` instead of `l <= cur`, so an exact handover counts as a gap.
- Testing `l <= cur + 1`, as if a shift `[l, r)` also covered minute `r`. Then a real 1-minute gap is missed.
- Starting `cur` at the smallest start instead of at 0. If nobody starts at minute 0, the answer must be `-1`.
- Counting every shift that pushes the covered end, instead of choosing the farthest among all that can take over.
- Stopping at `cur == T`. When the last shift sticks out, `cur` jumps past `T` and the loop never stops at equality; use `>=`.
- Rescanning all shifts in every round: correct, but `O(n · answer)`.

How sure can we be? A **stress test**: thousands of random matches with `T` up to 15 and up to 8 shifts, comparing the greedy with a check of every group of shifts (`2^8 = 256` groups, each checked minute by minute). The strict `<` bug and the "take every extender" bug both show up within a few dozen matches.

### Edge cases our tests check

One shift that covers the whole match; one shift that misses minute 0; a shift that runs far past `T`; exact handovers at every step; a 1-minute gap between two long shifts; coverage that starts at minute 1; a long shift that starts a little later than several short ones (the "take every extender" trap); many matches in one file; `5 · 10^4` shifts that are all needed in a chain, which makes the rescanning method time out; the largest `T`, `10^6`.

### Interview follow-ups

- "Print which students to pick." Remember, in each round, the index of the shift that gave `reach`, and print those indices.
- "Each student has a fee; minimise the total fee instead of the count." The greedy is no longer right: a cheap short shift can beat an expensive long one. Sort by end and use dynamic programming over the end points, with a structure that gives the cheapest way to cover up to each point.
- "Cover only a part, `[A, B)`, not `[0, T)`." Start `cur` at `A` and stop at `B`. Shifts that end at or before `A` are useless; the pointer reads past them.
- "Every moment needs **two** cameras." Then the simple greedy breaks. Two layers of coverage can be built with a sweep that tracks how many picked shifts are active, or with a flow model for small inputs.
- "The shifts arrive one by one and you must say the current answer after each." Each new shift can change many choices; for small inputs re-run the greedy, and for large ones keep the shifts in a sorted structure and recompute only from the first round the new shift can affect.
- "The range is circular, like a 24-hour day." Cut the circle at some point, try each shift that covers the cut as the first pick, and run the straight greedy for the rest. The trick is to try only the candidates for one fixed moment.
- "Some students can film only if their friend is also picked." Constraints like this break the greedy entirely; say so, and suggest a search or an integer program for small inputs. Knowing when a greedy stops working is part of the answer.

**Reflection links a new idea to an old one: like merging, covering starts with a sort by start; the new part is the greedy choice "among everyone who can take over now, pick whoever goes farthest", and a pointer that never moves back is what turns that choice from `O(n · answer)` into one pass.**
