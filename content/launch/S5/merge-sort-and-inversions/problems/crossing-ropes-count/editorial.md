## Problem

**Rope `i` joins left pole `i` to right pole `p[i]`, where `p` is a permutation of `1..n`. Print the number of crossing pairs of ropes, then carry out `q` orders "swap the right ends of ropes `x` and `y`" and print the count after each order. `n` can be `10^5` and `q` can be `10^4`.**

```text
Input          Output
5 3            1
1 3 2 4 5      8
1 5            9
2 4            6
1 3
```

At the start only ropes 2 and 3 cross. After the three orders the count is 8, then 9, then 6.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the questions that shape the solution are "how many orders?", "how far apart can `x` and `y` be?" and "how big can the count get?". The first two decide whether we may count everything again after each order; the third decides the type of every counter.

Let's break the statement into its **key parts**:

- Ropes `i < j` **cross exactly when `p[i] > p[j]`**. The left ends are in order, so two ropes cross when their right ends are in the opposite order. The count of crossing pairs is the count of **inversions** of `p`.
- First we print the **starting count**.
- Each order **swaps the values** `p[x]` and `p[y]`. The change stays for the later orders.
- `x` may equal `y` (no change), and `x` may be **bigger** than `y`.
- After each order we print the **new count**: `q + 1` lines in all.

Why is "cross" the same as "`p[i] > p[j]`"? Draw the river with the left bank on the left and the right bank on the right, pole 1 at the top. Here rope 1 goes to right pole 2 and rope 2 goes to right pole 1:

```text
left bank                right bank
pole 1 ------\     /------ pole 1
              \   /
               \ /
                X
               / \
              /   \
pole 2 ------/     \------ pole 2
```

Two straight ropes from `i < j` on the left go to `p[i]` and `p[j]` on the right. If `p[i] < p[j]`, rope `i` stays above rope `j` all the way across, and they never meet. If `p[i] > p[j]`, rope `i` starts above and ends below, so somewhere in the river it must cross rope `j`, exactly once. So counting crossings is counting pairs in the wrong order: inversions.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
long long sortCount(vector<int>& a, int lo, int hi) {
    // merge sort a[lo..hi], return its inversions
}

long long countCrossings(vector<int> p) {
    // the first count: sortCount on a copy
}

long long swapDelta(const vector<int>& p, int x, int y) {
    // how much the count changes if p[x] and p[y] are swapped
    // look only at the pair (x, y) and the ropes between x and y
}
```

We don't know every line yet. But the plan has two clear parts: one big count at the start, done by the tool of this chapter, and then many **small updates**. The interesting part of the problem is the update: what exactly changes when two right ends are swapped?

### Questions about the input

- How many ropes? **Up to `10^5`.**
- Is `p` a permutation? **Yes.** Every right pole has exactly one rope, so all values are different. This will matter in the proof: no two ropes have the same right end.
- How many orders? **Up to `10^4`.**
- Can `x = y`? **Yes.** Nothing changes.
- Can `x > y`? **Yes.** "Swap the ends of ropes 4 and 1" is the same as "swap the ends of ropes 1 and 4".
- How far apart can `x` and `y` be? **Any distance**, but the sum of `|x − y|` over all orders is **at most `10^7`**. That is a promise about the total work of a method that looks at the ropes between `x` and `y`.

### Questions about the method

- Must the first count use merge sort? **Yes**, the statement asks for it, and it is `O(n log n)`.
- May we count everything again after each order? **It is correct but too slow**: we will measure it.
- Do we know a data structure that answers "how many values in a range of positions are between two numbers" quickly? **Not yet.** That is a later chapter. Here we only scan the ropes between `x` and `y`, and the promise on `Σ|x − y|` makes that fast enough.

### Questions about the order of work

- Do we need the ends **before** the order to compute the change? **Yes.** The change compares the old state with the new one, and the new one is fully known from the old one and `x`, `y`. So compute first, then swap.
- Is the order of the queries important? **Yes.** Each order works on the ends left by the earlier orders, so we must apply them one after another; we cannot reorder them or answer them all at once.
- Is anything about the left bank changing? **No.** Left pole `i` always holds rope `i`. Only the right ends move.

### Questions about the output

- How big is the count? At most `n(n − 1) / 2`. For `n = 10^5` that is **`4999950000`**, more than twice `2147483647`. So the count and every change to it need **64 bits**.
- Can the count go down? **Yes.** An order can remove crossings. It never goes below 0.

> **Note:** Here the promise "the sum of `|x − y|` is at most `10^7`" is not decoration. Limits in a statement are hints about the intended method. A limit on a **sum of distances** means: work proportional to the distance is allowed, work proportional to `n` per order is not.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 3, p = [3, 2, 1], order 1 3
before: pairs (1,2), (1,3), (2,3) all cross      count 3
after:  p = [1, 2, 3], nothing crosses           count 0
```

**Why this example?** A single swap removed **three** crossings. So one order can change the count by more than 1. Whatever rule we find must explain the 3.

```text
n = 5, p = [2, 1, 4, 3, 5], order 3 4 (neighbours)
before: count 2   ((1,2) and (3,4) cross)
after:  p = [2, 1, 3, 4, 5], count 1
```

**Why this example?** When `x` and `y` are neighbours, there is no rope between them, and the count changes by **exactly 1**: only the pair `(x, y)` itself flips. This is the smallest possible change.

```text
n = 4, p = [4, 3, 2, 1], order 1 1   ->  count stays 6
```

**Why this example?** `x = y` must change nothing. A formula that only looks at "is `p[x] < p[y]`?" would see `false` here and change the count by mistake.

Let's pick the first sample as our main example: `p = [1, 3, 2, 4, 5]` and the orders `1 5`, `2 4`, `1 3`. The first order has three ropes between `x` and `y`, the second has one rope between them whose end is outside the range of the two values, the third makes the count go down. It is small enough to check every pair by hand.

Let's draw the ropes as code sees them, from index 0:

```text
rope (index):   0   1   2   3   4
right end p:    1   3   2   4   5
```

Pairs `i < j` with `p[i] > p[j]`: only `(1, 2)`, because `3 > 2`. The first count is 1.

After the order `1 5` (indexes 0 and 4) the ends are `[5, 3, 2, 4, 1]`. Let's list the crossing pairs, starting from index 0:

```text
i = 0 (5):  crosses 3, 2, 4, 1      4 pairs
i = 1 (3):  crosses 2, 1            2 pairs
i = 2 (2):  crosses 1               1 pair
i = 3 (4):  crosses 1               1 pair
count = 8
```

The count went from 1 to 8: a change of 7. Some observations:

- **Pairs that involve neither `x` nor `y` cannot change.** Their right ends did not move.
- **So only pairs with `x` or `y` in them can change**: the pair `(x, y)`, and the pairs of `x` or `y` with each other rope. That is at most `2n − 3` pairs, not all `n(n − 1) / 2`.
- **The change 7 is odd**, and so were the changes 3 and 1 above. That is a hint that the pair `(x, y)` gives the odd 1 and everything else comes in twos.

### Brute force

The simplest correct method: carry out the order, then count all crossings again.

```python
for each order (x, y):
    p[x], p[y] = p[y], p[x]
    total = count_crossings(p)       # merge sort on a copy
    print(total)
```

With the double loop, one count is `n(n − 1) / 2 ≈ 5 · 10^9` checks for `n = 10^5`: one order alone is too slow. With merge sort, one count is about `n log2 n ≈ 1.7 · 10^6` steps, and `10^4` orders make `1.7 · 10^{10}` steps. That is still around a minute in C++.

Let's look at the boxes. What is the least work an order could need?

- **`O(n log n)` per order**: recount with merge sort. Too slow.
- **`O(n)` per order**: look at every pair that contains `x` or `y`, about `2n` pairs. That is `10^4 · 2 · 10^5 = 2 · 10^9` checks: still too slow, and it ignores the promise on `Σ|x − y|`.
- **`O(|x − y|)` per order**: look only at the ropes **between** `x` and `y`. With `Σ|x − y| ≤ 10^7`, all orders together cost at most `10^7` steps. This box fits the limits exactly.

So the question becomes: **can we prove that ropes outside `x..y` never change their crossings with `x` and `y`?** If yes, the `O(|x − y|)` box is ours.

### Optimal

**Part 1: the first count.** It is the inversion count from the lesson. Merge sort a copy of `p`; in the merge, when the right item goes first, every item still waiting on the left is bigger, so add `mid − i + 1`. For `p = [1, 3, 2, 4, 5]` the only addition happens in the merge of `[1, 3]` with `[2]`: when 2 goes first, the waiting left item is 3, so we add 1. The first count is 1. We sort a **copy**, because the orders need the original `p`.

Here is that merge sort count as stack frames, so the calls going down and the counts coming back up are visible:

```text
sortCount(0..4)    waits for sortCount(0..2)
  sortCount(0..2)    waits for sortCount(0..1)
    sortCount(0..1)    merges [1] and [3]: no right item goes first     returns 0
  sortCount(0..2)    merges [1, 3] and [2]: 2 goes first, 3 waits      returns 0 + 1 = 1
  sortCount(3..4)    merges [4] and [5]: nothing                       returns 0
sortCount(0..4)    merges [1, 2, 3] and [4, 5]: nothing              returns 1 + 0 = 1
```

How do we find a rule for the update? Not by guessing a formula, but by growing the distance between `x` and `y` one step at a time.

- **Distance 1 (neighbours).** No rope between them. A rope left of both sees the same two ends, only on swapped ropes; a rope right of both too. Only the pair itself flips: the change is `±1`.
- **Distance 2 (one rope between).** Try `[1, 2, 3]` with the order `1 3`: the result `[3, 2, 1]` has 3 crossings, so the change is `+3`. Try `[1, 3, 2]` with the same order: the result `[2, 3, 1]` has 2 crossings, from 1, so the change is `+1`. The only difference is the middle end: 2 lies between the swapped values 1 and 3, while 3 does not lie strictly between 1 and 2.
- **The guess.** The pair gives `±1`, and a middle rope gives `±2` exactly when its end lies between the two swapped values.

A guess from two examples is only a guess. The proof below turns it into a rule.

**Part 2: what one order changes.** Let `x < y` (swap them if needed), and let `u = p[x]` and `v = p[y]` be the two ends before the order. After the order, `p[x] = v` and `p[y] = u`. Every other end stays.

Let's sort all pairs of ropes into kinds.

**Kind A: pairs without `x` and without `y`.** Both ends are unchanged, so the pair crosses after the order exactly when it crossed before. **Change 0.**

**Kind B: the pair `(x, y)` itself.** Before, it crosses when `u > v`. After, the ends are `v` and `u`, so it crosses when `v > u`. Since `u ≠ v` (a permutation), exactly one of these is true. So:

- if `u < v`, the pair starts to cross: **change +1**;
- if `u > v`, the pair stops crossing: **change −1**.

Let's write `s = +1` if `u < v` and `s = −1` if `u > v`. Kind B always changes by exactly `s`.

**Kind C: pairs of a third rope `z` with `x` and with `y`.** Let `w = p[z]`; `w` is different from `u` and `v`, and it does not move. Rope `z` has two pairs that matter, one with `x` and one with `y`. Look at their sum, the number of these two pairs that cross, before and after. There are three places for `z`.

**C1: `z < x` (left of both).** Rope `z` comes first in both pairs, so a pair crosses when `w` is bigger than the other end.

```text
before: [w > u] + [w > v]
after:  [w > v] + [w > u]      (x now has v, y now has u)
```

The two sums have the same two terms in a different order. **Change 0.**

**C3: `z > y` (right of both).** Now rope `z` comes second in both pairs, so a pair crosses when the other end is bigger than `w`.

```text
before: [u > w] + [v > w]
after:  [v > w] + [u > w]
```

Again the same two terms. **Change 0.**

So every rope outside `x..y` keeps its crossings with `x` and `y`, **as a sum**. Its crossing with `x` may change, but then its crossing with `y` changes the other way. This proves the observation we needed.

Here is the same argument in words, for a rope `z` above both swapped ropes. Before the order, it crosses rope `x` if its end is lower than `u`, and rope `y` if its end is lower than `v`. After the order, rope `x` ends at `v` and rope `y` at `u`, so `z` crosses rope `x` if its end is lower than `v`, and rope `y` if lower than `u`. The two questions "lower than `u`?" and "lower than `v`?" are both still asked, only about the other rope. The total cannot change. The two swapped ropes have simply traded their crossings with `z`.

**C2: `x < z < y` (between them).** Now `z` comes after `x` and before `y`. The pair `(x, z)` crosses when `p[x] > w`; the pair `(z, y)` crosses when `w > p[y]`.

```text
before: [u > w] + [w > v]
after:  [v > w] + [w > u]
```

These are different terms, so we check the cases. Take `u < v` first:

```text
w < u < v:   before 1 + 0 = 1    after 1 + 0 = 1    change  0
u < w < v:   before 0 + 0 = 0    after 1 + 1 = 2    change +2
u < v < w:   before 0 + 1 = 1    after 0 + 1 = 1    change  0
```

And `u > v`:

```text
w < v < u:   before 1 + 0 = 1    after 1 + 0 = 1    change  0
v < w < u:   before 1 + 1 = 2    after 0 + 0 = 0    change -2
v < u < w:   before 0 + 1 = 1    after 0 + 1 = 1    change  0
```

So a rope between `x` and `y` changes the count **only if its end `w` lies strictly between `u` and `v`**, and then by **`2s`**: `+2` when `u < v`, `−2` when `u > v`. If `w` is below both or above both, nothing changes.

Putting the kinds together gives the rule.

**Rule.** For an order on ropes `x < y` with ends `u = p[x]`, `v = p[y]`, let `s = +1` if `u < v` and `s = −1` otherwise, and let `c` be the number of ropes `z` with `x < z < y` and `min(u, v) < p[z] < max(u, v)`. Then the count changes by

```text
delta = s * (1 + 2c)
```

The `1` is the pair `(x, y)`; the `2c` are the ropes between them whose ends lie between the two values. Every other pair stays as it was.

Let's check the rule on our three warm-up examples:

- `[3, 2, 1]`, order `1 3`: `u = 3`, `v = 1`, so `s = −1`. Between them is the end 2, which lies between 1 and 3: `c = 1`. `delta = −1 · 3 = −3`. From 3 to 0. Correct.
- `[2, 1, 4, 3, 5]`, order `3 4`: neighbours, `c = 0`, `u = 4 > v = 3`, `delta = −1`. From 2 to 1. Correct.
- `x = y`: no pair changes at all. The rule needs `x < y`, so `x = y` is handled **before** the rule: `delta = 0`.

Now let's run the rule by hand on the whole first sample, from index 0:

```text
start:    p = [1, 3, 2, 4, 5]                          count 1   (merge sort)

order 1 5 (x = 0, y = 4):  u = 1, v = 5, s = +1
    between: p[1] = 3 yes, p[2] = 2 yes, p[3] = 4 yes   (all in (1, 5))   c = 3
    delta = +1 * (1 + 6) = 7                           count 8
    p = [5, 3, 2, 4, 1]

order 2 4 (x = 1, y = 3):  u = 3, v = 4, s = +1
    between: p[2] = 2 no                                c = 0
    delta = +1 * (1 + 0) = 1                           count 9
    p = [5, 4, 2, 3, 1]

order 1 3 (x = 0, y = 2):  u = 5, v = 2, s = -1
    between: p[1] = 4 yes                               c = 1
    delta = -1 * (1 + 2) = -3                          count 6
    p = [2, 4, 5, 3, 1]
```

The output is `1, 8, 9, 6`, as expected. For the first order we listed all 8 crossings by hand above, so that one is checked twice. Let's check the last state too: in `[2, 4, 5, 3, 1]` the crossings are `(2,1)`, `(4,3)`, `(4,1)`, `(5,3)`, `(5,1)`, `(3,1)`: 6. Correct.

Look at the second order. Rope at index 2 lies between `x` and `y`, but its end 2 is below both 3 and 4, so it changes nothing. Before the order it crossed rope `x` (end 3) and not rope `y` (end 4); after the order it crosses rope `x` (end 4) and not rope `y` (end 3). One crossing before, one after: exactly the case `w < u < v` of the table.

Now the second sample, `p = [4, 3, 2, 1]` with the orders `1 1`, `4 1`, `2 3`:

```text
start:    p = [4, 3, 2, 1]            count 6   (every pair crosses)
order 1 1:  x = y                     delta 0,  count 6
order 4 1:  x = 0, y = 3 after the swap of x and y
            u = 4, v = 1, s = -1
            between: 3 yes, 2 yes     c = 2
            delta = -1 * (1 + 4) = -5,   count 1
            p = [1, 3, 2, 4]
order 2 3:  x = 1, y = 2, u = 3, v = 2, s = -1, c = 0
            delta = -1,   count 0
            p = [1, 2, 3, 4]
```

**Why this example?** It tests the two easy-to-forget cases at once: `x = y`, and `x > y` (the order `4 1`). Both are handled before the rule is applied.

One more run, from our edge tests, where the distance is large but the change is small: `p = [4, 7, 1, 6, 2, 5, 3]`, which has 12 crossings.

```text
order 1 7 (x = 0, y = 6):  u = 4, v = 3, s = -1
    between: 7, 1, 6, 2, 5 - none lies strictly between 3 and 4     c = 0
    delta = -1,  count 11,  p = [3, 7, 1, 6, 2, 5, 4]
order 3 5 (x = 2, y = 4):  u = 1, v = 2, s = +1
    between: 6 - not between 1 and 2                                 c = 0
    delta = +1,  count 12,  p = [3, 7, 2, 6, 1, 5, 4]
order 7 1 (x = 0, y = 6):  u = 3, v = 4, s = +1
    between: 7, 2, 6, 1, 5 - none between 3 and 4                   c = 0
    delta = +1,  count 13,  p = [4, 7, 2, 6, 1, 5, 3]
```

**Why this example?** The first order swaps the two outermost ropes, the longest possible scan, and still changes the count by only 1, because the two swapped values 3 and 4 are neighbours as numbers: no end can lie between them. The size of the change depends on how far apart the **values** are and what lies between them, not on how far apart the ropes are. The scan length depends on the ropes; the change depends on the values.

Let's recap what we have so far:

1. The first count is an inversion count: merge sort, `O(n log n)`.
2. An order changes only the pair `(x, y)` (by `s`) and the pairs of the ropes between `x` and `y` (by `2s` each, if their end lies between `u` and `v`). Ropes outside `x..y` gain one crossing and lose one, or nothing.
3. So one order costs `O(|x − y|)`: scan the ropes between `x` and `y`, count `c`, add `s · (1 + 2c)`, then swap.

Two small facts from the proof deserve a word.

**Strict or not?** We wrote `min(u, v) < p[z] < max(u, v)` with strict signs. Because `p` is a permutation, `p[z]` can never equal `u` or `v` for `z ≠ x, y`, so `<` and `<=` give the same answer here. It is still good to write the strict form: it is exactly what the proof says, so the code and the proof can be read side by side.

**Parity.** `1 + 2c` is always odd, so **every order with `x ≠ y` changes the parity of the count**. This is the old fact that a swap changes the parity of a permutation. It gives a free check: after an odd number of real swaps, the parity of the count must have flipped. A program that forgets the `1` keeps the parity forever and fails this check at once.

Now the wrong turns.

The first: **forgetting the pair itself.** The learner scans the ropes between `x` and `y` and adds `2s` for each one in range, but forgets that `(x, y)` is also a pair. On the second order of the sample (`c = 0`) this code adds nothing and prints 8 instead of 9. On neighbours, it never changes the count at all, although every swap of neighbours changes it by exactly 1. **Lesson: when you split pairs into kinds, list every kind, including the pair made of the two changed items themselves.**

The second: **counting ropes outside `x..y`.** The learner remembers "ropes with an end between `u` and `v` change by 2" but not "and only between `x` and `y`", so the loop runs over all ropes. On `p = [3, 1, 5, 4, 2]` with the order `2 4`: `u = 1`, `v = 4`, the rope between them has end 5 (out of range), so the true change is `+1`. But the ropes at index 0 (end 3) and index 4 (end 2) are outside, with ends between 1 and 4, and this code adds `+4` more. The proof of C1 and C3 says exactly why those ropes do not count: their crossing with `x` changes, but their crossing with `y` changes back. **Lesson: a rule proved for one region is not a rule for every region. Keep the conditions of the proof in the code.**

The third: **`int` counts.** A reversed line of `10^5` ropes has `4999950000` crossings. In Java or C++ with `int`, the merge sort count wraps around before the first line is even printed. **Lesson: the type of a count follows the largest possible count, `n(n − 1) / 2`, not the size of the input numbers.**

The fourth: **not handling `x = y` or `x > y`.** With `x = y`, `u = v`, so `u < v` is false and the code computes `s = −1`, `c = 0` and changes the count by `−1` for an order that does nothing. With `x > y`, a loop `for z in x + 1 .. y − 1` is empty, and the code returns `s` without the ropes between. **Lesson: normalise the input first (swap so that `x < y`, return 0 if `x = y`), then apply the rule.**

The fifth: **swapping before computing the change.** If the code swaps `p[x]` and `p[y]` first and then reads `u = p[x]`, it gets the **new** ends, and `s` comes out with the wrong sign. The rule is stated with the ends before the order. **Lesson: compute the change from the old state, then change the state.**

How deep is the recursion? Only the first count recurses: merge sort on `10^5` items, about `log2(10^5) ≈ 17` levels, at most 18 frames. The orders are a plain loop.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Is the first count done on a **copy** of `p`, so that `p` stays in rope order for the orders? Yes.
- Is every count, `sortCount`, `countCrossings`, `swapDelta` and `total`, 64-bit? Yes.
- In `swapDelta`: return 0 for `x = y`; swap `x` and `y` if `x > y`; then `u = p[x]`, `v = p[y]`. Yes.
- Is `s` `+1` when `u < v`? Check on neighbours `[1, 2]`: swapping makes them cross, `+1`. Yes.
- Does the scan go over `z = x + 1 .. y − 1` only, with `min(u, v) < p[z] < max(u, v)`? Yes.
- Is the change `s · (1 + 2c)`, and only **then** are `p[x]` and `p[y]` swapped? Yes.
- Are the `x`, `y` of the input turned from 1-based to 0-based? Yes, `x − 1` and `y − 1`.
- Does the output have `q + 1` lines, the first one before any order? Yes.

[[code-tabs]]

The code is short; the work was the proof. Notice that `swapDelta` never changes `p`: it only reads. The caller adds the change and then swaps. Keeping "compute" and "change" apart makes the fifth wrong turn impossible.

> **Note:** In Python a plain `for` loop over `10^7` ropes is slow, about a second or more. The reference counts the ropes between `x` and `y` with `sum(1 for w in p[x + 1:y] if lo < w < hi)`, which runs the loop inside Python's own C code and is a few times faster. That is also why the statement limits `Σ|x − y|` to `10^7`: every reference, Python included, finishes well inside its time limit.

## Testing / Reflection

Let's watch the code on the first sample: the first count from merge sort, then for each order the two ends, the ropes between them that matter, the change, and the new count.

[[visual:crossing-ropes-dry-run]]

### What is the time complexity?

The first count is merge sort: `O(n log n)`, about `1.7 · 10^6` steps for `n = 10^5`. Each order scans `|x − y| − 1` ropes, so all orders together cost `O(q + Σ|x − y|)`, at most about `10^7` steps. In all, the time complexity is **`O(n log n + q + Σ|x − y|)`**.

```text
method                         one order            all 10^4 orders
recount with double loop       about 5 * 10^9       hopeless
recount with merge sort        about 1.7 * 10^6     about 1.7 * 10^10
look at all pairs with x, y    about 2 * 10^5       about 2 * 10^9
delta rule (between only)      |x - y|              at most 10^7 in total
```

Is `10^7` really cheap enough? Each step of the scan is one array read and two comparisons. In C++, C and Java that is a few hundredths of a second for `10^7` steps. In JavaScript it is about the same order. In Python, the scan inside `sum(...)` runs at C speed, about 0.5 to 1 second for `10^7` ropes, still well inside 3 seconds. The test `anti` with `10^4` orders of distance 1000 reaches the full `10^7`, and the reference in every language finishes it in time, while the recount after every order does not.

### What is the space complexity?

`O(n)`: the array `p`, its copy for the first count, and the merge buffer, plus `O(log n)` stack frames for merge sort.

### Interesting observations

- Merge sort was needed only once. After that, the problem is about **what changes**, not about counting from scratch. Many update problems work this way: count once, then add the difference.
- The proof splits pairs into kinds by **where the third rope stands**: left of both, between, right of both. Ropes left or right of both are invisible to a swap, because what they gain with one rope they lose with the other.
- Every real swap changes the count by an odd number, `1 + 2c`. The parity of the count is the parity of the permutation, and every swap flips it.
- With neighbours (`|x − y| = 1`) the change is always exactly `±1`. That is why bubble sort, which only swaps neighbours, needs exactly as many swaps as there are inversions.
- The largest possible change is when every rope between `x` and `y` has an end between `u` and `v`: then `|delta| = 2|x − y| − 1`. Swapping the outer ropes of a reversed line, as in the warm-up `[3, 2, 1]`, reaches it.
- The update never needs the merge sort again, but it needs merge sort's answer. A count that is correct once, plus a change rule that is proved, keeps it correct forever. If either part has a bug, every later line is wrong, which is why our tests check the very first line on its own as well (one test has a single order with `x = y`).
- The rule reads the array but never sorts it. The orders work on ropes in their left-bank order, so the array `p` must stay in that order; only the copy given to merge sort gets sorted.
- The limit `Σ|x − y| ≤ 10^7` decides the method. Without it, one order could cost `n` steps and `q` orders `10^9`. A later chapter's data structure answers "how many values in positions `x..y` lie between `u` and `v`" faster, and then the limit is not needed.

How sure can we be of the rule? The proof covers every case, but a mechanical check is cheap and catches slips in the proof or in the code. For every permutation of `n = 6` (720 of them) and every pair `x < y` (15 of them), compute the change with the rule and with two full counts, before and after. That is 10800 checks, done in a blink, and they all agree. Checks like this do not replace the proof; they make sure the code says what the proof says.

There is also a third way to see the number `1 + 2c`. After the order, rope `x` holds the end `v` and rope `y` the end `u`. Picture the `c` ropes between them whose ends lie between `u` and `v`. If `u < v`, before the order none of them crossed rope `x` or rope `y`, because they all ran "inside" the two swapped ropes. After the order the two ropes cross each other, and each of the `c` ropes now crosses both of them. That is `1 + 2c` new crossings, and nothing else moved. If `u > v` the picture runs backwards: those crossings are removed.

### Common mistakes

- Forgetting the pair `(x, y)`: every answer drifts, and neighbour swaps never change the count.
- Scanning all ropes instead of only those between `x` and `y`.
- `int` counts: a reversed line already passes `2^31` at the first line.
- Not handling `x = y` (the code changes the count by `−1`) or `x > y` (the scan is empty).
- Swapping first and computing the change afterwards: the sign comes out wrong.
- Sorting `p` itself for the first count, and then running the orders on a sorted array.
- Recounting after every order: correct, but about a minute for the biggest tests.
- Reading `x` and `y` as 0-based when the input is 1-based: every order swaps the wrong ropes, and the answers look plausible but are wrong.
- Applying the rule with `<=` and then also handling `x = y` badly: a swap with itself has `u = v`, and a careless sign rule turns it into `±1`.

A good **stress test**: small random permutations (`n` up to 10), random orders including `x = y` and `x > y`, and after every order compare the running count with a double-loop count of the current `p`. The brute force is three lines. Any slip in the sign, the pair itself or the range of the scan shows up within a few orders. Add a second check that the parity of the count flips on every order with `x ≠ y`.

### Edge cases our tests check

One rope, two ropes swapped back and forth, `x = y` only, `x > y`, neighbour swaps (change exactly 1), swapping the outer ropes and back, ropes inside `x..y` with ends both inside and outside the range of `u` and `v`, ropes outside `x..y` with ends between `u` and `v` (which must not count), a reversed line straightened from the outside in, a reversed line of `10^5` ropes with `4999950000` crossings, `10^4` orders with `Σ|x − y| = 10^7`, and inputs where counting again after every order runs out of time.

### Interview follow-ups

- "What is the smallest number of neighbour swaps to put all right ends in order?" Exactly the inversion count: each neighbour swap changes it by 1, and while the array is not sorted there is always a neighbour pair in the wrong order.
- "Answer each order fast, with no limit on `|x − y|`?" Then you need a structure that counts the values between `u` and `v` in the positions `x + 1..y − 1` and allows the two point changes. One simple way: split the array into blocks of about `√n` ropes and keep a sorted copy of each block. Whole blocks are answered by binary search, the two broken ends by a scan, and a swap repairs two sorted blocks: about `O(√n log n)` per order. Faster structures come in later chapters.
- "Reverse the ends of ropes `x..y` instead of swapping two?" Pairs with one rope inside and one outside keep their count (the same argument as C1 and C3, by sums), and the pairs inside flip: if the segment had `I` inversions among its `m` ropes, it now has `m(m − 1) / 2 − I`.
- "What if two ropes may share a right pole?" Then two ropes with equal ends do not cross (they meet only at the pole), and the case table of C2 needs two more rows, for `w = u` and `w = v`. Each of them changes the count by `s`, not by `2s`, and a swap with `u = v` changes nothing. Working out those rows the same way as above is a good exercise.
- "How many crossings does one rope `z` have?" The ropes left of it with a bigger end plus the ropes right of it with a smaller end. For all ropes at once, a merge sort that counts, for each item, how many items jump over it gives all the answers in `O(n log n)`.
- "Is the count even or odd after all orders?" Use the parity rule: start from the parity of the first count and flip it for every order with `x ≠ y`. No counting needed.

**Reflection links a new idea to an old one: merge sort gave us the inversions once, and a careful look at which pairs a swap can touch turned every later order into a small scan, because a rope outside the two swapped ropes loses with one exactly what it gains with the other, and only the ropes in between, with ends between the two values, really change.**
