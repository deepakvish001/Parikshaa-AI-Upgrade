## Problem

**There are `n` lumps with weights `w[i]`. A press takes between 2 and `k` lumps and turns them into one, at an effort equal to their total weight. Press everything into one block with the smallest total effort.**

```text
Input                 Output
4 3                   13
4 1 3 2
```

Press `1` and `2` first (effort 3). Then press `3`, `3` and `4` (effort 10). The total is 13. The "obvious" plan, the three lightest first, `1 + 2 + 3 = 6` and then `6 + 4 = 10`, costs 16.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, when a known problem comes back with one number changed ("join two at a time" becomes "join up to `k` at a time"), ask yourself which step of the known proof used the old number. That step is where the new problem hides its trap.

Let's break the statement into its **key parts**:

- A press takes **at least 2** and **at most `k`** lumps.
- Its effort is the **sum of the weights** that go in.
- The result is **one lump**, which can be pressed again.
- We stop when **one block** is left. With `n = 1`, the effort is 0.
- We want the **smallest total effort**.
- `n` up to `100000`, weights up to `10^6`, `k` from 2 up to `100000`, and `k` may be bigger than `n`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long minPressCost(const vector<long long>& w, int k);  // smallest total effort
```

We do not know the method yet, but we know what goes in and what comes out.

### Questions about the input

- Can `n = 1`? **Yes.** Then nothing is pressed and the answer is 0.
- Can `k ≥ n`? **Yes.** Then one press can take everything, and the answer is the sum of all weights.
- Can weights repeat? **Yes.**
- Must every press be full? **No.** Any size from 2 to `k` is allowed.

### Questions about the output

- One number? **Yes**, the total effort.
- Does it fit in 32 bits? **No.** `100000` lumps of `10^6` grams weigh `10^11` together, and many of them are pressed more than once.

### Questions about the speed

- How many presses? **At most `n - 1`**, when every press takes 2.
- Can we sort the lumps again before every press? **No.** That is `n` sorts of up to `n` lumps.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 4, k = 3, w = 4 1 3 2   ->  13
```

**Why this example?** It is the first sample, and the smallest kind of case where the natural greedy, "always press the `k` lightest", fails. Four lumps with presses of 3 cannot be done with full presses only, and **where** the small press goes decides the answer.

```text
n = 5, k = 3, w = 7 1 4 2 5   ->  26
```

**Why this example?** It is the second sample. Five lumps fit perfectly: one press of 3 leaves 3 lumps, and one more press of 3 leaves 1. Here the natural greedy is right, and a fix that "always adds something" would break it.

```text
n = 6, k = 3, w = 5 5 5 5 5 5   ->  55
```

**Why this example?** All lumps are equal, so the order of the lumps cannot help. Only the **sizes** of the presses matter. Full presses first, `15, 15`, then `30`, cost 60. A small press first, `10`, then `15`, then `30`, costs 55.

### Think of each lump's journey

Every lump is pressed some number of times before it ends up in the block. A lump that goes into 2 presses adds its weight to the effort twice. So:

```text
total effort = sum over lumps of  w[i] · (number of presses lump i goes through)
```

Draw the presses as a tree: the block is the root, each press is a node, and the lumps are the leaves. The number of presses a lump goes through is the **depth** of its leaf. For the first sample's best plan:

```text
             [13 = 3 + 3 + 4]
            /       |        \
     [3 = 1 + 2]    3         4
       /     \
      1       2
```

Lumps 1 and 2 have depth 2, lumps 3 and 4 have depth 1: `1·2 + 2·2 + 3·1 + 4·1 = 13`. The problem is now: **build a tree where every node has 2 to `k` children, and put the heavy lumps near the top**.

Some observations:

- Heavy lumps should be shallow, light lumps deep. That is the whole idea of the classic "join the two lightest" method for `k = 2`.
- A press with fewer than `k` lumps wastes a chance: a full press puts more lumps at the same depth. So we want as many full presses as possible.
- A full press turns `k` lumps into 1, so it removes `k - 1` lumps. To go from `n` lumps to 1, we must remove `n - 1`. If `n - 1` is a multiple of `k - 1`, every press can be full. If not, exactly **one** press must be smaller.
- That one smaller press should be the **deepest** one: the one with the lightest lumps. In time, that means the **first** press.

### Brute force

The most direct idea: try every possible press at every step, and remember the best effort for each set of lumps left.

```python
def best(lumps):
    if len(lumps) == 1:
        return 0
    res = None
    for size in range(2, min(k, len(lumps)) + 1):
        for pick in combinations(range(len(lumps)), size):
            ...  # press the picked lumps, recurse on the rest plus the new lump
    return res
```

It is surely correct, because it tries everything. But the number of choices explodes: with 9 lumps it already takes about a second in Python. We use it only to check small tests.

### A tempting greedy that fails

The `k = 2` method says: always join the two lightest. The natural extension: **always press the `k` lightest** (or all that are left, if fewer).

On the first sample it presses `1, 2, 3` (effort 6), leaving `4, 6`, then presses them (effort 10): 16. But the best is 13. What went wrong? The greedy made the **last** press the small one, with only 2 lumps, and that press is at the top of the tree, where the effort is paid by everybody. The first press took 3 light lumps, which pushed lump 3 down to depth 2 for no reason.

**Lesson: a greedy that worked for `k = 2` relied on every press being full, which is always true when `k = 2`, because `n - 1` is always a multiple of `1`. Change `k`, and that hidden fact breaks.**

### Optimal

The fix is a small trick: add **empty lumps of weight 0** until every press can be full. An empty lump costs nothing to press, so adding it changes no real effort. It only takes up a place in a press, and the greedy will put those places in the **first** press, because 0 is the lightest weight there is.

How many empty lumps? Let `r = (n - 1) % (k - 1)`.

- If `r = 0`, every press can already be full. Add **none**.
- If `r ≠ 0`, add `k - 1 - r` empty lumps. Then the count minus 1 is a multiple of `k - 1`.

Then run the greedy: keep all lumps in a **min-heap**; while more than one lump is left, pop the `k` lightest, add their sum to the total, and push the sum back as a new lump.

```python
def min_press_cost(w, k):
    n = len(w)
    heap = list(w)
    r = (n - 1) % (k - 1)
    if r != 0:
        for _ in range(k - 1 - r):
            heap.append(0)
    heapq.heapify(heap)
    total = 0
    while len(heap) > 1:
        press = 0
        for _ in range(k):
            got = heapq.heappop(heap)
            press += got
        total += press
        heapq.heappush(heap, press)
    return total
```

Let's run it by hand on the first sample, from index 0. Here `n = 4`, `k = 3`, so `r = 3 % 2 = 1` and we add `3 - 1 - 1 = 1` empty lump:

```text
heap: 0 1 2 3 4
press 1: take 0, 1, 2  -> effort 3,  total 3,  heap: 3 3 4
press 2: take 3, 3, 4  -> effort 10, total 13, heap: 10
```

The empty lump makes the first press take only two real lumps, 1 and 2. The answer is 13.

Now the second sample, `n = 5`, `k = 3`: `r = 4 % 2 = 0`, so no empty lumps.

```text
heap: 1 2 4 5 7
press 1: take 1, 2, 4  -> effort 7,  total 7,  heap: 5 7 7
press 2: take 5, 7, 7  -> effort 19, total 26, heap: 19
```

The answer is 26. And the third example, six lumps of 5 with `k = 3`: `r = 5 % 2 = 1`, one empty lump.

```text
heap: 0 5 5 5 5 5 5
press 1: take 0, 5, 5  -> effort 10, total 10, heap: 5 5 5 5 10
press 2: take 5, 5, 5  -> effort 15, total 25, heap: 5 10 15
press 3: take 5, 10, 15 -> effort 30, total 55, heap: 30
```

The answer is 55, against 60 for the greedy without padding.

> **Note:** "Pad with zeros so the structure is full" is a trick worth remembering. It turns a problem with one odd step into a problem with no odd steps, and it costs nothing, because a zero adds nothing to any sum.

### The two trees, side by side

It helps to draw the losing plan for the first sample next to the winning one. The greedy without padding builds this tree:

```text
                  [10 = 6 + 4]
                    /          \
          [6 = 1 + 2 + 3]       4
           /    |    \
          1     2     3
```

Lumps 1, 2 and 3 all have depth 2, and lump 4 has depth 1: `1·2 + 2·2 + 3·2 + 4·1 = 16`. Compare with the winning tree above, where lump 3 has depth 1. The losing tree has a top press with only **two** children, so one place near the root is wasted, and lump 3 had to go deeper to make room. The winning tree has a full top press and puts the "missing" child at the bottom, in the press of the two lightest lumps. That is exactly what one empty lump does: it fills the missing place at the bottom, where a place costs the least.

### Counting presses and padding on a bigger case

Let's check the formula on a few sizes with `k = 4`, so each full press removes 3 lumps:

```text
n    n - 1   r = (n - 1) % 3   empty lumps   presses
1    0       0                 0             0
2    1       1                 2             1
4    3       0                 0             1
5    4       1                 2             2
6    5       2                 1             2
7    6       0                 0             2
10   9       0                 0             3
11   10      1                 2             4
```

Read the row `n = 5`. Five lumps with presses of up to 4: one full press leaves 2 lumps, and a press of 2 finishes. Two empty lumps make the count 7, and two full presses of 4 finish: the first takes the two empty lumps and the two lightest real lumps, which is a press of only 2 real lumps, put at the bottom. The row `n = 2` says the same thing in the smallest way: two real lumps and two empty ones make one press of 4, effort equal to the two real weights.

### Why the greedy with padding is optimal

Here is the idea of the proof, in the tree picture.

1. After padding, there is a best tree in which **every press is full**. A best tree for the padded lumps can always be rearranged so that no node has fewer than `k` children, because a gap in a press can be filled by moving a lump up from a deeper level, which never raises the effort.
2. In a best tree, the **lightest `k` lumps can be the deepest `k` leaves, siblings in one press**. If a heavier lump were deeper than a lighter one, swapping them would not raise the effort: the heavier one moves up, the lighter one moves down.
3. So the first press presses the `k` lightest. After it, the new lump stands for those `k` lumps, and the rest is the same problem with `k - 1` lumps fewer. By the same argument, the greedy is right at every step.

The padding is what makes step 1 true. Without it, some press must be smaller, and the greedy does not know where to put it.

### Wrong turns

A first wrong turn is the greedy without padding, shown above. It prints 16 on the first sample. **Lesson: when a proof needs "every step is full", check that it can be.**

A second wrong turn is padding with `k - 1 - (n - 1) % (k - 1)` lumps **always**, even when the remainder is 0. Then it adds `k - 1` empty lumps that are not needed. On the second sample it adds 2 empty lumps: the first press takes `0, 0, 1` (effort 1), and then `2, 4, 1` makes 7 and `5, 7, 7` makes 19: 27 instead of 26. Even with `n = 1` it adds an empty lump, presses it with the only lump, and prints that lump's weight instead of 0. **Lesson: test the formula at the edge where the remainder is 0.**

A third wrong turn is an `int` total. The heavy lumps are pressed again and again; with `100000` lumps near `10^6` and `k = 2`, the total is about `1.7 · 10^12`. **Lesson: the total effort counts each weight many times; size it for that.**

A fourth wrong turn is speed: sort the list, take the first `k`, put the sum back, and sort again. It is the right greedy, but with `k = 2` that is `99999` sorts, about `10^10 · log n` steps.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the number of empty lumps `k - 1 - r` only when `r ≠ 0`? Yes.
- After padding, does every round pop exactly `k` lumps? Yes, and the count drops by `k - 1` each round, from a value where `count - 1` is a multiple of `k - 1` down to 1.
- Is the heap a **min**-heap? Yes.
- Does `n = 1` give 0? Yes: `r = 0`, no padding, and the loop does not run.
- Does `k > n` work? Yes: `r = n - 1`, so we add `k - n` empty lumps, and one press takes everything.
- Is the total 64-bit? Yes.

A few notes on the languages:

- **C++**: `priority_queue<long long, vector<long long>, greater<long long>>` is a min-heap, and it can be built straight from the vector of weights.
- **Java**: `PriorityQueue<Long>` is a min-heap of boxed `Long`s; `poll()` returns the lightest. Boxing is slower than an array heap, but fine for `n = 100000`.
- **Python**: `heapq.heapify` then `heappop` and `heappush`.
- **C**: one `long long` array with `sift_up` and `sift_down`, sized `n + k` for the empty lumps.
- **JavaScript**: the same array heap. The total stays below `2^53`, so numbers are exact.

[[code-tabs]]

The only line that is not textbook Huffman is the padding line. Everything else is "pop `k`, push their sum".

## Testing / Reflection

Let's watch the code on the first sample, step by step: one empty lump joins, then each press takes the lightest lumps one by one, and the pressed lump goes back.

[[visual:khoa-press-dry-run]]

### What is the time complexity?

Padding adds fewer than `k` lumps, but at most `k - 2`, and the heap holds at most `n + k - 2` lumps. Every round pops `k` and pushes 1, so the number of rounds is `(count - 1) / (k - 1)`, and the total number of pops is about `count · k / (k - 1)`, at most `2 · count`. Each heap step is `O(log n)`. So the time complexity is **O(n log n)**.

| method | time | `n = 100000`, `k = 2` |
|---|---|---|
| try every press (brute) | exponential | impossible |
| re-sort every round | `O(n² log n / k)` | about `10^10 · 17` steps |
| min-heap with padding | `O(n log n)` | about `3 · 10^5` heap steps |

One small point: if `k` is huge, like `100000` with `n = 5`, we add almost `100000` empty lumps. That is still fine here. A smarter version would put all the padding into the first press directly, by popping only `k - (padding)` real lumps in round one.

### What is the space complexity?

The heap holds the lumps plus the empty ones: **O(n + k)**.

### The same idea without empty lumps

Some people prefer not to add fake lumps. There is an equal way to say the same thing: **make the first press smaller**. If `r = (n - 1) % (k - 1)` is not 0, the first press takes only `r + 1` lumps, the lightest ones. That press removes `r` lumps, and the remaining count minus 1, `n - 1 - r`, is a multiple of `k - 1`, so every later press can take exactly `k`.

On the first sample, `r = 1`, so the first press takes `r + 1 = 2` lumps: `1` and `2`, effort 3. Then `3, 3, 4` make 10. The total is 13, the same as with one empty lump. This is no accident: `k - 1 - r` empty lumps plus `r + 1` real lumps make exactly `k` lumps in the first press. Both versions do the same presses; one counts the empty places, the other just leaves them out. The version with empty lumps has one advantage in code: the main loop has no special first round, so there is one less place for an off-by-one.

### Reading the code once more

Read the code as three sentences. "Add free empty lumps until every press can be full." "Press the `k` lightest lumps." "The pressed lump goes back on the table like any other." The second and third sentences are the classic merge greedy from the lesson, and they would be enough if `k` were 2. The first sentence is the whole difference, and it is one `if` and one loop. When you meet a greedy that almost works, look for a small change to the **input**, like these empty lumps, that makes the greedy's hidden assumption true, before you change the greedy itself.

### Where this shows up for real

A program that merges sorted files can usually open `k` files at once. Merging files costs time in proportion to the total size that is read and written. To merge many files of different sizes into one with the least total work, you merge the smallest `k` files first, again and again, and pad with empty files so the merges are full. Another place is in building codes for messages: if a code uses `k` different symbols instead of just 0 and 1, the best code gives common letters short codes, and its tree is built with exactly this greedy, padded with letters that never appear.

### Interesting observations

- With `k = 2`, `n - 1` is always a multiple of `1`, so no padding is ever needed. That is why the classic two-at-a-time method never mentions it.
- With `k ≥ n`, one press does everything, and the answer is the sum of the weights. The padding formula gives this without a special case.
- The answer does not depend on the order of the lumps in the input, only on the multiset of weights.
- Every real lump is pressed at least once (unless `n = 1`), so the answer is always at least the sum of all weights.
- The empty lumps always land in the very first press, because nothing is lighter than 0 and the first press takes the lightest.
- The number of presses is fixed by `n` and `k` once the padding is done: `(n + padding - 1) / (k - 1)`.

### How to test your own code

Before you submit, try these small cases by hand:

- `4 3` with `4 1 3 2`: must print `13`. No padding prints 16.
- `5 3` with `7 1 4 2 5`: must print `26`. Always padding prints 27.
- `6 3` with six 5s: must print `55`.
- `4 3` with `1 1 1 1`: must print `6`. No padding prints 7.
- `1 2` with `5`: must print `0`.
- `3 5` with `6 2 9`: must print `17`, one press.

Then compare with the brute force on a few hundred random tests with `n ≤ 8`, all `k` from 2 to `n + 2`, and weights from 1 to 10. The brute force is slow but tries every press, so it checks the padding rule itself, not just our code.

### How our anti tests are built

The anti tests use `n = 100000` with `k = 2`, where the re-sorting solution has to sort `99999` times. One of them uses weights near `10^6`, which pushes the total far past `2^31`. Others use `k = 3` and `k = 4` with `n` chosen so that `(n - 1) % (k - 1)` is 0 in one test and not 0 in another: the first catches "always pad", the second catches "never pad".

### Common mistakes

Most mistakes here are not in the heap code, which is short, but in the one line that counts the empty lumps. Test that line alone on `n = 1, 2, k, k + 1` for a few values of `k` before you trust it, and compare with the table above.

- No padding, so the one small press ends up last, at the top of the tree.
- Padding when the remainder is already 0.
- Padding with `(n - 1) % (k - 1)` lumps instead of `k - 1 - (n - 1) % (k - 1)`.
- Pushing the empty lumps but then popping `min(k, size)` lumps, which mixes the two ideas and breaks both.
- A max-heap by mistake: pressing the heaviest first is the worst plan.
- An `int` total.
- Special-casing `n = 1` with a wrong formula, instead of letting the general code return 0.

### Edge cases our tests check

One lump; two lumps with `k = 2` and with `k > n`; `k = n`; three lumps with `k > n`; equal lumps where only the press sizes matter; the smallest case where padding matters, `4` lumps with `k = 3`; cases where `(n - 1)` is a multiple of `k - 1`; a few heavy lumps among many light ones; and `100000` heavy lumps with a total far past `2^31`.

### Interview follow-ups

- "Print the order of the presses." Record each round's popped lumps. Ignore the empty ones when you print.
- "Every press must take **exactly** `k` lumps, and empty lumps are not allowed." Then a plan exists only if `(n - 1) % (k - 1) = 0`; otherwise print that it is impossible.
- "The effort of a press is the weight of its heaviest lump, not the sum." The tree picture breaks, because the cost no longer adds up over depths. It becomes a different problem, so say so before coding.
- "Lumps sit in a row and only neighbours can be pressed together." Now order matters and a heap is not enough: it becomes an interval DP, `O(n³)` for small `n`.
- "Where else does this show up?" Merging sorted files `k` at a time with a `k`-way merge routine, where the cost of a merge is the total size of the files. And building a code with `k` symbols (not just 0 and 1) where common letters get short codes.

**Reflection: the classic greedy quietly relied on every merge being full. When merges can take up to `k` items, add free zero-weight items so that they are full, and the greedy works again, with the one small merge pushed to the cheapest place: the very first.**
