## Problem

**Hoardings stand at increasing positions `x` with brightness `h`. Over pairs `i < j` with `x[j] − x[i] ≤ k`, find the largest `h[i] + h[j] + (x[j] − x[i])`, or print `NO PAIR`. Write it as `bestPair(x, h, k)`.**

```text
Input              Output
6 5                13
1 3 4 8 10 15
4 -2 6 1 3 -1
```

The hoardings at 1 and 4 are 3 metres apart, within `k = 5`, and give `4 + 6 + 3 = 13`. No other allowed pair does better.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here ask "can the answer be negative?" (yes), "what if no pair is allowed?" (print `NO PAIR`) and "is a gap of exactly `k` allowed?" (yes). Each answer is a line of code.

Let's break the statement into its **key parts**:

- The positions are **strictly increasing**, so `i < j` means `x[i] < x[j]`.
- A pair is **allowed** when `x[j] − x[i] ≤ k` (with **equality allowed**).
- The rating is `h[i] + h[j] + (x[j] − x[i])`. It **rewards distance**, inside the limit.
- `h` can be **negative**, so the best rating can be negative.
- There may be **no allowed pair** at all.
- `n` is up to **35000**, and `k` can cover the whole road.

Before any logic, let's write the shape of the function we will fill in:

```cpp
bool bestPair(const vector<long long>& x, const vector<long long>& h, long long k, long long& best) {
    // returns false if no pair is allowed; otherwise puts the best rating in best
}
```

We don't know the inside yet. But we know the answer is a maximum over pairs, and that "no answer" must be a real possibility, not a 0.

### Questions about the input

- Are the positions sorted? **Yes**, strictly increasing. No two hoardings share a spot.
- Can `n` be 1? **Yes.** Then there is no pair: `NO PAIR`.
- Can two hoardings be at the same position? **No**, the positions strictly increase, so every gap is at least 1 metre.
- How big are the numbers? Positions up to `10^9`, `h` from `−10^9` to `10^9`, `k` up to `10^9`.

### Questions about the rating

- What is the largest rating? `10^9 + 10^9 + 10^9 = 3 · 10^9`, with two bright hoardings `10^9` apart. That passes `2^31 − 1 ≈ 2.1 · 10^9`.
- What is the smallest? About `−2 · 10^9 + 1`. Also outside `int` in the other direction, almost.
- So: **64-bit** integers for every rating.
- Does the distance part always help? **Yes**, `x[j] − x[i]` is at least 1, so between two pairs with the same brightness the wider one wins. But a wider pair may have dimmer hoardings, so the widest pair is not always the best.

### Questions about the window

- For a fixed right hoarding `j`, which left hoardings can pair with it? Exactly those with `x[j] − k ≤ x[i] < x[j]`: a block of consecutive indexes just before `j`, because the positions are sorted.
- As `j` moves right, does that block move right too? **Yes.** Both of its ends only move right: `x[j] − k` grows, and the right end is `j − 1`.
- Can the block be empty? **Yes**, when the gap to the previous hoarding is more than `k`. Then `j` pairs with nobody.

### Questions about the output

- Can the answer be 0? Yes, by chance. But 0 must not be the "nothing found" value: `NO PAIR` and `0` are different answers.
- Can the answer be negative? **Yes**, if every allowed pair has dim hoardings.

> **Note:** The rating mixes the two hoardings: `h[i] + h[j] + x[j] − x[i]`. The trick of this problem is to **separate** them: `(h[i] − x[i]) + (h[j] + x[j])`. The first bracket depends only on `i`, the second only on `j`. Then, for a fixed `j`, we simply want the `i` with the largest `h[i] − x[i]` among the allowed ones.

Now we understand the input and the output. Let's find the solution. The plan in one line: split the rating, then find the best partner of each hoarding inside a window that slides to the right.

## Coming Up With The Solution

Let's look at a few examples first.

```text
k = 3, x = 0 3, h = 10 20   ->   10 + 20 + 3 = 33
```

**Why this example?** The two hoardings are exactly `k` apart, and the pair is allowed. A code that uses `< k` prints `NO PAIR` here.

```text
k = 1, x = 1 2 3, h = -5 -7 -9   ->   -11
```

**Why this example?** Every rating is negative. The answer is `−11`, not 0. A code that starts with `best = 0` prints 0.

```text
k = 3, x = 1 2 3 4 5, h = 10 0 0 0 10   ->   13
```

**Why this example?** The two brightest hoardings are 4 apart, too far. The best allowed pairs use only one of them: `10 + 0 + 3 = 13`. A code that forgets the window pairs the two tens and prints 24.

We will use the first sample for the hand run: it has hoardings that leave the window, a partner that is replaced by a better one, and a best pair that is not the farthest one.

Some observations:

- With the split `(h[i] − x[i]) + (h[j] + x[j])`, call `v[i] = h[i] − x[i]` the **partner value** of `i`. For each `j`, the best partner is the allowed `i` with the largest `v[i]`.
- The allowed `i` for `j` are the indexes `i < j` with `x[i] ≥ x[j] − k`. As `j` moves right, `x[j] − k` grows, so hoardings leave the window from the **left**, and each new `j` joins it on the **right**.
- So we need the **maximum of `v` over a sliding window** whose width (in indexes) changes from step to step. That is the job of a monotonic deque.

Here is the window on the first sample, for each right end `j` (positions, `k = 5`):

```text
j at 3:   window [ 1 ]                 positions >= -2
j at 4:   window [ 1  3 ]              positions >= -1
j at 8:   window [ 4 ]                 positions >= 3   (1 and 3 have left)
j at 10:  window [ 8 ]                 positions >= 5   (4 has left)
j at 15:  window [ 10 ]                positions >= 10  (8 has left)
```

The window's left edge jumps by different amounts (sometimes two hoardings leave at once, sometimes none), and its right edge moves by one. A deque handles both: the front pops cover any number of departures, and each step adds one hoarding at the back.

Why is the split allowed? It is only arithmetic: `h[i] + h[j] + (x[j] − x[i]) = (h[i] − x[i]) + (h[j] + x[j])`. Nothing is lost or added. What makes it useful is that the `j`-part is the **same** for every partner of `j`, so maximising over `i` means maximising the `i`-part alone. A split where both brackets still depend on both indexes (for example keeping `x[j] − x[i]` together) would not help.

### Which tool and why

"The best partner within distance `k`", with the window sliding right as we go: from the clue map, "in every window" → **a monotonic deque**. The window is not a fixed number of hoardings but a fixed **distance**, so the left edge moves by a varying amount each step; the deque does not care, because it drops from the front whatever is too far behind. Each index enters the deque once and leaves it once, so the whole scan is `O(n)`. The split of the rating into an `i`-part and a `j`-part is what turns a pair problem into a window-maximum problem; without it, no deque would help.

### Brute force

For every `j`, walk back over the earlier hoardings that are within `k`, and try each:

```python
for j in range(n):
    i = j - 1
    while i >= 0 and x[j] - x[i] <= k:
        best = max(best, h[i] + h[j] + x[j] - x[i])
        i -= 1
```

It is correct (and with a "no answer yet" start, it prints `NO PAIR` properly). When `k` is small, few hoardings are within reach and it is fast. But when `k` covers the whole road, every `j` walks back over all earlier hoardings: `35000 · 35000 / 2 ≈ 6 · 10^8` steps. Our anti tests do exactly that. In Python each step of the inner loop costs about 0.1 microseconds at best, so `6 · 10^8` steps is a minute; the limit is 3 seconds. The deque does about `3 · 35000` operations on the same test.

What if the positions were not sorted? Then "the hoardings in reach" would not be a block of consecutive indexes, and the deque would not apply directly. We would first sort the hoardings by position, keeping each `h` with its `x`. Here the statement gives them sorted, which saves that step, but it is worth checking in every window problem: a sliding window needs an order to slide along.

### Optimal

Keep a deque `dq` of indexes. It always satisfies two rules:

1. Every index in it is **within reach** of the current `j`: `x[i] ≥ x[j] − k`.
2. Their partner values **strictly fall** from the front to the back: `v[dq[0]] > v[dq[1]] > ...`.

So the front is the best partner. For each `j`:

1. **Drop** from the front every index that is too far behind: `x[front] < x[j] − k`.
2. If the deque is not empty, **try** the pair `(front, j)`: rating `v[front] + h[j] + x[j]`.
3. **Push** `j`: first pop from the back every index whose value is `≤ v[j]`. They can never be the best partner again: `j` is better or equal, and `j` stays in reach longer, because it is further right.

```python
for j in range(n):
    while dq and x[dq[0]] < x[j] - k:
        dq.popleft()
    if dq:
        i = dq[0]
        score = h[i] - x[i] + h[j] + x[j]
        best = score if best is None else max(best, score)
    while dq and h[dq[-1]] - x[dq[-1]] <= h[j] - x[j]:
        dq.pop()
    dq.append(j)
```

Notice the order: we try `j` as the **right** end of a pair before we push it as a possible **left** end. A hoarding must not pair with itself.

Let's run it by hand on the first sample, `k = 5`. Positions `1 3 4 8 10 15`, brightness `4 −2 6 1 3 −1`, so the partner values `v = h − x` are `3 −5 2 −7 −7 −16`. Hoardings are numbered from 1, the deque holds their numbers.

```text
j  x   h   v    drop (x < x[j] - 5)     try front                 push           deque after
1  1   4   3    -                       empty                     push 1         [1]
2  3   -2  -5   need x >= -2: none      1: 3 + (-2) + 3 = 4       push 2         [1, 2]
3  4   6   2    need x >= -1: none      1: 3 + 6 + 4 = 13         pop 2, push 3  [1, 3]
4  8   1   -7   need x >= 3: drop 1     3: 2 + 1 + 8 = 11         push 4         [3, 4]
5  10  3   -7   need x >= 5: drop 3     4: -7 + 3 + 10 = 6        pop 4, push 5  [5]
6  15  -1  -16  need x >= 10: keep 5    5: -7 + (-1) + 15 = 7     push 6         [5, 6]
best = 13
```

The answer is 13, from the pair (1, 3), the hoardings at 1 and 4. Look at step 3: hoarding 2 (value `−5`) is popped from the back, because hoarding 3 (value 2) is both better and further right. At step 5, hoarding 4 (value `−7`) is popped by hoarding 5 with the **same** value `−7`: the `≤` in the back test pops equals too, which keeps the deque strictly falling.

The second sample, `k = 1`, positions `1 2 3`, brightness `−5 −7 −9`, values `−6 −9 −12`:

```text
j  drop             try front                push   deque
1  -                empty                    1      [1]
2  need x >= 1      1: -6 + (-7) + 2 = -11   2      [1, 2]
3  need x >= 2:     2: -9 + (-9) + 3 = -15   3      [2, 3]
   drop 1
best = -11
```

The best is `−11`. Because `best` started as "no answer" (`None` in Python, a `found` flag in C++ and Java), the first try sets it to `−11`, and the later `−15` does not beat it. With `best = 0` the program would print 0, a rating no pair has.

And the third example, `k = 3`, positions `1 2 3 4 5`, brightness `10 0 0 0 10`, values `9 −2 −3 −4 5`:

```text
j  drop               try front               push   deque
1  -                  empty                   1      [1]
2  need x >= -1       1: 9 + 0 + 2 = 11       2      [1, 2]
3  need x >= 0        1: 9 + 0 + 3 = 12       3      [1, 2, 3]
4  need x >= 1        1: 9 + 0 + 4 = 13       4      [1, 2, 3, 4]
5  need x >= 2:       2: -2 + 10 + 5 = 13     5      [5]
   drop 1
best = 13
```

At `j = 5` the great partner (value 9) has just left the window, so the best available is hoarding 2, and the pair `(2, 5)` ties the earlier 13. Without the drop, the code would pair hoarding 1 with hoarding 5 for `9 + 10 + 5 = 24`, a pair 4 metres apart.

> **Note:** The two `while` loops pop from **different ends** for **different reasons**. The front pops are about **distance** (too far behind to pair). The back pops are about **value** (never the best again). Mixing them up, for example popping the front by value, gives a deque that answers the wrong question.

### Why the deque is correct

The two rules above are an invariant. Here is why each step keeps them and why the front is the right partner.

- After the drops, every index left has `x[i] ≥ x[j] − k`, and the dropped ones were exactly those with `x[i] < x[j] − k`. Since `x[j] − k` only grows with `j`, a dropped index never comes back into reach. So rule 1 holds, and nothing that could still pair was lost.
- Could an index popped from the **back** at some earlier step have been the best partner for this `j`? It was popped by some `j'` with `v[j'] ≥ v[it]` and `j'` further right. If the popped one is in reach of `j`, then `j'` is too (it is further right, so closer to `j`). And `j'` (or something that popped it in turn, by the same argument) is still in the deque with a value at least as big. So the best value in reach is still in the deque. In short: every index that is removed from the back was "dominated" by a newer index that is at least as good and lasts at least as long. Throwing dominated candidates away is the whole idea of every monotonic structure in this stage.
- Rule 2 (values strictly falling) means the front has the largest value of all indexes in the deque, so it is the best partner in reach.

### How the time stays linear

There is a `while` loop for the front and one for the back inside the `for` loop. Count per index instead: every index is pushed **once**, and popped **at most once**, either from the front or from the back. So all the pops together are at most `n`, and the time complexity of the scan is `O(n)` plus one failed test per `while` per step. This is the amortized argument of this stage again.

A wrong turn worth seeing: "start with `best = 0`". On the second sample it prints 0, and on a road where every gap is bigger than `k` it prints 0 instead of `NO PAIR`. **Lesson: the starting value of a maximum must be something no real answer can be: "none yet", or minus infinity, never 0 when answers can be negative.**

A second wrong turn: drop the front when `x[j] − x[front] ≥ k` (the `<`/`≤` mix-up). Then a partner exactly `k` behind is dropped one step too early. The minimal test with two hoardings exactly `k` apart prints `NO PAIR` instead of 33. **Lesson: translate "at most `k`" into code once, carefully, and test it with a gap of exactly `k`.**

A third wrong turn is to skip the window and keep only the best `v[i]` so far over **all** earlier hoardings. It is the classic "best partner before me" trick, and it is right when there is no distance limit. Here it pairs hoardings that are too far apart, like the two tens in the third example. **Lesson: a running maximum is a deque with no front pops; once items can expire, you need the front pops, and so the deque.**

A fourth wrong turn is the type: `int score = h[i] − x[i] + h[j] + x[j]`. Two bright hoardings `10^9` apart rate `3 · 10^9`, and an `int` wraps it to a negative number. **Lesson: add up the worst case of each term before choosing the type.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `best` started as **"none yet"**, not 0? Yes.
- Is the front drop `x[front] < x[j] − k` (so a gap of exactly `k` stays)? Yes.
- Do we **try** `j` as the right end **before** pushing it? Yes.
- Does the back pop use `≤`, so equal values are removed too? Yes. (Using `<` would also give correct answers, with a longer deque; `≤` keeps it strictly falling.)
- Are `x`, `h`, `k` and every rating **64-bit**? Yes.

[[code-tabs]]

Language notes:

- **C++** uses `std::deque<int>` with `front`, `pop_front`, `back`, `pop_back`. `x[j] − k` can be negative (when `x[j] < k`); that is fine with signed `long long`.
- **Java** and **C** keep the deque as a plain array with two indexes, `head` and `tail`. Each index is pushed once, so an array of size `n` is enough, and the deque never wraps around.
- **JavaScript** does the same with an array and two indexes; `shift()` on a JavaScript array is `O(n)`, so it must not be used as the front pop in a loop.
- **Python** uses `collections.deque`, whose `popleft` is `O(1)`. A plain list with `pop(0)` would make every front pop `O(n)`.
- In Java the answer "none yet" is a boolean `found`; in C++ the function returns `bool` and writes the rating through a reference; in Python and JavaScript, `None` and `null`.
- **Input:** the positions and the brightness come on two separate lines of `n` numbers each. Read all numbers at once and split: the first `n` after `n` and `k` are positions, the next `n` are brightness values.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each frame drops a hoarding that is out of reach, records a better pair, or pushes a hoarding as a future partner.

[[visual:hoarding-pair-dry-run]]

### What is the time complexity?

Each index is pushed once and popped at most once. Every step also does one comparison that ends each `while` loop. So the time complexity is `O(n)`; with the input reading, linear in the size of the input.

### What is the space complexity?

The deque holds at most `n` indexes: `O(n)`.

### Interesting observations

- The deque never holds two indexes with equal partner values: the newer one always pops the older one. So the deque is a strictly falling "staircase" of values, read from left to right in position.
- When positions are evenly spaced with step `s` and `k` is a multiple of `s`, the window holds exactly `k / s` hoardings. Our "exact" tests use that shape, where many pairs sit exactly at the limit.
- If all `h` are equal, the rating is `2h + (x[j] − x[i])`: the best pair is simply the widest allowed gap. The deque finds it because the leftmost hoarding in reach has the largest `h − x`.
- The answer can be found in the same pass as "for each `j`, the best `i`", so the same loop can also print the best partner of every hoarding, at no extra cost.
- The deque length is a good measure of how "busy" a road is. On a road where `h − x` keeps falling (bright hoardings early, dim ones later), nothing is popped from the back and the deque can grow to the whole window. On a road where `h − x` rises, every new hoarding pops everything, and the deque has length 1. Both are linear in total.

### Common mistakes

- `best = 0` at the start: wrong for negative answers and for `NO PAIR`.
- `< k` instead of `≤ k`.
- A running maximum without the window.
- `int` for the rating.
- Pushing `j` before trying it: a hoarding pairs with itself and the rating `2 h[j]` sneaks in.
- `list.pop(0)` or `array.shift()` as the front pop: `O(n)` each time.
- Forgetting the drop loop entirely: the deque then remembers hoardings that left the window long ago.

### A quick stress test

Generate random roads of 4 to 25 hoardings with positions up to 100, small `k`, and brightness from `−10^9` to `10^9` (and an "all negative" variant), and compare with `brute.py`. Add "sparse" roads where most gaps are bigger than `k`, so `NO PAIR` and lonely pairs appear, and "exact" roads on a grid of step `k`.

### Reading the deque as a staircase

Draw the partner values of the hoardings in the deque, left to right in position. Because the back pops remove anything not strictly higher, the picture is always a staircase going **down** to the right: the oldest hoarding in the deque is the best partner, and every newer one is worse but will stay in reach longer. When the oldest leaves through the front (too far behind), the next step of the staircase becomes the best. When a strong new hoarding arrives, it knocks down every step that is not higher than itself and becomes the new bottom-right step. This is the same staircase as in "sliding window maximum", with the window measured in metres instead of in hoardings.

### How the tests catch each wrong solution

- **`best = 0`:** the second sample (−11), the one-hoarding test, the "every gap above `k`" test, and the dim roads.
- **`int` rating:** the "biggest possible rating" edge test and the very bright roads.
- **`< k`:** the minimal test with a gap of exactly `k`, the "every pair exactly `k` apart" test and the grid roads.
- **No window:** the "brightest two are too far" edge test and most random roads.
- **Backward scan:** correct, but the "wide" road with `k = 10^9` makes it check about `6 · 10^8` pairs.

### Edge cases our tests check

One hoarding; two hoardings exactly `k` apart; all gaps above `k`; all allowed pairs exactly `k` apart; two bright hoardings too far apart; the largest and smallest possible ratings; the brightest pair just outside the window; roads where every rating is negative; sparse roads with few allowed pairs; grids of step `k`; long falling staircases that fill the deque; and `k` covering the whole road.

### Interview follow-ups

- "Also print which two hoardings." Keep the pair `(front, j)` whenever `best` improves.
- "The rating is `h[i] + h[j] − (x[j] − x[i])` (distance is a cost)." Split it as `(h[i] + x[i]) + (h[j] − x[j])`; the same deque works with the new partner value.
- "Pick three hoardings within `k` of each other." For each right end, you need the best pair inside the window: a deque of pair values, or a DP over the window, which is a harder follow-up.
- "No distance limit, but at most `m` hoardings apart in index." The window is then a fixed number of indexes; the same deque, dropping by index instead of by distance.
- "The hoardings come one by one in a live feed, and after each one print the best rating so far." The scan already works that way: each new hoarding is a new `j`, and `best` is up to date after its step.
- "Many queries with different `k`." Sort the queries by `k` and think of the window growing; or, for each `j`, precompute where the window starts with a binary search and answer with a sparse table for range maximum of `v`. Each query is then `O(n)` or better with more structure.

**Reflection: when a pair score splits into "a part for the left one" plus "a part for the right one", the pair problem becomes "for each right end, the best left part in reach". If reach slides with the right end, a monotonic deque answers each step in amortized `O(1)`.**
