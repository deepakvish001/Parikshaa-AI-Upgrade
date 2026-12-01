## Problem

**Given prices `a[1..n]` and a limit `W`, add up the minimum of every block of consecutive dishes `l..r` with `r − l + 1 ≤ W`. Single dishes count. `n` and `W` can be `10^5`, and the sum can reach about `5 · 10^15`.**

```text
Input              Output
6 3                41
4 2 5 2 3 6
```

Single dishes give `4 + 2 + 5 + 2 + 3 + 6 = 22`. The pairs `4 2`, `2 5`, `5 2`, `2 3` have deal price 2 and `3 6` has 3: 11 more. The blocks of three, `4 2 5`, `2 5 2`, `5 2 3` and `2 3 6`, all have deal price 2: 8 more. Blocks of four or more dishes are not combos here. In all `22 + 11 + 8 = 41`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. In "sum of the minimum" problems the questions that matter are "what if two elements tie for the minimum?", "which blocks are allowed?" and "how big can the sum get?". Here the second question has a new answer: not every block is allowed, only the short ones.

Let's break the statement into its **key parts**:

- A combo is a **consecutive** block `l..r` of dishes.
- Its length `r − l + 1` must be **at most `W`**. Longer blocks are simply not combos and add nothing.
- Its deal price is the **minimum** price in the block.
- A **single dish** is a combo (length 1, and `W ≥ 1`), so every price is added at least once.
- If the minimum appears **several times** in a combo, the combo still adds it **once**.
- We print one number, the **sum** over all combos.

How many combos are there? For each length `k` from 1 to `W` there are `n − k + 1` blocks, so the count is `n + (n − 1) + ... + (n − W + 1)`. On the first sample that is `6 + 5 + 4 = 15` combos. For `n = W = 10^5` it is `5000050000`. Each one could be looked at, but not in time.

Before any logic, let's write the shape of the function we will fill in:

```python
def short_combo_total(a, W):
    # a: dish prices in counter order
    # W: the largest number of dishes in a combo
    # return: the sum of min(a[l..r]) over all l <= r with r - l + 1 <= W
    ...
```

We don't know the inside yet. But the lesson already gave us a tool for "the sum of the minimum over all blocks": give each block to **one** cheapest dish, and count for each dish how many blocks it gets. This problem asks the same thing with one extra rule, the length limit. The whole work is in seeing what that rule does to the count.

### Questions about the input

- How many dishes? **From 1 to `10^5`.**
- How large is `W`? **From 1 to `n`.** With `W = 1` only single dishes are combos; with `W = n` every block is a combo, and the problem becomes the lesson's plain sum of minimums.
- What prices? **Integers from 1 to `10^6`.**
- Can prices repeat? **Yes.** Ties for the minimum are allowed and must be handled so that each combo is counted once.
- Is the row sorted? **No.**

> **Note:** The questions are short, but each answer can change the solution. "Can two dishes tie for the cheapest?" decides that one stack pops equal prices and the other does not. "Is every block a combo?" decides whether we can multiply two widths, or must count more carefully.

### Questions about the method

- May we look at every combo? **Correct, but up to `5 · 10^9` combos** when `W` is close to `n = 10^5`. Too slow.
- May we use the lesson's "previous smaller" and "next smaller"? **Yes**, they still tell us which blocks have dish `i` as their cheapest dish. The new part is to keep only the short ones among those blocks.
- Does a sliding window help? A window of fixed length gives the minimum of every block of **one** length `k` in `O(n)`. Doing it for every `k` from 1 to `W` is `O(n · W)` again.

### Questions about the order of work

- Can each combo be given to exactly **one** dish? **Yes**: to its **leftmost** cheapest dish. Then the sum over dishes of "price times number of combos it gets" counts every combo exactly once.
- Can the number of combos a dish gets be computed **without** listing them? That is the question this problem is about. We will see that it is a small counting puzzle with a closed formula.

### Questions about the output

- What is the smallest answer? **`n`**, when every price is 1 and `W = 1`: `n` single dishes of price 1.
- What is the largest? All prices `10^6` and `W = n = 10^5`: `5000050000 · 10^6 ≈ 5 · 10^15`. That is far past `2147483647`. **64-bit.** It is still below `2^53`, so a JavaScript number holds it exactly.
- Is there a modulus? **No.** The exact sum is printed.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
a = 7, W = 1
combos: 7
answer 7
```

**Why this example?** One dish, one combo. It checks that single dishes count.

```text
a = 3 5, W = 1
combos: 3, 5 (the pair is too long)
answer 8
```

**Why this example?** With `W = 1` the pair `3 5` is not a combo. The answer is just the sum of the prices.

```text
a = 3 5, W = 2
combos: 3, 5, 3 5
answer 3 + 5 + 3 = 11
```

**Why this example?** The same dishes with `W = 2`: now the pair is a combo, and its deal price is 3.

```text
a = 5 5 5 5, W = 2
combos: 4 single dishes and 3 pairs, each with deal price 5
answer 35
```

**Why this example?** It is the second sample. Every pair has **two** cheapest dishes, but its deal price is added once: `7 · 5 = 35`, not 50.

```text
a = 4 2 5 2 3 6, W = 3
answer 41
```

**Why this example?** It is the first sample. The two 2s are the cheapest dishes of many blocks, but some of those blocks are too long. Without the limit, the sum of minimums of this row is 53.

Let's write down what we notice:

- Every combo has a cheapest dish. If we give each combo to its **leftmost** cheapest dish, each combo has exactly one owner.
- Dish `i` owns a block `l..r` exactly when `l ≤ i ≤ r`, every dish in `l..i − 1` costs **more** than `a[i]` (otherwise a dish to the left would be an earlier cheapest dish), and every dish in `i + 1..r` costs **at least** `a[i]`.
- So the blocks dish `i` owns are "start after `L`, end before `R`", where `L` is the nearest dish to the left with price `≤ a[i]` and `R` is the nearest dish to the right with price `< a[i]`. That is exactly the lesson's setup.
- Without the limit, dish `i` owns `(i − L) · (R − i)` blocks. **With** the limit, it owns only those of them with at most `W` dishes.

### Brute force

For each first dish, walk right over at most `W` dishes with a running minimum and add it:

```python
def short_combo_total(a, W):
    total = 0
    n = len(a)
    for l in range(n):
        low = a[l]
        for r in range(l, min(n, l + W)):
            low = min(low, a[r])
            total += low
    return total
```

This is correct, and it is the "obvious" method. It does `n + (n − 1) + ... + (n − W + 1)` steps, which is **`O(n · W)`**: fine when `W` is small, but about `5 · 10^9` steps when `W` is close to `n = 10^5`. Our anti tests use `W` from `50000` up to `n`, so this walk runs out of time on them. On tests with `W = 1000` it would pass, which is why a test with a small `W` alone proves nothing about speed. The limit `W` is part of the input, and the slow method is slow exactly when `W` is large.

What could be faster? Let's go through the usual boxes:

- `O(n · W)` with a sliding-window minimum for each length: no better than the walk above.
- `O(n log n)` with a sparse table for range minimums: it answers "the minimum of `l..r`" in `O(1)`, but there are still `O(n · W)` blocks to ask about.
- `O(n)` with **stacks** and a **count per dish**: the lesson's contribution idea. Each dish finds its borders `L` and `R` in `O(1)` amortised, and then we need the number of short blocks it owns in `O(1)`. That is our box, if the counting works out.

> **Note:** Don't decide yet which observation will be useful; list them all. The last one, "with the limit, a dish owns only the short blocks among its `(i − L) · (R − i)`", tells us exactly what is new: the borders are found as before, only the count changes.

**Wrong turn 1: ignore the limit.** It is tempting to reuse the lesson's code as it is: for each dish add `(i − L) · (R − i) · a[i]`. On the first sample that gives 53, not 41. The 12 extra rupees come from the blocks of four, five and six dishes (`6 + 4 + 2 = 12`), all owned by the two 2s. **Lesson: when a problem adds a rule to a known one, find the exact place in the known method where the rule acts. Here it is the count `(i − L) · (R − i)`, and nothing else.**

### Optimal

Let's first find the borders, exactly as in the lesson. Number the dishes from 1 to `n`. For each dish `i`:

- `L[i]` is the nearest position to the left with price `≤ a[i]`, or 0 if there is none.
- `R[i]` is the nearest position to the right with price `< a[i]`, or `n + 1` if there is none.

One side uses `≤` and the other `<`. That makes the **leftmost** cheapest dish the owner of each block: a block that contains two dishes of the cheapest price is owned by the left one, because the right one sees the left one as its `L` and cannot reach past it. Two stacks find these borders in `O(n)`: walking left to right, pop while the top price is `> a[i]`, and the top that remains is `L[i]`; walking right to left, pop while the top price is `≥ a[i]`, and the top that remains is `R[i]`.

Now let `a = i − L[i]` and `b = R[i] − i` (in this section `a` and `b` are these two numbers, not prices). A block owned by dish `i` starts at some `l` in `L[i] + 1..i` and ends at some `r` in `i..R[i] − 1`. Describe it by two numbers:

- `x = i − l + 1`: how far it reaches to the left, counting dish `i` itself. So `x` is 1..a.
- `y = r − i + 1`: how far it reaches to the right, counting dish `i` itself. So `y` is 1..b.

Then the block has `r − l + 1 = x + y − 1` dishes: dish `i` is counted in both `x` and `y`, so we subtract it once. The blocks owned by dish `i` that are **combos** are the pairs `(x, y)` with `1 ≤ x ≤ a`, `1 ≤ y ≤ b` and `x + y − 1 ≤ W`. Let `ways(a, b, W)` be their number. Then:

```text
answer = sum over i of  ways(a_i, b_i, W) · price_i
```

Let's draw the pairs for the first 2 of the first sample (dish 2): `L = 0`, `R = 7`, so `a = 2` and `b = 5`, with `W = 3`. Each cell is the length `x + y − 1`, and a star marks a combo:

```text
          y=1   y=2   y=3   y=4   y=5
x=1       1*    2*    3*    4     5
x=2       2*    3*    4     5     6
```

So dish 2 owns 10 blocks, but only 5 of them are combos: `2`, `2 5`, `2 5 2`, `4 2` and `4 2 5`. The cells that are combos always form a "staircase" in the top left corner: each row is a prefix of `y` values, and each row is one shorter than the row above it, until the rows run out or the staircase hits the edge `y = b`.

That shape gives the count. Fix a row `x`. Then `y` can be 1 up to `min(b, W − x + 1)`, so the row has `min(b, W − x + 1)` combos (if that is positive). Rows with `x > W` have none, because already `y = 1` gives `x > W` dishes. So:

```text
ways(a, b, W) = sum for x = 1 .. min(a, W) of  min(b, W - x + 1)
```

This sum has up to `W` terms, and doing it for every dish would again be `O(n · W)`. But the terms have a simple shape: while `W − x + 1 ≥ b`, the term is `b` (the whole row fits); after that, the term is `W − x + 1`, which falls by 1 per row. So we split the rows in two parts:

- Let `A = min(a, W)`, the number of rows that can have a combo at all.
- The row `x` is **full** (all `b` cells are combos) when `W − x + 1 ≥ b`, that is, `x ≤ W − b + 1`. Let `c` be the number of full rows: `c = W − b + 1`, but at least 0 and at most `A`.
- The full rows add `c · b`.
- The other rows, `x = c + 1 .. A`, add `W − x + 1` each. These values go from `W − c` down to `W − A + 1`, consecutive integers. Their sum is the sum of the integers `lo..hi` with `lo = W − A + 1` and `hi = W − c`, which is `hi(hi + 1) / 2 − (lo − 1) lo / 2` (and 0 if `hi < lo`).

Note that `lo ≥ 1`, because `A ≤ W`. So every term in the second part is positive, and we never add a "negative row".

Let's check it on dish 2: `a = 2`, `b = 5`, `W = 3`. `A = min(2, 3) = 2`. `c = 3 − 5 + 1 = −1`, raised to 0: no full rows. `lo = 3 − 2 + 1 = 2`, `hi = 3 − 0 = 3`, and `2 + 3 = 5`. Five combos, as in the picture.

And on dish 4, the second 2: `L = 2` (dish 2 has price 2, which is `≤ 2`), `R = 7`, so `a = 2`, `b = 3`. `A = 2`. `c = 3 − 3 + 1 = 1`: one full row, adding `1 · 3 = 3`. `lo = 3 − 2 + 1 = 2`, `hi = 3 − 1 = 2`, adding 2. In all 5. The combos are `2`, `2 3`, `2 3 6` (row `x = 1`, full) and `5 2`, `5 2 3` (row `x = 2`). The block `2 5 2` is **not** among them, although it contains dish 4: it is owned by dish 2, the leftmost cheapest dish. That is the tie rule at work.

Here is the whole first sample, dish by dish. The positions are 1-based, with `L = 0` and `R = n + 1 = 7` when there is no border.

```text
dish  price  L  R   a  b   a*b  ways  adds  total
1     4      0  2   1  1   1    1     4     4
2     2      0  7   2  5   10   5     10    14
3     5      2  4   1  1   1    1     5     19
4     2      2  7   2  3   6    5     10    29
5     3      4  7   1  2   2    2     6     35
6     6      5  7   1  1   1    1     6     41
answer 41
```

Two checks are easy to make on this table. The column `ways` adds up to `1 + 5 + 1 + 5 + 2 + 1 = 15`, the number of combos we counted at the start: every combo has exactly one owner. The column `a*b` adds up to 21, the number of **all** blocks of 6 dishes, and `sum a*b · price = 53` is the unlimited answer from wrong turn 1. The difference between the columns, `21 − 15 = 6`, is the number of blocks that are too long: three of length 4, two of length 5, one of length 6.

The second sample, `5 5 5 5` with `W = 2`, shows the tie rule once more:

```text
dish  price  L  R   a  b   ways  adds  total
1     5      0  5   1  4   2     10    10
2     5      1  5   1  3   2     10    20
3     5      2  5   1  2   2     10    30
4     5      3  5   1  1   1     5     35
answer 35
```

Every dish has `L` right next to it (the equal dish on its left counts as `≤`), so `a = 1`: a dish owns only blocks that **start** at it. Dish 1 owns `5` and `5 5` (blocks of length 3 and 4 are too long), dish 4 owns only itself. Seven combos, each once.

> **Note:** The formula has two parts because the staircase can be cut by two different walls: the right wall `y = b` (the next cheaper dish) and the diagonal wall `x + y − 1 = W` (the length limit). When `W` is huge, only the right wall matters and `ways = a · b`; when `W` is small, only the diagonal matters. The clamping of `c` handles both at once.

Let's test the formula on the two extremes. If `W ≥ a + b − 1`, every block owned by `i` is short enough. Then `A = a`, `c = W − b + 1 ≥ a` is clamped to `a`, the full rows add `a · b`, and the second part is empty (`hi = W − a < lo = W − a + 1`). So `ways = a · b`, the lesson's count. If `W = 1`, then `A = 1`, `c = min(1, 2 − b)`, which is 1 when `b = 1` and 0 otherwise; either way `ways = 1`. Every dish owns exactly one combo, itself, and the answer is the sum of the prices. Both are right.

**Wrong turn 2: walk past equal prices on both sides.** If both stacks also pop equal prices (`≥` in both), both borders become strictly cheaper dishes. A dish then walks past an equal neighbour on its left, and a block with two equal cheapest dishes is owned by **both**. On `5 5 5 5` with `W = 2`, each pair `5 5` is counted twice: `4 · 5 + 2 · 3 · 5 = 50` instead of 35. **Lesson: with ties, exactly one side must stop at equal values. Which side does not matter, but one of them must.**

**Wrong turn 3: `x + y ≤ W`.** It is easy to think "the block reaches `x` to the left and `y` to the right, so it has `x + y` dishes". But both `x` and `y` count dish `i` itself. With `x + y ≤ W`, every block of exactly `W` dishes is dropped, and with `W = 1` no combo is counted at all. On the first sample this gives 33 instead of 41: the 8 rupees of the four blocks of three are lost. **Lesson: when you describe a block by two "reaches" from a middle point, write down which of them counts the middle point, and check the length on a block of one element.**

**Wrong turn 4: summing the rows in a loop.** The formula `sum for x = 1 .. min(a, W) of min(b, W − x + 1)` is correct, and it is tempting to compute it with a loop. But on a row of falling prices, dish `i` has `a = i` (every dish to the left is more expensive), so the loop runs `min(i, W)` times for dish `i`, and `n · W` times in all for large `W`. We are back at `O(n · W)`. **Lesson: a contribution method is only fast if each contribution is `O(1)`. When a count is a sum of a simple series, find its closed form.**

Pseudocode:

```text
L = previous position with price <= a[i]  (stack, pop while top > a[i]), else 0
R = next position with price < a[i]       (stack, pop while top >= a[i]), else n + 1
total = 0
for i = 1 .. n:
    a = i - L[i];  b = R[i] - i
    A = min(a, W)
    c = clamp(W - b + 1, 0, A)
    lo = W - A + 1;  hi = W - c
    ways = c * b + (hi >= lo ? hi(hi+1)/2 - (lo-1)lo/2 : 0)
    total += ways * price[i]
return total
```

Both stack walks are `O(n)` (every position is pushed once and popped at most once), and the last loop is `O(1)` per dish. So the whole method is **`O(n)`**.

Let's also state precisely what we rely on, and prove it.

**Claim 1: each combo has exactly one owner.** Take a combo `l..r` and let `i` be the leftmost position in it with the minimum price `m`. Every dish in `l..i − 1` costs more than `m` (it is not a minimum, or it would be further left), so the nearest dish to the left of `i` with price `≤ m` is before `l`: `L[i] < l`. Every dish in `i + 1..r` costs at least `m`, so the nearest dish to the right with price `< m` is after `r`: `R[i] > r`. So `i` owns the block. No other dish `j` in the block owns it. If `a[j] > m`, then `i` is a cheaper dish inside the block: if `i` is to the right of `j`, then `R[j] ≤ i ≤ r`; if `i` is to the left, then `L[j] ≥ i ≥ l`. Either way the block crosses a border of `j`. If `a[j] = m`, then `j > i`, because `i` is the leftmost cheapest dish; so `i` is to the left of `j` with price `≤ a[j]`, and `L[j] ≥ i ≥ l`: again the block crosses the left border of `j`. So the owner is unique.

**Claim 2: `ways(a, b, W)` counts exactly the combos owned by `i`.** The blocks owned by `i` are in one-to-one correspondence with the pairs `(x, y)` in `1..a × 1..b`, and the block of `(x, y)` has `x + y − 1` dishes. So the combos owned by `i` correspond to the pairs with `x + y − 1 ≤ W`. For a fixed `x`, these are `y = 1..min(b, W − x + 1)` when that bound is at least 1, that is, when `x ≤ W`. Summing over `x = 1..min(a, W)` and splitting at `c` as above gives the closed form. Both parts were checked on the examples.

With the two claims, the sum over `i` of `ways · price` adds each combo's deal price exactly once. So the method is correct.

**A second way to count, to check the first.** Count by length instead of by owner. For each length `k` from 1 to `W`, add the minimum of every block of length `k`. On the first sample:

```text
length k   blocks                          sum of minimums
1          4, 2, 5, 2, 3, 6                22
2          4 2, 2 5, 5 2, 2 3, 3 6         11
3          4 2 5, 2 5 2, 5 2 3, 2 3 6      8
total                                      41
```

The same 41. For the record, the lengths 4, 5 and 6 would add `6`, `4` and `2`: the 12 rupees of wrong turn 1. This "by length" view is exactly the slow method, but it is a good way to check small cases by hand, and it shows the problem in another light: it is the sum of the sliding-window minimums for every window size up to `W`.

**A third way to see the formula: subtract the long blocks.** Instead of counting the short blocks, count all `a · b` blocks and subtract the long ones, those with `x + y − 1 > W`. The long blocks form a staircase in the **bottom right** corner of the grid. Both views give the same number; we use the first one in the code because it never needs a subtraction of two large numbers, but either is fine with 64-bit integers.

Why does the closed form need care with the order of `min` and `max`? Because `W − b + 1` can be negative (a dish with a very long reach to the right, `b > W`) and can be larger than `A` (a dish whose whole grid is short). Clamping it to `0..A` covers both cases in one line. Forgetting the lower clamp would give a negative number of full rows; forgetting the upper clamp would count rows that do not exist.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Does the left stack pop while the top price is `>` (so that an equal dish stays and becomes `L`)? Yes.
- Does the right stack pop while the top price is `≥` (so that an equal dish is popped and `R` is a strictly cheaper dish)? Yes.
- Is `c` clamped to `0..A`, and is the second part 0 when `hi < lo`? Yes.
- Are `ways`, `ways · price` and the total 64-bit? Yes. `ways` alone can reach about `2.5 · 10^9` (a dish with `a = b = 5 · 10^4` and `W = n`), past 32 bits, and `ways · price` about `2.5 · 10^15`.
- Does `W = 1` give the sum of the prices? Yes, `ways = 1` for every dish.

In code the positions are 0-based, so "no border" is `−1` on the left and `n` on the right, and `a = i − left[i]`, `b = right[i] − i` exactly as before. We split the counting into its own function `pairs_within(a, b, W)` (in Java, C++ and JavaScript `pairsWithin`), which makes it easy to test on the small grids above. In C, C++ and Java its arguments are 64-bit (`long long` or `long`), so `c * b` and `hi * (hi + 1)` are computed in 64 bits even though positions are `int`. In JavaScript every value stays below `2^53`, so plain numbers are exact.

A last check before the code: in `pairs_within`, `hi * (hi + 1)` with `hi ≤ W ≤ 10^5` is at most about `10^10`. In C or Java with `int` arguments that product would overflow silently. This is the kind of bug that passes every small test and fails only on the large ones, so the types are worth a second look.

[[code-tabs]]

The code is short. The thinking was in "who owns a combo", "describe a block by its two reaches" and "the cells form a staircase, so the count is a series".

> **Note:** The function `pairs_within` knows nothing about prices or stacks. It answers a pure counting question: how many pairs `(x, y)` in a box `a × b` lie under the line `x + y − 1 = W`. Splitting a solution so that one part is pure counting makes that part easy to check by brute force on its own.

## Testing / Reflection

Let's watch the code on the first sample: for each dish, the number of combos it owns and the running total.

[[visual:short-combo-dry-run]]

### What is the time complexity?

Each stack walk pushes every position once and pops it at most once; the final loop does a constant amount of work per dish. The time complexity is **`O(n)`**, about `5 · 10^5` simple steps for `n = 10^5`, whatever `W` is.

```text
method                         n = W = 10^5
walk from every first dish     about 5 * 10^9 steps
sliding window per length      about 5 * 10^9 steps
stacks + loop over rows        up to about 5 * 10^9 steps (falling prices)
stacks + closed form           about 5 * 10^5 steps
```

All five references finish the largest tests in a few milliseconds of real work; most of the time is spent reading the input.

### What is the space complexity?

`O(n)` for the two border arrays and the stack.

### Interesting observations

- With `W = n` the problem is exactly the lesson's sum of subarray minimums. With `W = 1` it is the sum of the prices. Every `W` in between interpolates, and the formula moves smoothly from `ways = 1` to `ways = a · b`.
- The stacks do not depend on `W` at all. Only the last loop sees `W`. If the same row were asked with many different limits, the borders could be computed once and reused.
- The grid of `(x, y)` pairs is a general tool. Any question of the form "how many blocks owned by `i` satisfy a condition on their length" becomes "how many cells of an `a × b` box satisfy a condition on `x + y`". Exact length `W`, length at least `W`, or length in a range are all one or two staircases.
- The same method works for the **maximum** instead of the minimum: flip the comparisons in both stacks. The counting function does not change at all.
- The answer is linear in the prices: doubling every price doubles the answer. But it is **not** only about the order of the prices, unlike the counts in some other problems of this chapter: the prices themselves are added.
- The tie rule changes the owners but never the total. With the strict side on the left instead of the right, a block with two equal cheapest dishes is owned by the **rightmost** one; each `ways` changes, but their weighted sum is the same.
- The largest single `ways` belongs to a dish that is cheaper than everything else and stands in the middle of the row, at the bottom of a valley. With `W = n = 10^5`, such a dish owns about `2.5 · 10^9` combos on its own, more than a 32-bit counter can hold.
- The counts `ways` alone, without prices, add up to the number of combos, `n + (n − 1) + ... + (n − W + 1)`. Checking that sum is a quick test of the owner rule.

### Common mistakes

- Ignoring `W` and using `(i − L) · (R − i)`: 53 instead of 41 on the first sample.
- Popping equal prices in both stacks: blocks with tied minimums are counted twice, 50 instead of 35 on the second sample.
- Popping equal prices in neither stack: such blocks are counted by nobody.
- `x + y ≤ W` instead of `x + y − 1 ≤ W`: all blocks of exactly `W` dishes are dropped, and `W = 1` gives 0.
- Forgetting to clamp `W − b + 1` to `0..A`: negative or impossible numbers of full rows.
- 32-bit arithmetic inside the counting function, or in `ways · price`: correct on small tests, wrong on large ones.
- Summing the rows of the grid with a loop: correct, but `O(n · W)` on falling prices.

How sure can we be? A **stress test** against the brute force: thousands of random rows of up to 12 dishes with prices from 1 to 3 (many ties) and every `W` from 1 to `n`. All the wrong ideas above fail within a few rows. The function `pairs_within` can be tested alone against a double loop over `x` and `y` for all `a, b, W` up to 15.

How are the large tests built? Rows of `10^5` dishes with prices only 1 to 3 and `W = 90000`, so ties are everywhere and walking from every dish is slow; rising and falling rows with `W` close to `n`, where one side of almost every grid is 1 and the other is as long as possible; `10^5` equal prices, where the answer is as large as it gets; expensive dishes around one very cheap dish, which owns a huge grid cut by the diagonal; and runs of equal prices with mid-sized `W`.

> **Note:** From the science of learning: after this problem, try to explain to yourself in one sentence why the formula has two parts. "Rows are full until the length limit cuts them, and after that each row is one shorter" is such a sentence. If you can say it, you can rebuild `pairs_within` from it.

### Edge cases our tests check

One dish, two dishes with `W = 1` and `W = 2`, the largest price everywhere, `W = 1` on `10^5` dishes, `W = n` (no real limit), rising and falling rows, all equal prices with a small limit, cheap dishes far apart, equal cheapest dishes two apart, many equal cheap dishes, a cheap dish with long reach on both sides, `10^5` equal prices with `W = n` (the largest answer), rows with prices 1 to 3 and a large `W`, and rows where walking from every dish runs out of time.

### Interview follow-ups

- "Only combos of **exactly** `W` dishes." Count the pairs with `x + y − 1 = W`: one diagonal of the grid. For `x = 1..min(a, W)`, `y = W − x + 1` must be in `1..b`, so the count is the number of `x` in `max(1, W − b + 1)..min(a, W)`.
- "Combos of **at least** `W` dishes." That is `a · b` minus the pairs with `x + y − 1 ≤ W − 1`, which is our function called with `W − 1`.
- "Combos with between `W1` and `W2` dishes." `ways(a, b, W2) − ways(a, b, W1 − 1)`. One function answers every length question.
- "The sum of the **maximum** price of every short combo." Flip both comparisons in the stacks; keep `pairs_within` as it is. The sum of (maximum − minimum) over short combos is the difference of the two answers.
- "Prices up to `10^9`, `n` up to `10^6`, and the answer modulo `10^9 + 7`." Now `ways` can reach `2.5 · 10^11` and `ways · price` would pass 64 bits. Compute `ways` exactly in 64 bits (it still fits), reduce it modulo `10^9 + 7`, and only then multiply by the price.
- "Each query gives a different `W`." Compute the borders once. Each query is then `O(n)`. To go faster, group the dishes by `a` and `b` and precompute how each group's count changes with `W`; that is a much harder exercise.
- "Weights instead of a limit: a combo of `k` dishes counts `f(k)` times." Then the count becomes "sum over cells of `f(x + y − 1)`", which needs prefix sums of `f` along diagonals. The grid view still tells you what to sum.

**Reflection links a new idea to an old one: the lesson gave each block to its leftmost cheapest dish and multiplied two widths; here the length limit cuts a corner off that `a × b` rectangle, and counting the cells that are left, a staircase, is a small arithmetic series that keeps the whole method `O(n)`.**
