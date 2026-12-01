## Problem

**Given `n ≤ 20` episodes with sizes and fun scores, count the sets of episodes whose total size is at most `W` and whose total fun is at least `F`.**

```text
Input    Output
3 5 3    2
6 2 3
9 1 3
```

The first episode is 6 bytes, more than `W = 5`, so no good set contains it. Of the four sets of the other two episodes, only `{3rd}` (fun 3) and `{2nd, 3rd}` (5 bytes, fun 4) reach fun 3.

## Understand The Problem

Let's not jump to code. This is a revision problem, so first let's read the limits and ask which tool they point to. `n ≤ 20` and the words "any group of the episodes" say **every subset**. `2^20` is about a million, small enough to visit them all. So the first tool is **pick/skip**. The second tool is in the statement too: "a set that is already bigger than `W` can be dropped". That is **pruning**.

> **Note:** In an interview, ask your questions before you write code. Here three questions decide everything: "does the empty set count?", "is exactly `W` allowed?" and "how big can a total get?"

Let's break the statement into its **key parts**:

- Each episode is **picked or skipped**. A set is the list of picked ones.
- A set is good when **total size ≤ `W`** and **total fun ≥ `F`**. Both limits are **inclusive**.
- The **empty set** has size 0 and fun 0. It is good exactly when `F = 0`.
- Sizes are **positive**, so adding an episode always makes the set bigger.
- A size is up to **`10^9`**, and there are up to 20 of them, so a total can reach **`2 · 10^10`**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int countSets(int i, long long size, long long fun) {
    // too big already? nothing below can fit
    // all episodes decided? is this set good?
    // pick episode i, count; skip episode i, count; add
}
```

We don't know every line yet. But we know what one call means: "episodes `0` to `i − 1` are decided, with these totals. In how many ways can I decide the rest so the whole set is good?"

### Questions about the input

- Can `F` be 0? **Yes.** Then every set that fits is good, the empty one too.
- Can `W` be smaller than every episode? **Yes.** Then only the empty set fits.
- Can a fun score be 0? **Yes.** Such an episode adds size and nothing else.
- How big is `n`? **At most 20.**
- How big can a total size get? **Up to `2 · 10^10`.** That needs **64 bits**.

### Questions about the output

- How big is the answer? **At most `2^20 = 1048576`**, the number of all sets. An `int` is enough for the count.
- Do we print the sets? **No**, only how many.

> **Note:** The count is small, but the sums are not. Four episodes of `10^9` bytes already make `4 · 10^9`, past `2147483647`. In 32 bits that wraps to a negative number, which looks "small enough" to the prune. Always ask how big every value in your code gets.

Could a cleverer idea avoid looking at the sets one by one? Sorting the episodes by size or by fun and taking them in order gives **one** set, but we must **count all** good sets, and they don't follow any order. For a count of subsets with `n ≤ 20`, visiting them is the honest plan. Our job is only to visit them cheaply and to skip the hopeless ones early.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
W = 5, F = 3, episodes (6, 9) (2, 1) (3, 3)   ->  2
```

**Why this example?** It is the first sample, and it has an episode that never fits. Every set with the first episode is too big, so half of all sets die at the first decision.

```text
W = 4, F = 0, episodes (2, 5) (2, 5)   ->  4
```

**Why this example?** With `F = 0`, every set that fits is good. Both episodes together weigh exactly `4 = W`. Sizes `0`, `2`, `2` and `4` all fit, so the answer is all 4 sets, the empty set and the full set included. It tests both "inclusive" rules at once.

```text
W = 10, F = 6, episodes (1, 6) (1, 0) (1, 0)   ->  4
```

**Why this example?** The first episode alone already has enough fun. But the sets `{1st, 2nd}`, `{1st, 3rd}` and `{1st, 2nd, 3rd}` are good too: they are **different sets**. So "we have enough fun, stop" would be wrong. It must keep deciding the other episodes.

Some observations:

- Every set is one path of `n` decisions: pick or skip, for each episode in order. So the sets are the **leaves of a binary tree** of depth `n`.
- Sizes only grow along a path. When `size > W` at some node, **every leaf below it** is too big.
- Fun can still grow along a path, so "fun is too small" is **not** a reason to stop early, and "fun is enough" is not a reason to stop either.

### Brute force

The most direct idea: go over all `2^n` sets, add up each one, and check both limits. A bitmask does this with no recursion: bit `i` of the mask says if episode `i` is in the set.

```python
count = 0
for mask in range(1 << n):
    size = sum(s[i] for i in range(n) if mask >> i & 1)
    fun = sum(f[i] for i in range(n) if mask >> i & 1)
    if size <= cap and fun >= need:
        count += 1
```

It is correct. It does `2^n · n` steps, about `2 · 10^7` for `n = 20`. That is fine in C++, but slow in Python, and it always does all the work: even when the first episode alone is too big, it still adds up half a million sets that contain it.

### Optimal

Let's use **pick/skip** with the **leap of faith**. `countSets(i, size, fun)` returns the number of good sets among those that agree with the decisions already made for episodes `0` to `i − 1`. Trust it for `i + 1`:

- **Prune:** if `size > W`, return **0**. No set below this node can fit.
- **Base case:** if `i == n`, all episodes are decided. Return **1** if `fun ≥ F`, else **0**.
- **Pick:** `countSets(i + 1, size + s[i], fun + f[i])`.
- **Skip:** `countSets(i + 1, size, fun)`.
- **Combine:** return **pick + skip**.

```python
def count_sets(i, size, fun):
    if size > cap:
        return 0
    if i == n:
        return 1 if fun >= need else 0
    pick = count_sets(i + 1, size + s[i], fun + f[i])
    skip = count_sets(i + 1, size, fun)
    return pick + skip
```

Why is the sum right? Every set below this node either contains episode `i` or does not. Those two groups don't overlap and together they are everything. The pick call counts the first group and the skip call counts the second, each by faith. So the sum counts each good set exactly once.

Why is the prune safe? It returns 0 only when `size > W`. Every set below has `size` plus more positive sizes, so it is also bigger than `W`. We throw away only sets that could never count.

Notice the order of the two checks. The prune comes **before** the base case. If the last episode makes the set too big, the call with `i == n` must still say 0. With the base case first, a leaf would only check fun and would count a set that does not fit.

Now let's draw the recursion tree of the first sample. `W = 5`, `F = 3`, sizes `6 2 3`, fun `9 1 3`. Each node shows `(i, size, fun)`:

```text
(0, 0, 0)
  pick 1st: (1, 6, 9)        6 > 5: cut, returns 0
  skip 1st: (1, 0, 0)
    pick 2nd: (2, 2, 1)
      pick 3rd: (3, 5, 4)    leaf: fun 4 >= 3, returns 1
      skip 3rd: (3, 2, 1)    leaf: fun 1 <  3, returns 0
    (2, 2, 1) returns 1 + 0 = 1
    skip 2nd: (2, 0, 0)
      pick 3rd: (3, 3, 3)    leaf: fun 3 >= 3, returns 1
      skip 3rd: (3, 0, 0)    leaf: fun 0 <  3, returns 0
    (2, 0, 0) returns 1 + 0 = 1
  (1, 0, 0) returns 1 + 1 = 2
(0, 0, 0) returns 0 + 2 = 2
```

The full tree would have 15 nodes. The cut at `(1, 6, 9)` removes its whole subtree of 6 more nodes, so we make 9 calls. Here is the stack, from the bottom frame to the top one, while the search walks down to the first good leaf:

```text
step 1  [cs(0,0,0)]                                     pick 1st
step 2  [cs(0,0,0), cs(1,6,9)]                          6 > 5: returns 0
step 3  [cs(0,0,0)]                                     skip 1st
step 4  [cs(0,0,0), cs(1,0,0)]                          pick 2nd
step 5  [cs(0,0,0), cs(1,0,0), cs(2,2,1)]               pick 3rd
step 6  [cs(0,0,0), cs(1,0,0), cs(2,2,1), cs(3,5,4)]    leaf: returns 1
```

The stack is never deeper than `n + 1` frames: one per decision, plus the leaf.

> **Note:** time = calls × work per call. Without the prune there are always `2^(n + 1) − 1` calls. With it, a branch dies as soon as it is too big, and the gain is biggest when `W` is small or one episode is huge. The prune never makes the answer change, only the work.

How much does the prune really save? Let's count calls for three kinds of input with `n = 20`:

```text
input                                   calls without prune   calls with prune
W is bigger than all sizes together     2097151               2097151
the 1st episode alone is bigger than W  2097151               1048577
every episode alone is bigger than W    2097151               41
```

In the first row nothing is ever too big, so the prune never fires, and we visit the whole tree. That is the worst case, and it is still only about two million calls, fine for every language. In the second row the pick branch of the root dies at once, so half the tree is gone. In the last row every pick dies at once: the search walks down the skip path, and each of its 20 nodes makes one cut call, so `1 + 20 · 2 = 41` calls. This is why the cut is worth writing even when the limits say the full tree is affordable: real inputs are rarely the worst case, and the same habit saves you in the problems where the full tree is far too big.

Let's hand run the second sample in our heads too. `W = 3 · 10^9`, and four episodes are `10^9` bytes each. Picking all four gives `4 · 10^9`, so that branch is cut at the fourth pick. In 32 bits, `4 · 10^9` would wrap to `−294967296`. That is less than `W`, so the prune would let the branch live, and too-big sets would be counted. With 64-bit totals the answer is 22.

Now the wrong turns. There are four, and each one is a mistake learners really make.

**Wrong turn 1: the size in 32 bits.** The sizes fit in an `int`, and so does `W` in many tests, so `int size` looks fine. But the total of several episodes does not. A wrapped total turns negative and passes `size > W`. **Lesson: the type of a sum is decided by the biggest sum, not by the biggest item.**

**Wrong turn 2: cutting at the limit.** Someone writes `size >= W` because "the pack is full". But full is allowed: the statement says **at most** `W`. A set that fills the pack exactly is lost. Our second example catches it: `{1st, 2nd}` weighs exactly 4. **Lesson: copy the limit from the statement word for word: "at most" is `<=`, so the cut is `>`.**

**Wrong turn 3: stopping when the fun is enough.** It feels like a prune: "fun is already `≥ F`, so this set is good, return 1". But the call is not asked about one set. It is asked about **all the ways to finish** this set, and adding more episodes that still fit gives more good sets. Our third example shows it: the answer is 4, and this code says 1. **Lesson: a prune may only throw away branches with nothing to count. Before you return early, ask "how many sets are below this node?"**

**Wrong turn 4: strict fun.** `fun > F` instead of `fun >= F`. It misses every set with exactly enough fun, and when `F = 0` it misses the empty set. The first sample already catches it: `{3rd}` has fun exactly 3. **Lesson: "at least" is `>=`. Test a case where some set hits the limit exactly.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are `size` and `fun` **64-bit**? Yes, `long long` / `long`.
- Is the prune **`size > W`**, not `>=`? Yes.
- Does the prune come **before** the base case? Yes.
- Does a leaf check **`fun >= F`**? Yes.
- Does the code **keep going** when the fun is already enough? Yes, only the size prunes.
- Is the depth safe? At most 21 frames.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step. Look at the cut on the first pick, then the four leaves of the other branch, and how the counts add up on the way back.

[[visual:diwali-downloads-dry-run]]

### What is the time complexity?

Each call does `O(1)` work and makes at most two calls. The tree has at most `2^(n + 1) − 1` nodes, so the time complexity is `O(2^n)`: at most about `2 · 10^6` calls for `n = 20`. The prune makes it smaller in practice, never bigger. The bitmask brute force is `O(2^n · n)`.

### What is the space complexity?

The stack holds at most `n + 1` frames, so `O(n)`. We never store the sets themselves, only the two running totals.

### Interesting observations

- The prune checks the size **after** the pick, in the child. You could also check it **before** the call: "pick only if `size + s[i] ≤ W`". Both are correct. The check in the child is shorter to write, and the check in the parent saves one call per cut.
- Sorting the episodes from biggest to smallest makes the cuts happen higher in the tree, where they remove more. The answer does not change, because a set does not care about order.
- There is a second safe prune: if even picking **all** the remaining episodes cannot reach `F`, return 0. It needs the sum of the fun of episodes `i` to `n − 1`, computed once. It is safe because fun only grows, so a branch that cannot reach `F` with everything has nothing to count.
- Without the size limit (`W` huge), the answer is just the number of sets with fun `≥ F`, and with `F = 0` it is `2^n`. Our output edge test has exactly that: 1048576.

### How to test it yourself

Write the bitmask brute force from above and compare on random small cases: `n` up to 12, small sizes and fun, and `W`, `F` set to a part of the totals. Then add cases where `W` is the **exact** size of some set and `F` is the **exact** fun of some set, because the two "inclusive" bugs hide everywhere else. For the 32-bit bug, use sizes close to `10^9` and `W` just above `2 · 10^9`: small random tests never reach `2^31`.

### Common mistakes

- `int` totals: the sum passes `2^31` and wraps.
- `size >= W` as the cut, or `fun > F` at the leaf.
- Returning 1 as soon as the fun is enough.
- Base case before the prune, so a too-big full set is counted.
- Forgetting the empty set when `F = 0`.

### Edge cases our tests check

One episode that fits and one that does not; `F = 0`, where the empty set counts; `F` bigger than all the fun together, answer 0; `W` smaller than every episode; sets that fill the pack exactly; sets with fun exactly `F`; episodes with fun 0; sizes near `10^9` where 32-bit totals wrap; and 20 episodes where every one of the `2^20` sets is good.

### Interview follow-ups

- "Print the good sets, not just how many." Keep a list of the picked episodes: push before the pick call, pop after it, and print it at a good leaf.
- "Find the largest fun that fits in `W`." Same tree, but return the best fun instead of a count. This is the lesson's "best under budget" idea.
- "What if a size could be 0 or negative?" Then sizes no longer only grow, and the cut `size > W` is **not safe**: a later negative size could bring the total back under `W`. You would have to drop the prune, or prune with the smallest possible remaining total instead. Always check the reason a prune is safe before you reuse it.
- "`n` is 40." `2^40` is too many. Split the episodes into two halves of 20, list the sets of each half, and combine them with sorting. That is meet in the middle, from chapter 2.

**Reflection: count with pick/skip by trusting the two smaller calls and adding them. Cut a branch only when nothing below it can ever count, and check that rule against the exact wording of each limit.**
