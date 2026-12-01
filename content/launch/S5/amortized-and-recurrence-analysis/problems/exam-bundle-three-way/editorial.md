## Problem

**Compute `work(n) = n + work(⌊n/2⌋) + work(⌊n/3⌋) + work(⌊n/6⌋)` with `work(0) = 0`, exactly, for `n` up to `10^15`. The plain recursion makes about `3n` calls; we must find a way that makes only a few hundred.**

```text
Input              Output
3                  15
6                  8
4                  1
1
```

`work(6) = 6 + work(3) + work(2) + work(1) = 6 + 5 + 3 + 1 = 15`. `work(4) = 4 + 3 + 1 + 0 = 8`. `work(1) = 1`.

## Understand The Problem

Let's not jump to code. The recurrence is given to us, so writing a correct function takes one minute. The whole problem is about **cost**: how many calls that function makes, why, and how to make far fewer. This is exactly what the recursion tree of the lesson is for.

> **Note:** In an interview, when a recursive function is "correct but slow", draw its recursion tree and ask two questions: how many **nodes** does it have, and how many **different** arguments appear among them? If the second number is much smaller than the first, remembering answers will help.

Let's break the statement into its **key parts**:

- A bundle of `n ≥ 1` sheets costs **`n` minutes** at its own level.
- It is split into **three** bundles: `⌊n/2⌋`, `⌊n/3⌋` and `⌊n/6⌋` sheets. The divisions **round down**.
- A bundle of **0** sheets costs nothing. That is the only base case.
- `work(n)` is the **total** over the whole tree of examiners.
- `n` can be **`10^15`**, and there are up to **500** bundles.

Before any logic, let's write the shape of the function we will fill in:

```python
def work(n):
    # 0 for an empty bundle
    # otherwise n + work(n // 2) + work(n // 3) + work(n // 6)
    ...
```

### Questions about the input

- Can `n` be 1? **Yes.** `work(1) = 1 + work(0) + work(0) + work(0) = 1`. A bundle of 1 sheet still costs 1 minute.
- Can two bundles have the same size? **Yes**, and inside one tree the same sizes appear again and again.
- How big is `n`? **Up to `10^15`.** That is a 16-digit number.

### Questions about the output

- How big is `work(n)`? For `n = 10^15` it is `34324976959055921`, about `3.4 · 10^16`. That needs 64 bits. It is also **above `2^53`**, so in JavaScript a plain `Number` loses the last digits.
- Is the answer always at least `n`? **Yes**, the root alone costs `n`.

### Questions about the recursion

- How deep does it go? The `⌊n/2⌋` branch halves the size each time, so the deepest path has about `log2 n + 1` calls, about 51 for `10^15`. **Depth is not the problem.**
- How many calls in total? That is the real question, and we will count it.
- Does the order of the three calls matter? **No** for the value: addition does not care about order. It only changes which sizes are stored first.

### Questions about the method

- May we fill a table `work[0..n]` from the bottom up? **No**: `10^15` cells. We need to touch only the sizes that really occur.
- May we use a closed formula? There is no simple one for these floors. We compute the exact value.
- May we keep answers between queries? **Yes.** `work(m)` is a fixed number for each `m`, whoever asks for it.

Let's restate the task in our own words: **evaluate a given recurrence exactly, for huge `n`, with as few calls as possible.**

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first, and draw the trees.

```text
work(6)
├── work(3) = 3 + work(1) + work(1) + work(0) = 5
├── work(2) = 2 + work(1) + work(0) + work(0) = 3
└── work(1) = 1
work(6) = 6 + 5 + 3 + 1 = 15
```

**Why this example?** It is the first sample, small enough to draw completely. Notice that `work(1)` appears **four** times in this small tree (twice under 3, once under 2, once at the top).

```text
work(7) = 7 + work(3) + work(2) + work(1) = 7 + 5 + 3 + 1 = 16
```

**Why this example?** `3 + 2 + 1 = 6`, so one sheet of the 7 is "left over" and costs nothing below the root. Rounding down matters: `work(7)` is only one more than `work(6)`.

```text
work(12) = 12 + work(6) + work(4) + work(2)
         = 12 + 15 + 8 + 3 = 38
work(6) needs work(3), work(2), work(1)
work(4) needs work(2), work(1), work(0)
```

**Why this example?** Two different children, 6 and 4, both need `work(2)` and `work(1)`. Shared sizes appear between **different** branches too, not only inside one.

Some observations:

- The work of a bundle depends **only on its size**. Two examiners with bundles of the same size do exactly the same amount of work below them.
- Sizes repeat a lot. In the tree of 12 there are 43 calls, but only 6 different non-empty sizes: 12, 6, 4, 3, 2, 1.
- The three parts add up to **at most `n`**: `n/2 + n/3 + n/6 = n`. So no level of the tree has more sheets than the root.

### Brute force

The brute force is the recurrence itself:

```python
def work(n):
    if n == 0:
        return 0
    return n + work(n // 2) + work(n // 3) + work(n // 6)
```

It is correct; it is exactly the definition. How many calls does it make? Let `C(n)` be the number of calls for size `n`. Then `C(0) = 1` and `C(n) = 1 + C(n/2) + C(n/3) + C(n/6)`. For `n = 6` we can count by hand. `C(1) = 1 + 3 · C(0) = 4`: the call itself and three empty calls. `C(2) = 1 + C(1) + C(0) + C(0) = 7`. `C(3) = 1 + C(1) + C(1) + C(0) = 10`. So `C(6) = 1 + C(3) + C(2) + C(1) = 1 + 10 + 7 + 4 = 22` calls, to compute a value made of only four different sizes. For bigger `n`, let's measure:

```text
n            calls C(n)          different non-empty sizes
12           43                  6
1000         3097                28
100000       310840              75
1000000      3011701             107
10^9         3106415839          241
10^15        about 3 · 10^15     692
```

The calls grow like **`3n`**. Why? Each call of size `m ≥ 1` has three children whose sizes add up to at most `m`, so the sizes on each level add up to at most `n`, and a level of total size `S` has roughly `S` calls of size 1 near the bottom, each of which makes 3 calls of size 0. Most of the tree is tiny bundles. For `n = 10^15` that is about `3 · 10^15` calls: thousands of years.

But look at the last column. The number of **different** sizes is tiny: under 700 even for `10^15`. The brute force computes `work(1)` about `10^15` times, and gets the same answer every time.

### Optimal

So remember each answer the first time you compute it. This is **memoization**:

```python
memo = {0: 0}

def work(n):
    if n in memo:
        return memo[n]
    res = n + work(n // 2) + work(n // 3) + work(n // 6)
    memo[n] = res
    return res
```

Every size is now computed **once**. After that, any call with that size returns at once from the map. The total work is about "number of different sizes × 3 lookups".

Why are there so few different sizes? Here is the key fact about rounding down:

```text
⌊ ⌊n / a⌋ / b ⌋ = ⌊ n / (a·b) ⌋        for whole numbers n, a, b ≥ 1
```

Dividing twice with rounding down is the same as dividing once by the product. So a bundle at the end of any path of divisions by 2, 3 and 6 has size `⌊n / (2^i · 3^j)⌋` for some `i, j` (a 6 is just one 2 and one 3). With `2^i ≤ n` and `3^j ≤ n`, there are at most about `50 × 32` pairs `(i, j)`, and only those with `2^i · 3^j ≤ n` give a non-zero size: about half of them. That is where the 692 comes from.

Let's check the fact on one path for `n = 100`:

```text
100 -> ⌊100/2⌋ = 50 -> ⌊50/3⌋ = 16          and   ⌊100/6⌋ = 16
100 -> ⌊100/3⌋ = 33 -> ⌊33/2⌋ = 16          (the same 16 again)
```

Three different paths, one size. In the plain recursion each path computes `work(16)` again; with the memo it is computed once.

Here is the full list of non-empty sizes for `n = 100`: `100, 50, 33, 25, 16, 12, 11, 8, 6, 5, 4, 3, 2, 1`. Fourteen sizes, against 289 calls of the plain recursion. Each one is `⌊100 / (2^i · 3^j)⌋`: for example `11 = ⌊100 / 9⌋` and `8 = ⌊100 / 12⌋`.

Why is the rounding fact true? Write `n = q · a + r` with `0 ≤ r < a`, so `⌊n/a⌋ = q`. Then write `q = p · b + s` with `0 ≤ s < b`, so `⌊q/b⌋ = p`. Now `n = p · ab + (s · a + r)`, and the remainder `s · a + r` is at most `(b - 1) · a + (a - 1) = ab - 1`, which is less than `ab`. So `⌊n / ab⌋ = p` too. Rounding down twice never loses more than rounding down once.

Let's run the memo version by hand on the first sample, from the first bundle. We write each **new** value at the moment it is stored:

```text
bundle 6:   work(6) calls work(3)
              work(3) calls work(1)
                work(1) = 1 + 0 + 0 + 0 = 1          stored
              work(3) = 3 + 1 + 1 + 0 = 5            stored (work(1) from memory)
            work(6) calls work(2)
              work(2) = 2 + 1 + 0 + 0 = 3            stored
            work(6) = 6 + 5 + 3 + 1 = 15             stored, answer 15
bundle 4:   work(4) = 4 + work(2) + work(1) + work(0) = 4 + 3 + 1 + 0 = 8   stored, answer 8
bundle 1:   work(1) is in memory                     answer 1
```

Five values are stored in all, and the answers are `15 8 1`. Notice that bundle 4 reused `work(2)` and `work(1)` from bundle 6: the memo is shared by all queries, because `work(m)` never depends on which query asked for it.

And the second sample's middle bundle, 12, if it were asked first:

```text
work(12) = 12 + work(6) + work(4) + work(2)
work(6)  = 6 + work(3) + work(2) + work(1) = 6 + 5 + 3 + 1 = 15
work(4)  = 4 + work(2) + work(1) + work(0) = 4 + 3 + 1 + 0 = 8
work(12) = 12 + 15 + 8 + 3 = 38
```

Six stored values (12, 6, 4, 3, 2, 1), against 43 calls of the plain recursion. The gap grows fast: for `n = 1000` it is 28 values against 3097 calls, and for `n = 10^15` it is 692 values against about three thousand million million calls. The bigger the input, the more the memo saves, and the more it matters.

Now let's understand the **value** of `work(n)` with the recursion tree, as the lesson does. Level 0 has one bundle of `n` sheets. Level 1 has bundles of `n/2`, `n/3`, `n/6` sheets: together at most `n`. Level 2 has nine bundles, together at most `n` again, because each parent passes at most its own size down. So **every level costs at most `n` minutes**. The deepest path halves each time, so there are about `log2 n + 1` levels. Therefore:

```text
work(n) ≤ n · (log2 n + 1)
```

Let's check it level by level on `n = 12`, where we can list every bundle:

```text
level 0:  12                         sheets 12
level 1:  6, 4, 2                    sheets 12
level 2:  3, 2, 1 | 2, 1, 0 | 1, 0, 0     sheets 10
level 3:  1, 1, 0 | 1, 0, 0 | 1, 0, 0 | 1, 0, 0 | (0s)   sheets 4
level 4:  only 0s                    sheets 0
total:    12 + 12 + 10 + 4 = 38 = work(12)
```

The first two levels are full, then the levels thin out as the rounding drops sheets and the smaller branches reach 0. The sum of the levels is exactly `work(12)`, because `work` adds every bundle's size once. This is a recursion tree used as a **calculator**, not only as a picture.

For `n = 10^15` that bound is about `5.1 · 10^16`; the true value is `3.4 · 10^16`. It is smaller because the `⌊n/3⌋` and `⌊n/6⌋` branches die out sooner than the `⌊n/2⌋` branch, so the deep levels are only partly full. This is the "every level does the same work" story of the master theorem, `O(n log n)`, even though the three children have different sizes. The master theorem itself does not apply (it needs equal sizes), but the recursion tree argument works the same way.

### Top-down or bottom-up?

Memoization here is **top-down**: we start from `n` and only ever visit the sizes that `n` really needs. The usual alternative, a bottom-up table that fills `work[1]`, `work[2]`, ..., `work[n]` in order, would compute every size from 1 to `n`, `10^15` of them, almost all useless. Top-down with a hash map is the right tool when the needed sizes are **sparse**: few in number, far apart in value. Bottom-up is the right tool when almost every smaller size is needed, as in many dynamic programming problems you will meet later.

There is one more choice: one memo for all queries, or a new memo per query. Both are correct. A shared memo is faster when queries share sizes (some hidden tests repeat the same few `n`), and it never grows beyond about `500 × 692` entries here. A new memo per query is simpler to reason about and uses less memory at a time. What is **wrong** is a memo created inside `work` itself: each call would get an empty map and remember nothing.

A wrong turn worth seeing: "a bundle of 1 sheet cannot be split, so it is a base case with 0 work".

```python
def work(n):
    if n <= 1:
        return 0
    ...
```

It looks natural, because a 1-sheet bundle is a leaf of the useful tree. But the statement says every bundle of `n ≥ 1` sheets costs `n` minutes. With this base case `work(1)` is 0 instead of 1, `work(3)` is 3 instead of 5, and `work(6)` is 11 instead of 15. **Lesson: the base case is whatever the recurrence says it is, not where the tree "looks finished". Check the smallest inputs by hand before you trust a base case.**

> **Note:** The value can pass `2^53 ≈ 9 · 10^15` already for `n` around `3 · 10^14`. In C++ and Java a 64-bit integer is enough. In JavaScript, `Number` rounds such values silently, so the sums must be `BigInt`; the sizes `n` themselves stay below `2^53` and can remain `Number` keys in the map.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the only base case `n == 0` returning 0? Yes; `work(1)` must be 1.
- Do we look in the memo **before** making the three calls, and store **after** computing? Yes.
- Is the memo **shared** across all queries? Yes; it is a global map, never cleared.
- Are the values 64-bit (`long long`, `long`; `BigInt` in JavaScript)? Yes.
- Is the recursion depth safe? At most about 51 frames, fine everywhere. Java needs no extra thread with a big stack here, and Python's default limit of 1000 is already enough; the reference raises it anyway, as a habit.
- In C there is no built-in map, so the reference uses a small open-addressing hash table with `2^20` slots; at most about `500 × 692 ≈ 350000` sizes are ever stored, so it never fills up.

How much memory does the memo take in each language? In C++ an `unordered_map<long long, long long>` entry costs a few dozen bytes; 350000 entries are about 15 MB. Java's `HashMap<Long, Long>` boxes both numbers and is about twice as heavy, still far below 256 MB. Python's dict of ints is similar. The C reference keeps two plain arrays of `2^20` numbers, 16 MB, and probes linearly; it looks for a free slot **after** the three recursive calls, because those calls may have filled the slot it saw first. JavaScript uses a `Map` with `Number` keys and `BigInt` values.

[[code-tabs]]

Notice how short this part is. The real work was in counting the calls, noticing how few different sizes there are, and proving why with one fact about rounding down. The memo adds three lines to the brute force; those three lines change the running time from thousands of years to milliseconds.

## Testing / Reflection

Let's watch the code on the first sample: every frame is either a new value being stored or an answer being printed. Bundle 4 stores only one new value, and bundle 1 stores none.

[[visual:bundle-dry-run]]

Notice in the picture that the frames for bundle 6 come in the order 1, 3, 2, 6: a value is stored only after all three of its children are known, so the smallest sizes are stored first. That is the "results come back up" half of every recursion.

### What is the time complexity?

Each different size is computed once, with three map lookups. For one bundle of size `n` there are at most `D ≈ log2 n · log3 n / 2` sizes, about 700 for `10^15`. The time complexity is `O(t · D)` map operations in the worst case, about `3.5 · 10^5` stored values and `10^6` lookups for 500 bundles, and less when bundles share sizes. The plain recursion is `O(n)` calls per bundle, about `3 · 10^15`.

### What is the space complexity?

`O(t · D)` for the memo, a few hundred thousand entries at most, and `O(log n)` for the call stack.

### Why "about 3n" calls, more carefully

Let's see where the `3n` of the plain recursion comes from. Every call with size `m ≥ 1` makes exactly three calls. A call with size 0 makes none. So if the tree has `L` calls with size at least 1, it has `3L` children in total, and `3L + 1` calls in all (the root has no parent). How many calls have size at least 1? Each such call "uses up" at least one sheet of its parent's bundle at its level, and every level has at most `n` sheets, so the number of non-empty calls is close to the total size of all levels, roughly `n` (the exact count for `10^15` is about `0.99 · 10^15`). So `C(n) ≈ 3n + 1`. The table above agrees: `C(10^6) = 3011701`.

### A check by counting

You can confirm both counts with a tiny experiment. Run the plain recursion with a global counter for `n = 10, 100, ..., 10^6`: the counter grows ten times for every factor of ten, about `3n`. Then run the memo version and print the size of the map: it grows by only a few dozen for every factor of ten. One grows like `n`, the other like `log^2 n`.

### The memo as an amortized argument

The memo version has an amortized flavour of its own. A single call `work(m)` can still be expensive: the **first** call for a size runs three more calls, which may run more. But every size pays this price only once. All later calls with that size cost one map lookup. So, exactly as in the aggregate method, we bound the **total**: at most `D` "first" calls, each doing three lookups and one store, plus the lookups that return at once, at most `3D`. The total is `O(D)`, however the calls are ordered and however many queries share the sizes. The expensive moments are paid for by sizes that are then used up.

### Which test catches which mistake

- **No memo**: any test with `n` above about `10^7` in a fast language, and all the big tests. Small tests pass, so the hidden tests have many bundles near `10^15`.
- **Base case `n <= 1`**: every sample; `work(1)` alone is wrong.
- **`int` values**: any `n` above about `10^8`, where `work(n)` passes `2147483647`; one anti test uses `n` up to `10^9` on purpose.
- **`Number` sums in JavaScript**: only `n` above about `3 · 10^14`, so the random large tests near `10^15` catch it, but no small test does.

This is why a test plan is designed mistake by mistake: random small tests catch logic errors, and only targeted big tests catch overflow and speed errors.

### Interesting observations

- `work(n)` is close to `n · ln n / 1.01`. The `1.01` is a small constant that comes from how the three parts split `n` (`1/2`, `1/3`, `1/6`). You do not need it, but it explains why `work(10^15) / 10^15 ≈ 34.3 ≈ ln(10^15) = 34.5`.
- `work` grows **slowly and smoothly**: `work(7) = work(6) + 1`, because the extra sheet is left over at the root.
- Powers of 6 lose no sheets at the top: `36 → 18 + 12 + 6 = 36`.
- More than half of all calls in the plain tree are calls with size 0, the empty bundles. They cost nothing in minutes, but each one is still a function call. A plain recursion often spends most of its time on calls that do no real work.
- The memo's size depends only on how many different `⌊n / (2^i · 3^j)⌋` there are, not on how big `n` is. Doubling `n` adds at most a few dozen new sizes.

### Common mistakes

- Base case `n <= 1` returning 0: every answer is too small.
- A memo cleared for each query: still correct, just slower when queries share sizes. A memo created inside `work` (a new map for every call): it remembers nothing, and the program is as slow as the brute force.
- `int` values in C++ or Java: overflow from `n` around `10^8`.
- `Number` sums in JavaScript: wrong last digits above `2^53`.
- An array memo of size `n + 1`: `10^15` cells do not fit in any memory.
- Computing `⌊n/6⌋` as `n/2/3` with floating point: correct only by luck; use integer division.

### How to test your own code

Compare with the plain recursion for every `n` from 1 to 3000 (it is fast for small `n`). Then check a few big values that you can trust: `work(10^15) = 34324976959055921` and `work(10^9) = 20754919389`. Finally, time 500 bundles near `10^15`; it should take a fraction of a second. If it does not, print the size of your memo after each query: if it keeps growing by thousands, some size is not being found in the map (for example, a key stored as a different type than the one you look up).

### Edge cases our tests check

`n = 1, 2, 3, 4, 5`, powers of 6 (no leftover), `n = 6k + 5` (most leftover), the same `n` many times, `2^16` and `3^10`, the largest `n = 10^15` and its neighbours, `2^49` and `3^31`, and 500 bundles of random, logarithmic and near-maximal sizes.

### Interview follow-ups

- "Count the examiners instead of the minutes." The same memo with `count(m) = 1 + count(m/2) + count(m/3) + count(m/6)`, `count(0) = 1`; it is about `3n`, so it needs 64 bits too.
- "The split is `⌊n/2⌋, ⌊n/3⌋, ⌊n/4⌋` instead." Now `1/2 + 1/3 + 1/4 > 1`: each level has **more** sheets than the one above, so the leaves win and `work(n)` grows faster than `n log n`. The memo trick still works, because the sizes are still `⌊n / (2^i 3^j 4^k)⌋`.
- "Why not bottom-up, filling a table from 1 to `n`?" The table would need `10^15` cells. Top-down with a map visits only the sizes that matter.
- "What if the parts were `⌈n/2⌉`?" Ceilings do not compose as nicely, but the sizes still stay few: they are within 1 of the floor versions, so the memo is at most a few times larger.
- "Return the deepest level that still has a non-empty bundle." That is the longest chain of divisions before reaching 0, always through `⌊n/2⌋`: `⌊log2 n⌋ + 1` levels of non-empty bundles.
- "How would you parallelise it?" The three subtrees are independent, but they share sizes; with a shared memo you need a thread-safe map, or you compute the few hundred sizes in order of increasing value, bottom-up over just those sizes.

**Reflection: the recursion tree tells two stories here. Its size, about `3n` nodes, says the plain recursion is hopeless; its contents, fewer than 700 different sizes, say that almost every node repeats another one. Memoization turns the second story into the running time, and the level-by-level sum of the same tree tells us the answer is about `n log n` before we compute a single value.**
