## Problem

**A pile of `n` sheets is sorted by splitting it into `⌊n / 2⌋` and `⌈n / 2⌉`, sorting both halves the same way, and merging; merging into a pile of `n` costs `n`, a pile of 1 costs 0. For each `n` up to `10^17`, print the total work `work(n)`.**

```text
Input    Output
3        0
1        12
5        24
8
```

`work(1) = 0`. `work(5) = 5 + work(2) + work(3) = 5 + 2 + 5 = 12`. `work(8) = 8 + work(4) + work(4) = 8 + 8 + 8 = 24`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the most important question is the size of `n`. The rule is already a recursion; the real problem is that `n` is far too big for that recursion.

Let's break the statement into its **key parts**:

- We get `t` piles; each one is a separate question.
- A pile of **1** sheet costs **0**. This is the base case.
- A bigger pile splits into `⌊n / 2⌋` and `⌈n / 2⌉`. For **odd** `n` the two halves are **different**: 7 splits into 3 and 4.
- The merge at the top of a pile of `n` costs exactly `n`.
- `n` can be **`10^17`**, and the answer must be exact.
- We must write `workPair(m)`, which returns **two** numbers, `work(m)` and `work(m + 1)`, and `mergeWork(n)`.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
pair<long long, long long> workPair(long long m) {
    // base case: m == 1, return {work(1), work(2)}
    // one call: workPair(m / 2) gives {work(h), work(h + 1)}
    // combine: build {work(m), work(m + 1)} from them
}

long long mergeWork(long long n) {
    return workPair(n).first;
}
```

We don't know every line yet. But we know the plan has a strange part: a function that returns **one more value than we were asked for**. We will see why that extra value is the whole trick.

### Questions about the input

- Can `n` be 1? **Yes**, and the answer is 0.
- How big is `n`? **Up to `10^17`.**
- How many piles? **Up to `10^4`.**
- Can `n` be odd? **Yes**, and odd sizes are where most mistakes happen.

### Questions about the method

- Which half is smaller? **The first one**, `⌊n / 2⌋`. The order does not change the answer, because both halves are added.
- Does a pile of 2 cost anything? **Yes, 2**: it splits into two piles of 1 (free) and merges them, picking up 2 sheets.
- Is the cost of a merge always the size of the result? **Yes**, `n`, never the sum of something else.
- Do we need the sorted order, or only the work? **Only the work.** No sheet is ever moved in our program; we only count.

### Questions about the output

- How big is the answer? On each level of the tree the merges add up to at most `n`, and there are about `log2 n` levels. So the answer is about `n · log2 n`. For `n = 10^17` the exact value is **`5655884811924144128`**.
- Does it fit? The largest signed 64-bit number is `9223372036854775807`, about `9.22 · 10^18`. So **yes**, in `long long` / `long`, but not in `int`, and not in a JavaScript `Number` (exact only up to `2^53`, about `9 · 10^15`). JavaScript needs `BigInt`.

> **Note:** Check the biggest answer before you choose a type. Here we did the maths (`n · log2 n` with `n = 10^17` is about `5.7 · 10^18`) and then checked the exact value with code. Both steps matter: the estimate tells you which type to try, the exact value tells you it really fits.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 1   ->  0
```

**Why this example?** It is the base case. A single sheet is sorted already; nothing is merged.

```text
n = 4   ->  4 + work(2) + work(2) = 4 + 2 + 2 = 8
n = 8   ->  8 + work(4) + work(4) = 8 + 8 + 8 = 24
```

**Why this example?** Powers of two split into two equal halves every time. It is the easy case, and it shows a pattern: `work(8) = 3 · 8`, three levels of merging, each level costing 8.

```text
n = 7   ->  7 + work(3) + work(4) = 7 + 5 + 8 = 20
```

**Why this example?** An odd pile. The halves are 3 and 4, not 3 and 3. If we pretend they are equal we get `7 + 5 + 5 = 17`, which is wrong.

Now let's draw the full recursion tree for `n = 11`. Each line is one level; each number is one pile.

```text
level 0:                 11
level 1:          5               6
level 2:      2       3       3       3
level 3:    1   1   1   2   1   2   1   2
level 4:                1 1     1 1     1 1
```

Let's add up the merge cost of each level. A pile of size `s ≥ 2` costs `s`; a pile of 1 costs 0.

```text
level 0:  11                      = 11
level 1:  5 + 6                   = 11
level 2:  2 + 3 + 3 + 3           = 11
level 3:  2 + 2 + 2 (the 1s are free) = 6
total                             = 39
```

So `work(11) = 39`. Some observations:

- **The tree has two numbers we care about: its height and its size.** The height is the depth of the recursion (here 5 levels). The size is the number of calls (here 21 piles). Time follows the size, stack space follows the height.
- **Every full level costs exactly `n`**, because the piles on a level are just the `n` sheets cut into parts. Only the last levels, where piles of 1 drop out, cost less.
- There are about `log2 n` levels, so the answer is close to `n · log2 n`.
- **Look at the sizes on each level.** Level 1 has 5 and 6. Level 2 has 2 and 3. Level 3 has 1 and 2. On every level there are **only two different sizes, and they are neighbours**. This is the observation that solves the problem; we will prove it in a moment.

One tree can be luck, so let's check a bigger one. For `n = 100` we do not draw every pile; we write each level as "size: how many piles", and the merge cost of the level:

```text
level 0:  100: 1                    cost 100
level 1:  50: 2                     cost 100
level 2:  25: 4                     cost 100
level 3:  12: 4    13: 4            cost 100
level 4:  6: 12    7: 4             cost 100
level 5:  3: 28    4: 4             cost 100
level 6:  1: 28    2: 36            cost 72
level 7:  1: 72                     cost 0
```

Eight levels, never more than two sizes on one level, and the two sizes are always neighbours: 12 and 13, 6 and 7, 3 and 4, 1 and 2. Six full levels cost 100 each, the last merging level costs 72, so `work(100) = 600 + 72 = 672`. The tree has 199 piles, but only 11 different pile sizes.

**Why this example?** A small tree like the one for 11 can show a pattern by accident. With 100 we see the same thing over eight levels, and we see the counts grow (28 piles of 3!) while the number of different sizes stays at two. That gap, many piles but few sizes, is what we will use.

### Brute force

The rule is already a recursion, so the first idea writes it down as it is:

```python
def merge_work(n):
    if n == 1:
        return 0
    return n + merge_work(n // 2) + merge_work(n - n // 2)
```

Note `n - n // 2`: that is `⌈n / 2⌉` without any floating point. For `n = 7`: `7 // 2 = 3` and `7 - 3 = 4`.

Let's run it by hand on `5` and list the stack frames. A frame waits while its first call runs, then while its second call runs, and only then adds:

```text
work(5)  waits for work(2)
  work(2)  waits for work(1)
    work(1)  base case, returns 0
  work(2)  now waits for work(1)
    work(1)  base case, returns 0
  work(2)  returns 2 + 0 + 0 = 2
work(5)  now waits for work(3)
  work(3)  waits for work(1)
    work(1)  base case, returns 0
  work(3)  now waits for work(2)
    work(2)  waits for work(1)
      work(1)  base case, returns 0
    work(2)  now waits for work(1)
      work(1)  base case, returns 0
    work(2)  returns 2 + 0 + 0 = 2
  work(3)  returns 3 + 0 + 2 = 5
work(5)  returns 5 + 2 + 5 = 12
```

Count the frames that start: 9. That is `2 · 5 − 1`. And `work(2)` was computed twice, `work(1)` five times.

This is correct, and the leap of faith is easy here: trust that `merge_work` returns the right work for the two halves, and add the cost `n` of the last merge.

How many calls does it make? **One call per pile in the tree.** The tree has `n` leaves (each sheet ends alone in a pile of 1), and every inner pile has exactly two children. A tree like that with `n` leaves has `n − 1` inner nodes. So the calls are

```text
calls(n) = n leaves + (n - 1) inner piles = 2n - 1
```

For `n = 11` that is 21 calls: count the numbers in the tree above, it is 21. Each call does `O(1)` work besides its two calls, so the time is **`O(n)` per pile**.

That is fine for `n = 10^5`: about `2 · 10^5` calls. But for `n = 10^17` it is `2 · 10^17` calls. Even at `10^9` calls per second, that is more than 6 years. And we have up to `10^4` piles.

> **Note:** time = (number of calls) × (work per call). Here the work per call is tiny, `O(1)`. The problem is the number of calls. When the count of calls is the problem, look for calls that repeat: many piles in the tree have the same size, and we compute each of them again and again.

The depth is not a problem, by the way: each call halves `n`, so the stack is only about `log2 n` frames deep, at most 58 here. Only the **width** of the tree is too big.

Let's put the numbers side by side, so the size of the gap is clear:

```text
n            calls of the brute force     calls of workPair
10           19                            4
1000         1999                          10
10^6         about 2 * 10^6                20
10^17        about 2 * 10^17               57
```

The right column grows by one each time `n` doubles. That is the `O(log n)` box: one step per halving. To get there, we need **one** call per level instead of two.

### Optimal

Look at the tree for 11 again. Level 2 has the sizes 2, 3, 3, 3. The brute force computes `work(3)` three separate times. Level 3 has three piles of 2 and five piles of 1. For a huge `n` the same few sizes appear millions of times on a level.

**Observation (two neighbours per level).** If every pile on some level has size `m` or `m + 1`, then every pile on the next level has size `h` or `h + 1`, where `h = ⌊m / 2⌋`.

**Proof.** Check the four halves. There are two cases for `m`.

```text
m = 2h      ->  m splits into  h, h          m + 1 = 2h + 1 splits into  h, h + 1
m = 2h + 1  ->  m splits into  h, h + 1      m + 1 = 2h + 2 splits into  h + 1, h + 1
```

In both cases every half is `h` or `h + 1`. Level 0 has only the size `n`, which is "`n` or `n + 1`". So by induction, **every level has at most two sizes, and they are neighbours**. The proof is the table itself.

Now the leap of faith becomes very clean. Suppose a call already knows **both** `work(h)` and `work(h + 1)`. Call them `a` and `b`. The table tells us how `m` and `m + 1` split, so:

```text
m even (m = 2h):
    work(m)     = m     + work(h)     + work(h)     = m + 2a
    work(m + 1) = m + 1 + work(h)     + work(h + 1) = m + 1 + a + b

m odd (m = 2h + 1):
    work(m)     = m     + work(h)     + work(h + 1) = m + a + b
    work(m + 1) = m + 1 + work(h + 1) + work(h + 1) = m + 1 + 2b
```

That is exactly what `workPair` does. It returns the pair `(work(m), work(m + 1))`, and it gets the pair for `h` from **one** recursive call. The pair is the right amount of memory: one level of the tree has two sizes, so one call carries two values.

Why not return only `work(m)`, as the problem asks? Try it. For odd `m = 2h + 1` we need `work(h)` and `work(h + 1)`. Those are two calls. In the next level, `work(h)` needs two sizes and `work(h + 1)` needs two sizes, and the tree grows back. A single value cannot carry "the level below" because the level below has **two** sizes. With two values per call, the recursion asks for exactly what it needs: the pair for the next level, nothing more. **This is a common move: when the leap of faith does not give you enough, make the smaller call return more.**

- **Base case:** `m = 1`. `work(1) = 0` and `work(2) = 2 + 0 + 0 = 2`. Return `(0, 2)`.
- **Recursive case:** `h = m // 2`, `(a, b) = workPair(h)`, then the even or the odd formulas.
- **Answer:** `mergeWork(n)` is the first value of `workPair(n)`.

Before we trust the formulas, let's test them on small sizes we can check by hand. The table lists `work(m)` from the rule and the pair the formulas build:

```text
m    work(m) by the rule          workPair(m)
1    0                            (0, 2)       base
2    2 + 0 + 0 = 2                (2, 5)       even, from (0, 2)
3    3 + 0 + 2 = 5                (5, 8)       odd,  from (0, 2)
4    4 + 2 + 2 = 8                (8, 12)      even, from (2, 5)
5    5 + 2 + 5 = 12               (12, 16)     odd,  from (2, 5)
6    6 + 5 + 5 = 16               (16, 20)     even, from (5, 8)
7    7 + 5 + 8 = 20               (20, 24)     odd,  from (5, 8)
```

Each row's second value is the next row's first value, as it must be: `work(m + 1)` from row `m` equals `work(m + 1)` from row `m + 1`. That is a strong check, because the two numbers come from different formulas.

Let's recap what we have so far:

1. The rule is a recursion, but its tree has `2n − 1` piles: too many.
2. Every level has only two sizes, `m` and `m + 1` (proved by the four-case table).
3. So one call that returns the pair `(work(m), work(m + 1))` is enough per level, and the tree becomes a chain.

Why is `m = 1` the right base and not `m = 2`? Every chain of halving ends at 1 (`3 → 1`, `2 → 1`, `5 → 2 → 1`), and `n = 1` is a valid input. If the base were `m = 2`, the call `workPair(1)` from `n = 1`, or from `m = 3` (whose `h` is 1), would go on to `workPair(0)`, which has no meaning. **Lesson: the base case must be the place every chain of calls actually ends.**

```python
def work_pair(m):
    if m == 1:
        return (0, 2)
    h = m // 2
    a, b = work_pair(h)
    if m % 2 == 0:
        return (m + 2 * a, m + 1 + a + b)
    return (m + a + b, m + 1 + 2 * b)
```

Let's run it by hand on `8` and list the stack frames, going down and coming back up:

```text
workPair(8)   h = 4, waits for workPair(4)
  workPair(4)   h = 2, waits for workPair(2)
    workPair(2)   h = 1, waits for workPair(1)
      workPair(1)   base case, returns (0, 2)
    workPair(2)   even: a = 0, b = 2  ->  (2 + 0, 3 + 0 + 2) = (2, 5)
  workPair(4)   even: a = 2, b = 5  ->  (4 + 4, 5 + 2 + 5) = (8, 12)
workPair(8)   even: a = 8, b = 12 ->  (8 + 16, 9 + 8 + 12) = (24, 29)
```

So `work(8) = 24`, as in the sample, and as a bonus `work(9) = 29`. Now `5`, which has an odd step:

```text
workPair(5)   h = 2, waits for workPair(2)
  workPair(2)   h = 1, waits for workPair(1)
    workPair(1)   base case, returns (0, 2)
  workPair(2)   even: a = 0, b = 2  ->  (2, 5)
workPair(5)   odd:  a = 2, b = 5  ->  (5 + 2 + 5, 6 + 2 * 5) = (12, 16)
```

`work(5) = 12`, and `work(6) = 16`, the first answer of the second sample. And `11`:

```text
workPair(11)  odd: h = 5, workPair(5) = (12, 16)  ->  (11 + 12 + 16, 12 + 32) = (39, 44)
```

`work(11) = 39`, the same as our level-by-level sum of the tree. Three different ways, one answer: that is a good sign.

> **Note:** The pair is not a memo table. We do not store answers for later. Each call returns two values to its parent and is gone. The speed comes from the tree changing shape: the wide tree of `2n − 1` piles becomes a single chain of about `log2 n` calls.

A wrong turn worth seeing: "the two halves are about the same size, so use `n + 2 · work(n // 2)`".

```python
def merge_work(n):
    if n == 1:
        return 0
    return n + 2 * merge_work(n // 2)
```

It is fast, one call per level. It is right for powers of two: `work(8) = 8 + 2 · 8 = 24`. But `work(3)` comes out `3 + 2 · 0 = 3` instead of 5: the half of size 2 was treated as a half of size 1, and its merge of cost 2 was lost. Every odd size on the way loses something. **Lesson: `⌊n / 2⌋` and `⌈n / 2⌉` differ for odd `n`, and the difference is not small; it grows through the levels.**

A second wrong turn, inside the correct idea: in the odd case the learner copies the line from the even case and writes `work(m + 1) = m + 1 + a + b`. But for odd `m = 2h + 1`, the next size `m + 1 = 2h + 2` splits into **two piles of `h + 1`**, so it must be `m + 1 + 2b`. The first value of the pair stays right, so small tests may pass. The wrong second value then reaches the first value one level up: `workPair(3)` returns `(5, 6)` instead of `(5, 8)`, and `work(7) = 7 + 5 + 6 = 18` instead of 20. **Lesson: when a function returns two values, test both of them, not only the one you print.**

How deep is the recursion? Each call halves `m`. For `n = 10^17`, `2^56 ≤ 10^17 < 2^57`, so the chain is `n, n // 2, ..., 1`: **57 calls**. Every language handles that depth easily; no big stack and no thread are needed.

Compare this with problems where the recursion goes down by 1 each call, like a chain of `10^6` people. There the depth itself is the danger: C++ has about `10^5` small frames in an 8 MB stack, and Java on most judges far fewer, so such code needs an iterative rewrite or a thread with a big stack. Here the depth is a logarithm, and a logarithm of any number that fits in 64 bits is at most 63. **Halving recursions are safe from stack overflow; their danger, if any, is the number of calls.**

How big do the values get inside? `workPair(n)` also computes `work(n + 1)`. For `n = 10^17` that is `5655884811924144186`, still below `9223372036854775807`. Every value in every frame is a work of some size at most `n + 1`, so nothing overflows in 64-bit.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the base case `m == 1` returning `(0, 2)`? Yes: `work(1) = 0` and `work(2) = 2`.
- Is there **one** recursive call per frame, on `m // 2`? Yes, so the chain is about `log2 n` long.
- Even case: `(m + 2a, m + 1 + a + b)`. Odd case: `(m + a + b, m + 1 + 2b)`. Check `m = 5`: `(12, 16)`. Yes.
- Are all values **64-bit**? `long long` in C++ and C, `long` in Java, `BigInt` in JavaScript (with `1n`, `2n` and BigInt division, which rounds down for positive numbers).
- Is the depth safe? At most 57 frames.
- Is `mergeWork` only a wrapper? Yes: it calls `workPair(n)` and keeps the first value. The second value, `work(n + 1)`, is thrown away at the top, and that is fine.

[[code-tabs]]

Notice how short this part is. The real work was in thinking: one observation about the tree, proved by a four-line table.

> **Note:** In C, a function cannot return two numbers directly, so the C reference passes two pointers `lo` and `hi` and writes the pair into them. In C++ it is a `pair<long long, long long>`, in Java a `long[]` of size 2, in Python a tuple, in JavaScript an array of two `BigInt`s. The idea is the same in all of them.

## Testing / Reflection

Let's watch the code on the first sample. For each pile the calls go down to `workPair(1)`, and on the way back every frame builds its pair from the pair of the frame below.

[[visual:merge-work-dry-run]]

### What is the time complexity?

`workPair(n)` makes one call per halving, about `log2 n + 1` calls, each `O(1)`. So the time complexity is **`O(log n)` per pile**, and `O(t · log n)` for the whole input: at most `10^4 · 57 = 570000` calls. The brute force needs `2n − 1` calls per pile.

### What is the space complexity?

The stack holds one frame per level of the chain: `O(log n)`, at most 57 frames. Each frame keeps a few numbers.

### Interesting observations

- For a power of two, `work(2^k) = k · 2^k`: `k` full levels, each costing `2^k`. `work(8) = 3 · 8 = 24`, `work(1024) = 10 · 1024 = 10240`.
- The plain recursion was never too **deep**. It was too **wide**. Drawing the tree showed both numbers at once: depth about `log2 n`, calls `2n − 1`.
- The fix did not store anything. It changed what a call returns, so that one call per level is enough.
- Every full level of the tree costs exactly `n`. That is why the answer is close to `n · log2 n`, and why merge sort takes `O(n log n)` time.
- The pair method works because the sizes on a level are **neighbours**. If a split could make three very different sizes, a pair would not be enough.

### Common mistakes

- Running the plain recursion on `n = 10^17`: correct but far too slow.
- Using `n // 2` for both halves: wrong for every odd size.
- Keeping the work in `int`: the total passes `2147483647` already near `n = 10^8`.
- In the odd case, splitting `m + 1 = 2h + 2` into `h` and `h + 1` instead of `h + 1` and `h + 1`.
- Computing `⌈n / 2⌉` with floating point: `(n + 1) / 2.0` loses digits for `n` near `10^17`. Use `n - n // 2` or `(n + 1) // 2` in integers.
- In JavaScript, using `Number`: `10^17` itself is fine, but the answers are above `2^53` and lose their last digits.
- Returning `(0, 0)` or `(0, 1)` at the base: `work(2)` is 2, because a pile of 2 is merged. A wrong base value spreads into every answer, so check the base pair against the rule by hand.
- Printing `workPair(n)` itself (the pair) instead of its first value.

Before trusting any fast solution, compare it with the slow one. Here that is easy: run `workPair` and the plain recursion for every `n` from 1 to 3000 and check that they agree. A program that does this is called a **stress test**. It finds the odd-case slip from the wrong turn above within the first ten values of `n`, long before any large test. Stress tests are cheap whenever the brute force is simple, and for recursions it almost always is: it is the rule itself.

### Edge cases our tests check

`n = 1` (answer 0) and `n = 2`, powers of two and `2^k − 1` and `2^k + 1` (long chains of even or odd sizes), numbers with alternating bits such as `43690` (even and odd switch on every level), the largest `n = 10^17` with the answer `5655884811924144128`, answers just past `2147483647` for `int` overflow, and `10^4` piles of 5 to 20 million sheets, where the plain recursion runs out of time.

### Interview follow-ups

- "Can you do it without recursion?" Yes. Walk down the levels and keep how many piles have size `m` and how many have size `m + 1`:

```python
def merge_work_levels(n):
    m, x, y = n, 1, 0      # x piles of size m, y piles of size m + 1
    total = 0
    while m > 1:
        total += x * m + y * (m + 1)
        if m % 2 == 0:
            x, y = 2 * x + y, y
        else:
            x, y = x, x + 2 * y
        m = m // 2
    return total + 2 * y   # at m == 1 only the piles of 2 still merge
```

It is the same observation, with the counts of the two sizes instead of their work.
- "Is there a formula?" Yes. With `k = ⌈log2 n⌉`, `work(n) = n · k − 2^k + n`. Check: `n = 5`, `k = 3`: `15 − 8 + 5 = 12`. Proving it is a nice exercise by induction; testing it against `workPair` for every `n` up to a few thousand is the quick way to trust it.
- "What if a pile splits into three parts?" Then the sizes on a level are still neighbours (`⌊m / 3⌋` and `⌈m / 3⌉`), so a pair still works, with new formulas for how `m` and `m + 1` split.
- "Could you keep the plain recursion and just remember answers?" Yes: there are at most two sizes per level, so a map from size to answer would hold only about 116 entries for `n = 10^17`, and the plain recursion with that map is fast too. This idea of remembering answers has a name, memoization, and a later chapter is all about it. The pair method gets the same speed with no map at all.
- "What is the depth of the brute force?" Also about `log2 n`, so the brute force never crashes with a stack overflow. It just never finishes. Not every slow recursion is a deep one.
- "What if a merge into `n` sheets cost `n − 1` instead of `n`?" Every inner pile of the tree then costs 1 less, and the tree has `n − 1` inner piles, so the new answer is `work(n) − (n − 1)`. For `n = 5`: `12 − 4 = 8`. Counting the piles of the tree answers the question without new code.

**Reflection links a new idea to an old one: the leap of faith still says "trust the smaller call, only combine", but now we choose what the smaller call returns, so that the recursion tree with `2n − 1` piles becomes a chain of `log2 n` calls.**
