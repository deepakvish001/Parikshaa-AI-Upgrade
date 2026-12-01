## Problem

**Scores arrive one by one. After each one, take the middle score of all the scores so far (the lower middle when their number is even). Print the sum of these `n` middle scores. Write it as `middleSum(scores)`.**

```text
Input              Output
5                  160
40 10 70 30 50
```

The middles are `40`, `10`, `40`, `30`, `40`, and `40 + 10 + 40 + 30 + 40 = 160`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the questions are "which middle for an even count?" (the lower one), "do equal scores count separately?" (yes) and "do you want every middle printed?" (no, only their sum, which needs 64 bits).

Let's break the statement into its **key parts**:

- Scores arrive **one at a time**, and after **each** one we need the middle of **all scores so far**.
- With `m` scores, the middle is the `((m + 1) / 2)`-th smallest (rounding down): the **lower middle** for even `m`.
- Equal scores are separate entries: `5 5 5` has middle 5.
- We print only the **sum** of the `n` middles.
- `n` is up to **100000**, scores up to `10^6`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long middleSum(const vector<int>& scores) {
    // returns the sum, over every prefix of scores, of the lower middle score of that prefix
}
```

We don't know the inside yet. But we know it is an **online** question: after each new score the answer is needed before the next score is looked at. The set only grows; nothing is ever removed.

### Questions about the input

- Can a score be 0? **Yes.** It is a real score and counts.
- Can scores repeat? **Yes.** Then the middle may sit inside a run of equal scores.
- Are the scores sorted? **No**, they come in batting order.
- Does the order of arrival matter for the answer? **Yes.** The same scores in another order give other middles along the way (only the last middle is the same), so we must process them in the given order.

### Questions about the middle

- With 1 score, the middle is that score. The sum starts with it.
- With 2 scores `a ≤ b`, the middle is `a`, the lower one.
- With `m` scores, exactly `(m + 1) / 2` of them (rounding down) are at most the middle when we count it in the lower half: the middle is the **largest of the smaller half**, where the smaller half has `ceil(m / 2)` scores.

### Questions about the halves

- How big is the smaller half? `ceil(m / 2)` scores: 1 of 1, 1 of 2, 2 of 3, 2 of 4, 3 of 5, and so on.
- Can equal scores be split between the halves? **Yes.** In `5 5 5 5` the smaller half holds two fives and the bigger half the other two. The rule is "everything in the smaller half is **at most** everything in the bigger half", with equality allowed.
- Does the middle ever come from the bigger half? **No**, with this size rule it is always the largest score of the smaller half.

### Questions about the output

- How big is the sum? `n` middles of up to `10^6`: up to `10^11`. That needs **64 bits**.
- Can the sum be 0? **Yes**, if every middle is 0 (for example `0 1000000 0`).

> **Note:** The last observation is the whole idea: "the middle is the largest score of the smaller half". If we can always see the largest of the smaller half and the smallest of the bigger half, and keep the halves the right size, the middle is one look away. A max-heap shows the largest of a set; a min-heap shows the smallest.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
9 4   ->   middles 9, then 4 (the lower of 4 and 9)   ->   13
```

**Why this example?** The smallest case with an even count. It fixes the rule: the lower middle, 4, not the upper one, 9.

```text
10 20 30 40   ->   10, 10, 20, 20   ->   60
```

**Why this example?** Rising scores. Every new score is the largest so far, so it always lands in the bigger half, and the halves must be **rebalanced** after almost every step.

```text
5 5 5 1 9 5 5   ->   5, 5, 5, 5, 5, 5, 5   ->   35
```

**Why this example?** Many equal scores. The middle is inside a run of fives all the time, and equal scores must be allowed on **both** sides of the split.

We will use the first sample for the hand run: it has both an even and an odd count, and the score 40 moves between the halves four times.

Some observations:

- Sorting all scores after every batter gives the middle, but it is `n` sorts.
- Keeping one sorted list and inserting each new score in its place is better, but an insertion in the middle of an array moves up to `m` elements.
- We never need the **whole** order, only the boundary between the two halves. That is exactly what two heaps give: a **max-heap** of the smaller half (its top is the largest small score) and a **min-heap** of the bigger half (its top is the smallest big score).

### Which tool and why

"The middle of everything so far, again and again, while scores keep arriving": from the clue map, "the smallest (or largest) so far, again and again" → **a heap**, and here two of them, one for each side of the middle. This is the **two heaps** pattern of this stage. Each new score costs one push and at most one move between the heaps, both `O(log n)`, and reading the middle is `O(1)`. Quickselect would find the middle of a fixed list in `O(m)`, but doing it `n` times is `O(n²)`; the two heaps keep the answer ready as the list grows.

### Brute force

After every batter, sort the scores so far and read the middle:

```python
for m in range(1, n + 1):
    s = sorted(a[:m])
    total += s[(m - 1) // 2]
```

It is correct, and `(m − 1) // 2` (0-based) is exactly the `((m + 1) / 2)`-th smallest (1-based). It is our `brute.py`. But it sorts `n` lists of growing length: about `n² log n / 2` steps, far too many for 100000 batters. Even the smarter "insert into a sorted list" version is `O(n²)` because of the moving. To see the size: with 100000 scores, the insertions move about `100000² / 4 = 2.5 · 10^9` elements in total. A fast `memmove` can do that in a few seconds in C, but Python's `bisect.insort` and Java's `ArrayList.add(i, x)` are slower, and the sort-every-time version is hopeless: about `10^11` comparisons.

What about quickselect, the tool for "the `k`-th smallest" from this stage? It finds the middle of a fixed list in `O(m)` expected time. But we need the middle of `n` different lists (every prefix), and running quickselect on each one is `O(n²)` again. Quickselect answers one question about a list that does not change; two heaps answer the same question again and again about a list that grows.

### Optimal

Keep two heaps:

- `low`: a **max-heap** with the smaller half of the scores;
- `high`: a **min-heap** with the bigger half;

with two rules after every step:

1. **Order:** every score in `low` is `≤` every score in `high`.
2. **Sizes:** `len(low) == len(high)` or `len(low) == len(high) + 1`.

Then `low`'s top is the `ceil(m / 2)`-th smallest score, which is the lower middle.

For each new score `x`:

1. If `low` is empty or `x ≤ top(low)`, push `x` into `low`; otherwise push it into `high`. (This keeps rule 1.)
2. Rebalance: if `low` has two more than `high`, move `low`'s top to `high`; if `high` has more than `low`, move `high`'s top to `low`. (This restores rule 2 and keeps rule 1, because we move the boundary score.)
3. Add `top(low)` to the sum.

```python
for x in scores:
    if not low or x <= -low[0]:
        heappush(low, -x)
    else:
        heappush(high, x)
    if len(low) > len(high) + 1:
        heappush(high, -heappop(low))
    elif len(high) > len(low):
        heappush(low, -heappop(high))
    total += -low[0]
```

(Python's `heapq` is a min-heap, so `low` stores negated scores: its smallest stored number is its largest score.)

Let's run it by hand on the first sample, `40 10 70 30 50`. We write each heap as a sorted list for reading; the top of `low` is its **last** element, the top of `high` its **first**.

```text
x    insert into     before rebalance        rebalance            after               middle
40   low (empty)     low [40]  high []        -                    low [40] high []     40
10   low (10 <= 40)  low [10 40] high []      move 40 to high      low [10] high [40]   10
70   high (70 > 10)  low [10] high [40 70]    move 40 to low       low [10 40] high [70] 40
30   low (30 <= 40)  low [10 30 40] high [70] move 40 to high      low [10 30] high [40 70] 30
50   high (50 > 30)  low [10 30] high [40 50 70]  move 40 to low   low [10 30 40] high [50 70] 40
sum = 40 + 10 + 40 + 30 + 40 = 160
```

The score 40 travels back and forth: it is always the score right at the boundary, so it is the one that moves whenever a half gets too big. Check the even steps: after 2 scores the middle is 10 (the lower of 10 and 40), and after 4 scores it is 30 (the lower of 30 and 40).

Here is the state after the fourth score, drawn as two heaps facing each other. The smaller half shows its largest score on top, the bigger half its smallest:

```text
   low (max-heap)          high (min-heap)
        30                      40
       /                       /
     10                      70
   top = 30 = middle      top = 40 = the next score up
```

The middle sits on top of `low`, and the score just above the middle sits on top of `high`. Everything else is hidden inside the heaps, in no useful order, and that is fine.

The rising example `10 20 30 40` shows the rebalance at work on every other step:

```text
x    insert    before               rebalance          after                  middle
10   low       low [10] high []     -                  low [10] high []       10
20   high      low [10] high [20]   -                  low [10] high [20]     10
30   high      low [10] high [20 30] move 20 to low    low [10 20] high [30]  20
40   high      low [10 20] high [30 40] -              low [10 20] high [30 40] 20
sum = 60
```

Every new score is the largest so far, so it always goes into `high`, and whenever `high` becomes bigger than `low`, its smallest score (the boundary) moves down.

The second sample, `1000000 0 1000000 0 1000000 0`, shows the lower middle on even counts:

```text
after 1: low [1000000]              high []                    middle 1000000
after 2: low [0]                    high [1000000]             middle 0
after 3: low [0 1000000]            high [1000000]             middle 1000000
after 4: low [0 0]                  high [1000000 1000000]     middle 0
after 5: low [0 0 1000000]          high [1000000 1000000]     middle 1000000
after 6: low [0 0 0]                high [1000000 1000000 1000000] middle 0
sum = 3000000
```

With the upper middle, the even steps would give `1000000` instead of 0, and the sum would be `6000000`.

> **Note:** The size rule `len(low) == len(high)` or `len(high) + 1` is what makes `top(low)` the **lower** middle. If you keep `high` the bigger one instead, `top(high)` is the **upper** middle. Both are correct designs for their own question; this statement asks for the lower one, so `low` gets the extra score. The opposite design (let `high` keep the extra score) gives `top(high)` = the upper middle, and `(top(low) + top(high)) / 2` = the average of the two middles when `m` is even, which is what statistics usually calls "the median". Our statement avoids fractions by asking for the lower one.

### What a new score can do to the middle

There are only three cases, and it helps to see them once:

- The new score is **below** the middle. It goes into `low`. If `low` was already one bigger, its top (the old middle) moves up into `high`, and the new middle is the next score down. Otherwise the middle stays.
- The new score is **above** the middle. It goes into `high`. If `high` now has more scores than `low`, its smallest score moves down and becomes the new middle. Otherwise the middle stays.
- The new score is **equal** to the middle. It goes into `low` (because of `≤`), and the same as the first case happens; with equal values the middle's value does not change either way.

So each new score moves the middle by at most one position in the sorted order, and at most one score crosses between the heaps. That is why one `if / else if` is enough for the rebalance.

### Why the two heaps are correct

Assume rules 1 and 2 hold before a new score `x` arrives.

- **The push keeps rule 1.** If `x ≤ top(low)`, then `x` is at most the largest small score, which is at most every big score (rule 1 before), so `x` belongs in `low`. Otherwise `x > top(low)`, so `x` is bigger than every small score, and putting it in `high` keeps rule 1. It does not matter that `x` may be smaller than `top(high)`: rule 1 only compares the two halves with each other, and inside `high` the heap keeps its own order.
- **The rebalance keeps rule 1 and restores rule 2.** After one push the sizes are off by at most one step from the rule, so at most one move is needed. (Before the push the sizes differ by 0 or 1; one push changes one size by 1, so the difference becomes −1, 0, 1 or 2, and only −1 and 2 need a move.) Moving the **top** of a heap moves the boundary score: the largest of `low` becomes the smallest of `high` (it is at most everything in `high`), or the smallest of `high` becomes the largest of `low`. Either way, rule 1 still holds.
- **So `top(low)` is the middle.** By rule 1, `low` holds the `len(low)` smallest scores, and by rule 2, `len(low) = ceil(m / 2)`. So `top(low)` is the `ceil(m / 2)`-th smallest score. And `ceil(m / 2) = floor((m + 1) / 2)` for every whole `m`, which is exactly the position the statement asks for.

A wrong turn worth seeing: in C++, declare both heaps as `priority_queue<int>`. That is a max-heap for both. `high`'s top is then the **largest** big score, and when `high` gets too big, the code moves its largest score into `low`, breaking rule 1. On the first sample, at the third score it moves 70 instead of 40 into `low`, and announces 70. **Lesson: two heaps facing each other must point in opposite directions. Say which one shows the largest and which the smallest, and check each declaration against that sentence.**

A second wrong turn: push each score into the right half by comparing with `top(low)`, but never rebalance. On rising scores everything after the first goes into `high`, `low` keeps one score forever, and its top is the first score, not the middle. **Lesson: the order rule says where a score goes; the size rule says where the middle is. Both must be maintained after every step.**

A third wrong turn: keep the halves so that `high` is the bigger one and read `top(high)`. That is the upper middle. On the second sample it gives `6000000`. **Lesson: read the tie rule of the statement ("the lower one") and decide which heap gets the extra score before writing code.**

A fourth wrong turn is the type: `int total`. The middles are at most `10^6`, which fits, but 100000 of them add up to about `10^11`. **Lesson: the type of a sum depends on how many terms it has, not only on how big each one is.**

A fifth, smaller wrong turn: decide where a new score goes by comparing it with `top(high)` ("if it is at least the smallest big score, it is big"). That works, but only when `high` is not empty, and `high` **is** empty after the first score. Comparing with `top(low)` first, and handling "`low` is empty" (only at the very start), is simpler: `low` is never empty after the first score, because the size rule gives it at least as many scores as `high`. **Lesson: compare with the heap that is guaranteed to be non-empty.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `low` a **max**-heap and `high` a **min**-heap? C++: `priority_queue<int>` and `priority_queue<int, vector<int>, greater<int>>`. Java: `Collections.reverseOrder()` for `low`, default for `high`. Python: negatives in `low`.
- Does a new score go into `low` when `low` is empty or `x ≤ top(low)`? Yes.
- After the push, at most **one** move rebalances? Yes, and the two `if` branches cover both directions.
- Is the middle `top(low)`, the lower middle? Yes.
- Is the sum **64-bit**? Yes.

[[code-tabs]]

Language notes:

- **C++** has both heaps ready in `priority_queue`; `greater<int>` turns it into a min-heap. `top()` reads, `pop()` removes and returns nothing.
- **Java**'s `PriorityQueue` is a min-heap by default, the opposite of C++. `low` needs `Collections.reverseOrder()`. `peek()` reads, `poll()` removes and returns.
- **Python** has only a min-heap (`heapq`), so `low` stores `−x`. Every read of `low` must negate back: `−low[0]`.
- **C** and **JavaScript** carry a small array heap with a direction flag (or a comparison function), used once as a max-heap and once as a min-heap.
- The input is 100000 numbers on one line: read them all at once.
- **Java** stores `Integer` objects in the heaps. Comparing two `Integer`s with `==` compares references, not values; our code only uses `<=` (which unboxes), and `peek()` is unboxed into an `int` before it is added to the `long` sum.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each frame either moves the boundary score between the halves or announces the new middle and the running sum.

[[visual:coach-middle-dry-run]]

### What is the time complexity?

Each score does one push and at most one move (a pop and a push), each `O(log n)`, and one `O(1)` read of the middle. So the time complexity is `O(n log n)`: about `100000 · 3 · 17 ≈ 5` million heap steps.

### What is the space complexity?

The two heaps together hold all `n` scores: `O(n)`.

### Interesting observations

- The heaps never hold the scores in sorted order; they only keep the **boundary** visible. That is all a middle needs, and it is why two heaps beat a sorted list.
- The score that moves between the heaps is always a boundary score. In the first sample it is 40 four times in a row.
- On rising scores every new score first goes into `high` and then, every other step, `high`'s smallest moves to `low`. On falling scores the same happens in the other direction. Both are the busiest cases for the rebalance.
- The same two heaps answer "the `p`-th percentile so far" for any fixed `p`: keep `low` at `ceil(p · m)` scores instead of `ceil(m / 2)`.
- Our answer is a sum of middles, so one wrong middle changes it. That makes the single printed number a strict check: a solution that is right on most steps but wrong on a few still fails.
- The sum of middles on a random batch is close to `n` times the median of the score range: about `100000 · 5 · 10^5 = 5 · 10^10` for scores up to `10^6`. Our first large random test prints `49899618016`, right on that estimate.

### Common mistakes

- Two max-heaps (or two min-heaps) by accident.
- No rebalance after the push.
- The upper middle instead of the lower one.
- `int` for the sum.
- Comparing the new score with `top(high)` when `high` is empty (a crash in C++ and Java); compare with `top(low)` and handle "empty" first.
- In Python, forgetting to negate when reading `low`'s top: the middle comes out negative.
- Rebalancing **before** the push instead of after it: the sizes are then checked one score too early.

### A quick stress test

Compare with `brute.py` on random lists of 1 to 15 scores from a tiny range (0 to 5, so equal scores are everywhere), plus rising, falling and zigzag lists. The zigzag case, very low and very high scores in turn, makes the middle jump between the two groups and catches a wrong size rule at once.

### Counting the work

For each score: one push (`O(log n)`), at most one pop and one push for the rebalance, and one read of the top. On 100000 scores that is at most about `3 · 100000 · 17 ≈ 5 · 10^6` swaps in the heaps. In Python with `heapq` (written in C) the whole run takes a fraction of a second; in Java the boxing of `Integer` values costs a little extra but stays far below the limit.

### How the tests catch each wrong solution

- **Upper middle:** the second sample and every test with an even number of batters where the two middle scores differ, which is almost every test.
- **Two max-heaps:** the first sample, rising scores, and most random tests.
- **No rebalance:** the first sample and every rising or zigzag test.
- **`int` sum:** the large tests with big scores (sums near `10^11`).
- **Sorting every time:** correct, but 100000 sorts on the large tests.

### Edge cases our tests check

One batter; two batters; all zeros; rising and falling scores; many equal scores around the middle; even counts where the lower middle matters; the largest scores; three distinct values in 100000 scores; zigzag scores; and the case where all middles are 0 although some scores are huge.

### Interview follow-ups

- "Also allow a score to be removed (a batter is disqualified)." Use lazy deletion: keep a count of "to delete" for each value, and clean the tops when they are marked; the size bookkeeping must count only live scores.
- "The median of the last `k` scores only (a sliding window)." Two heaps with lazy deletion again, or an order-statistics tree.
- "Print the middle after every batter." Same loop, print instead of add; the output becomes the bottleneck.
- "Scores are only 0 to 300 (real cricket scores)." A counting array of 301 cells and a pointer that moves at most one step per score is even simpler: `O(n + 300)`.
- "Two coaches merge their batches: give the middle of the union." Push every score of one pair of heaps into the other and rebalance; or, if both batches are sorted, find the middle of two sorted arrays with a binary search in `O(log n)`.
- "Which batter is the middle one?" Store `(score, batter number)` pairs in the heaps; ties then need a rule (for example, the earlier batter counts as smaller).
- "The coach announces the middle only after every 10th batter." The heaps do not change; only the line that adds to the sum is guarded by `if m % 10 == 0`. The time is the same, because the heaps must absorb every score anyway.

**Reflection: a middle only needs the boundary between the smaller and the bigger half. Two heaps facing each other keep that boundary in sight, one push and at most one move per new score. Choose which heap holds the extra score from the tie rule, and point each heap in the right direction.**
