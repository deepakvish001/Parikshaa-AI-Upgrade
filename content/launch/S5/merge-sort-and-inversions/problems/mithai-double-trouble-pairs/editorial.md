## Problem

**Count the pairs of days `i < j` where the earlier balance is more than twice the later one, `a[i] > 2 · a[j]`. Balances can be negative, exactly twice does not count, and `2 · a[j]` can pass `2^31 - 1`.**

```text
Input           Output
5               6
6 -3 2 -2 1
```

6 beats twice every later day: `-6`, `4`, `-4` and `2` (4 pairs). `-3 > 2 · (-2) = -4` (1 pair). `2 > -4` (1 pair). `2` and `1` is exactly twice, so it does not count. That is 6.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here three questions matter: "can values be negative?", "does exactly twice count?" and "how big can `2 · a[j]` be?" Each answer changes the code.

Let's break the statement into its **key parts**:

- We get a list `a` of `n` balances, in day order.
- A pair is two days `i < j`: the **earlier** day is on the left.
- The pair counts when `a[i] > 2 · a[j]`, with a **strict** `>`.
- Balances can be **negative**. For negative numbers, "twice" is **smaller**: `2 · (-2) = -4 < -2`.
- We print **one number**, the count, which can be about `5 · 10^9`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long countPairs(vector<long long>& a, vector<long long>& tmp, int lo, int hi) {
    // base case: one day, no pair
    // pairs inside the left half + pairs inside the right half (leap of faith)
    // pairs across: a separate two-pointer pass over the two sorted halves
    // then a normal merge, so the caller gets a sorted part
}
```

We don't know every line yet. But we know the outline is the inversion counter, with the across-count moved into its own loop.

### Questions about the input

- Can `n` be 1? **Yes.** No pair, answer 0.
- Can balances be negative? **Yes**, down to `-2 · 10^9`. This is the heart of the problem.
- Can balances be zero? **Yes.** `0 > 2 · 0` is false, so two zero days are not a pair.
- Can balances repeat? **Yes.** Two equal **losses** are a pair (`-1 > -2`); two equal **profits** are not (`5 > 10` is false).
- How big are balances? **Up to `2 · 10^9` in size.** They fit in a 32-bit `int` (the limit is `2147483647`), but `2 · a[j]` can be `4 · 10^9`, which does not.
- How many days? **Up to `10^5`.**

### Questions about the pairs

- Is the order of the two days fixed? **Yes.** `a[i]` is the earlier day. `2, 5` is not a pair (`2 > 10` is false), but `5, 2` would be (`5 > 4`).
- Does a day pair with itself? **No.** `i < j` strictly.
- Can a profit pair with a later loss? **Always.** A positive `a[i]` is above every `2 · a[j]` with `a[j] < 0`, and also above `2 · 0 = 0`.
- Can a loss pair with a later profit? **Never.** A negative number is not above `2 · a[j]` when `a[j] >= 0`.
- Can a loss pair with a later loss? **Sometimes**, and this is where intuition fails: `-3` before `-2` counts, `-5` before `-2` does not (`-5 > -4` is false).

### Questions about the output

- How big can the count be? When every pair counts (for example all days `-1`), it is `n(n-1)/2`, about `5 · 10^9` for `10^5` days. **64 bits.**
- Is 0 possible? **Yes**, for example when the balances are `1 2 4 8`: no earlier day beats twice a later one.

> **Note:** There are two separate overflow traps: the **count** (pairs grow like `n^2`) and the **product** `2 · a[j]` (the values are near the `int` limit). Fixing one does not fix the other. The safest habit is to read the balances straight into 64-bit variables.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
5 2       ->  1
4 2       ->  0
```

**Why this example?** The strict `>`. `5 > 4` counts; `4 > 4` does not. Exactly twice is the boundary, and it must not count.

```text
-3 -2     ->  1
```

**Why this example?** It is the negative trap in its smallest form. `-3` is **smaller** than `-2`, yet `-3 > 2 · (-2) = -4`, so the pair counts. Any idea that assumes "`a[i] > 2 · a[j]` means `a[i]` is the bigger one" fails here.

```text
9 4 10 2 5 1   ->  7
```

**Why this example?** It is the second sample: only positive numbers, with two exact doubles (`4, 2` and `10, 5`). It shows the ordinary case and the boundary together.

```text
1 2 4 8   ->  0
```

**Why this example?** An answer of 0. Every later day is at least as big as the earlier one, so no earlier day can beat twice a later one. Note that this list has 0 inversions too, but a list like `3 2` has an inversion and still no double trouble pair (`3 > 4` is false).

We will use the first sample for the hand run, because it mixes profits, losses and an exact double.

Some observations:

- As in the inversion count, every pair is **inside the left half**, **inside the right half**, or **across**. The first two kinds are the same problem on a smaller list.
- For the pairs across, the order inside each half does not matter: every left day is earlier than every right day. So both halves may be sorted first.
- With both halves sorted, the across pairs have a simple shape. Fix a right number `a[j]`. The left numbers above `2 · a[j]` form a **suffix** of the sorted left half: everything from some index `i` to `mid`.
- When `j` moves right, `a[j]` grows, so `2 · a[j]` grows, so the start of that suffix can only move **right**. One pointer, moving one way: two pointers again.

Why may we sort the halves? Take the left half `[6 -3 2]` and the right half `[-2 1]` of the first sample. The across pairs are `(6, -2)`, `(6, 1)`, `(-3, -2)` and `(2, -2)`: 4 pairs. Now sort both halves: `[-3 2 6]` and `[-2 1]`. The across pairs are still "some left number, some right number, with `left > 2 · right`", and every left number is still earlier than every right number in the original list. The same 4 pairs are found. Sorting moved numbers **within** a half, never across the cut.

Why does the pointer only move right? Suppose the right half is sorted, `a[j] <= a[j+1]`. Doubling keeps the order: `2 · a[j] <= 2 · a[j+1]`. Every left number that was **not** above `2 · a[j]` is also not above the bigger (or equal) `2 · a[j+1]`. So the numbers the pointer skipped for `a[j]` stay skipped for `a[j+1]`, and the pointer can continue from where it stopped. Note that this argument works for any sign: doubling a negative number keeps the order too (`-3 <= -2` and `-6 <= -4`).

Recap of the plan so far:

1. Split, and let recursion count the pairs inside each half and sort it.
2. Count the pairs across with one pointer over the sorted left half, while `j` walks the sorted right half.
3. Merge, so the level above also gets a sorted part.

### Brute force

Check every pair, computing `2 · a[j]` in 64-bit:

```python
count = 0
for i in range(n):
    for j in range(i + 1, n):
        if a[i] > 2 * a[j]:
            count += 1
```

Correct, and the checker we trust. But `n(n-1)/2` checks is about `5 · 10^9` for `10^5` days. C++ needs several seconds for that; the limit is one.

Here is a complexity check.

- `O(n^2)`: the brute force. Too slow.
- `O(n log n)`: the inversion counter's shape, if the across pairs can be counted in linear time per merge. The last observation says they can.

So the plan is merge sort with a linear across-count in each call.

### The tempting shortcut, and why it fails

The inversion counter counted the across pairs **inside** the merge loop: when the right number went first, it added `mid - i + 1`. It is very tempting to reuse that loop and only change the condition:

```python
while i <= mid and j <= hi:
    if a[i] <= a[j]:
        tmp[k] = a[i]
        i += 1
    else:
        if a[i] > 2 * a[j]:
            cnt += mid - i + 1
        tmp[k] = a[j]
        j += 1
    k += 1
```

On the second sample this prints 4 instead of 7. Look at the top merge, `[4 9 10]` with `[1 2 5]`. When the merge takes 1, `i` is at 4, and `4 > 2` adds 3. Fine. When it takes 2, `i` is still at 4, but `4 > 4` is false, so nothing is added: the pairs `(9, 2)` and `(10, 2)` are lost. The merge's pointer `i` stops at "the first left number above `a[j]`", but we need "the first left number above `2 · a[j]`", which is somewhere further right. **Lesson: a pointer means only what its loop condition says. The merge's `i` answers the question `a[i] <= a[j]`; this problem asks `a[i] <= 2 · a[j]`. Different question, different pointer.**

A smarter version keeps a second pointer `p`, moves it by the right condition, but still counts only when the merge takes a right number:

```python
else:
    p = max(p, i)
    while p <= mid and a[p] <= 2 * a[j]:
        p += 1
    cnt += mid - p + 1
    tmp[k] = a[j]
    j += 1
```

This one passes every test with **non-negative** numbers. Why? If `a[j] >= 0`, then `2 · a[j] >= a[j]`, so any left number above `2 · a[j]` is also above `a[j]`, and those are exactly the numbers the merge has not taken yet. Starting `p` at the merge's `i` loses nothing.

With a negative `a[j]` that breaks. Take `-3 -2`. The merge compares `-3 <= -2`, takes `-3` first, and the left half is empty before `-2` is ever "taken in the loop". `-2` leaves in the leftover copy, where nobody counts. But `-3 > -4`: the pair is real. For negative `a[j]`, `2 · a[j]` is **below** `a[j]`, so some left numbers below `a[j]` (already merged away) still beat `2 · a[j]`. **Lesson: "bigger than twice" implies "bigger" only for non-negative numbers. Before you reuse a loop, check that its assumptions hold for every sign.**

### Optimal

The fix is to stop sharing the loop. Count the across pairs in a **separate pass before the merge**, while both halves are sorted and untouched:

```python
i = lo
for j in range(mid + 1, hi + 1):
    while i <= mid and a[i] <= 2 * a[j]:
        i += 1
    cnt += mid - i + 1
```

For each right number `a[j]`, in increasing order, `i` skips every left number that is **not** above `2 · a[j]`. The rest, `a[i..mid]`, are all above it, because the left half is sorted. Since `2 · a[j]` never decreases, `i` never needs to move back. The pass looks at each left number and each right number a bounded number of times: `O(hi - lo + 1)`.

Nothing in this pass assumes a sign. It only uses two facts: the left half is sorted, and `2 · a[j]` is non-decreasing in `j` (because the right half is sorted and doubling keeps the order).

Then the merge runs exactly as in plain merge sort, with no counting at all, only to hand a sorted part back to the caller.

- **Base case:** `lo >= hi`. One day, no pair. Return 0.
- **Recursive case:** `mid = (lo + hi) / 2`; by the **leap of faith**, both calls count the pairs inside their halves and sort them.
- **Combine, part 1:** the two-pointer pass counts the pairs across.
- **Combine, part 2:** the normal merge sorts `a[lo..hi]`.

```python
def count_pairs(a, tmp, lo, hi):
    if lo >= hi:
        return 0
    mid = (lo + hi) // 2
    cnt = count_pairs(a, tmp, lo, mid) + count_pairs(a, tmp, mid + 1, hi)
    i = lo
    for j in range(mid + 1, hi + 1):
        while i <= mid and a[i] <= 2 * a[j]:
            i += 1
        cnt += mid - i + 1
    i, j, k = lo, mid + 1, lo
    while i <= mid and j <= hi:
        if a[i] <= a[j]:
            tmp[k] = a[i]
            i += 1
        else:
            tmp[k] = a[j]
            j += 1
        k += 1
    while i <= mid:
        tmp[k] = a[i]
        i += 1
        k += 1
    while j <= hi:
        tmp[k] = a[j]
        j += 1
        k += 1
    a[lo:hi + 1] = tmp[lo:hi + 1]
    return cnt
```

Let's draw the recursion tree of the first sample, `6 -3 2 -2 1` (indexes 0 to 4).

```text
[0..4]  6 -3 2 -2 1                    mid = 2
├── [0..2]  6 -3 2                     mid = 1
│   ├── [0..1]  6 -3                   mid = 0
│   │   ├── [0..0]  6                  base case, 0
│   │   └── [1..1]  -3                 base case, 0
│   │   across [6] vs [-3]:  6 > -6          +1   -> sorted -3 6, returns 1
│   └── [2..2]  2                      base case, 0
│   across [-3 6] vs [2]:  6 > 4             +1   -> sorted -3 2 6, returns 2
└── [3..4]  -2 1                       mid = 3
    across [-2] vs [1]:  -2 > 2? no          +0   -> sorted -2 1, returns 0
across [-3 2 6] vs [-2 1]                    +4   -> returns 2 + 0 + 4 = 6
```

Now the top pass, step by step. Left `L = [-3 2 6]`, right `R = [-2 1]`, `i` starts at the first left number.

```text
a[j]  2·a[j]  skip left numbers <= 2·a[j]   i points at   adds
-2    -4      none (-3 > -4 already)         -3            3 (-3, 2, 6)
1     2       skip -3 and 2 (2 <= 2)         6             1 (6)
```

Across: `3 + 1 = 4`. Total `2 + 0 + 4 = 6`, the expected output.

Look at the first row. The right number is `-2`, and all three left numbers count, including `-3`, which is smaller than `-2`. The separate pass finds it because it starts from the very first left number, not from wherever a merge left off. Look at the second row: `2 <= 2` is skipped, so the exact double `2, 1` does not count.

Let's also run the top level of the second sample, `9 4 10 2 5 1`. The halves are `[9 4 10]` and `[2 5 1]`. We count the pairs inside each half by hand, in the original order, then the pairs across with the pass.

```text
left half  9 4 10:  (9, 4) 9 > 8 yes; (9, 10) no; (4, 10) no      -> 1 pair inside
right half 2 5 1:   (2, 5) no; (2, 1) 2 > 2 no; (5, 1) 5 > 2 yes   -> 1 pair inside
across, sorted L = [4 9 10], R = [1 2 5]:
a[j]  2·a[j]  i points at   adds
1     2       4             3 (4, 9, 10)
2     4       9             2 (9, 10)      4 <= 4 skipped: exact double
5     10      end           0              9 <= 10 and 10 <= 10 skipped
total 1 + 1 + 3 + 2 + 0 = 7
```

The output is 7. Writing the inside pairs out by hand, as above, is a good habit: it is easy to "see" a pair that is in the wrong order (`10, 4` is not a pair: 10 comes **after** 4).

Here are the stack frames of the first sample in the order the calls start and finish:

```text
call [0..4]         starts, needs [0..2] and [3..4]
  call [0..2]       starts, needs [0..1] and [2..2]
    call [0..1]     starts, needs [0..0] and [1..1]
      [0..0]        base case, returns 0
      [1..1]        base case, returns 0
    [0..1]          pass adds 1, merge -> -3 6, returns 1
      [2..2]        base case, returns 0
  [0..2]            1 + 0, pass adds 1, merge -> -3 2 6, returns 2
    call [3..4]     starts, needs [3..3] and [4..4]
      [3..3]        base case, returns 0
      [4..4]        base case, returns 0
    [3..4]          pass adds 0, merge -> -2 1, returns 0
[0..4]              2 + 0, pass adds 4, merge -> -3 -2 1 2 6, returns 6
```

> **Note:** The stack never holds more than about 17 frames for `10^5` days. Each frame keeps its own `cnt`, made of three parts: what the left call returned, what the right call returned, and what its own pass added. The count travels up with the return values, exactly as the sorted halves do.

Why is the whole method correct? By induction on the length of the part. A part of one day has no pairs, and the base case returns 0. For a longer part, assume the two calls count the pairs inside their halves correctly and leave the halves sorted (the leap of faith). Every pair of the part is inside the left half, inside the right half, or across, and never two of these at once. The pass counts every across pair exactly once: the pair `(x, y)`, with `x` in the left half and `y` in the right half, is counted in the step for `y`, because `x` is in the suffix of left numbers above `2 · y`. So the sum is right, and the merge leaves the whole part sorted for the level above.

### Avoiding the product with division?

Some people try to dodge `2 · a[j]` by dividing instead: `a[i] / 2 > a[j]`. With integer division this is wrong. For `5, 2`: `5 / 2 = 2`, and `2 > 2` is false, but `5 > 4` is true. For negative numbers it is worse, because C++ and Java round toward zero while Python rounds down, so the same line gives different answers in different languages. **Lesson: when a comparison has a product, keep the product and widen the type; do not replace it with a division.**

### The overflow trap

In Java or C++, it is natural to store the balances in an `int`, since they fit. Then `2 * a[j]` is computed in `int` too. With `a[j] = 1500000000`, the true value `3000000000` wraps to `-1294967296`. Now `0 <= -1294967296` is false, so the pointer stops at `0` and counts `0, 1500000000` as a pair, which is nonsense. **Lesson: a value that fits can still overflow the moment you do arithmetic on it. Here the simplest cure is to read the balances as 64-bit numbers.** In C++ `long long`, in Java `long`. Python and JavaScript have no problem at these sizes.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are the balances, `2 · a[j]` and the count all 64-bit? Yes.
- Is the across-count a separate loop, run **before** the merge, while both halves are sorted? Yes.
- Does its pointer `i` start at `lo` and only move right? Yes.
- Is the skip condition `a[i] <= 2 · a[j]` (so exactly twice is skipped and not counted)? Yes.
- Is `mid - i + 1` added for **every** right number, even when it is 0? Yes.
- Is the merge a plain merge, with no counting inside? Yes.
- Is `tmp` made once in `main`? Yes.

Reading the input as 64-bit from the start removes a whole class of bugs: in C++ `cin >> x` into a `long long`, in Java `in.nextLong()` into a `long[]`, in C `scanf("%lld", ...)`. Then every expression that touches a balance, including `2 * a[j]`, is computed in 64 bits without any cast to remember.

The C and JavaScript versions follow the same two passes. In JavaScript, numbers are exact up to `2^53`, far above `4 · 10^9`, so no special care is needed.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: a frame for every right number in a counting pass, showing `2 · a[j]` and how many left numbers beat it, and a frame for each finished merge.

[[visual:double-trouble-dry-run]]

### What is the time complexity?

Each call does two linear passes over its part: the counting pass and the merge. So each level of the recursion tree costs `O(n)`, and there are about `log2 n` levels. The time complexity is `O(n log n)`: about `2 · 1.7 · 10^6` steps for `10^5` days, against `5 · 10^9` checks for the brute force.

### What is the space complexity?

The buffer `tmp` and about 17 stack frames: `O(n)` extra space.

### Interesting observations

- The counting pass and the merge are two different two-pointer loops over the same two sorted halves. They just ask different questions.
- When the condition is `a[i] > a[j]` (plain inversions), the two questions coincide, and the count can live inside the merge. As soon as the condition changes (`2 · a[j]`, `a[j] + k`, `3 · a[j]`), the separate pass is the safe pattern.
- The same separate pass counts pairs `a[i] > c · a[j]` for any `c > 0`, and pairs `a[i] > a[j] + d` for any `d`. The only thing it needs is that the threshold grows with `a[j]`.
- If `c` were negative, the threshold would shrink as `a[j]` grows, and the pointer would have to move the other way: walk `j` from the largest right number down. Always check which way the threshold moves before choosing the direction.
- All-equal losses are the worst case for the count: `-1 -1 -1 ...` makes every pair count, `n(n-1)/2` in all.
- A zero balance never beats twice a zero (`0 > 0` is false), but it beats twice every loss.

A number line shows the negative trap at a glance. For `a[j] = -2`, the threshold `2 · a[j] = -4` lies to the **left** of `a[j]`:

```text
 -5   -4   -3   -2   -1    0
       ^         ^
   2·a[j]      a[j]          left numbers in (-4, -2), like -3, are below a[j] but above 2·a[j]
```

For `a[j] = 2` the threshold `4` lies to the **right** of `a[j]`, and the trap disappears. That is why every bug of this kind passes tests with only positive numbers.

### Common mistakes

- Counting inside the merge with the merge's pointer: pairs are lost.
- Counting inside the merge with a second pointer that starts at the merge's `i`: right for non-negative numbers, wrong for losses.
- `2 * a[j]` in a 32-bit `int`: wraps for `|a[j]| > 1073741823`.
- `>=` instead of `>`: exact doubles get counted.
- Resetting `i` to `lo` for each `j`: still correct, but `O(n)` per right number, which brings back `O(n^2)` in the worst case.
- Doing the counting pass **after** the merge: by then `a[lo..hi]` is one sorted list, and you can no longer tell which numbers came from the left half.

### Testing against the brute force

The brute force is trivial to trust, so it is the right partner for a stress test. Generate many short lists with values from `-3` to `3` (losses, zeros, exact doubles everywhere) and compare. The merge-pointer bug fails at once. The "second pointer from the merge's `i`" bug needs a loss followed by a smaller-magnitude loss, like `-3 -2`; with values from `-3` to `3` that appears in most runs. Our big tests add a list with only losses for this bug, a list where half the numbers are above `1.1 · 10^9` in size for the `int` bug, and lists of `10^5` days for the brute force.

### How the large tests are built

Each wrong idea needs a test that hurts it. The merge-pointer bug fails on almost any random list. The "second pointer from the merge's `i`" bug only fails when a later loss is closer to zero than an earlier one, so one big test has `10^5` losses made in pairs like `-30` then `-20`. The `int` bug only fails when some `|a[j]|` is above about `1.07 · 10^9`, so one big test has half its numbers between `1.1 · 10^9` and `2 · 10^9` in size. The brute force is correct, so it is caught by time: every big test has at least `7 · 10^4` days, and most have `10^5`. A file of `10^5` numbers of 11 characters each would pass the 900 KB limit of our test files, so the tests with `10^5` days use balances up to `10^6`, and the tests with the largest balances have `7 · 10^4` days.

### Edge cases our tests check

One day, a pair just above double and one exactly double, the largest profit before the largest loss, two equal largest losses, `0` before `1500000000` (the `int` trap), `-3 -2`, only exact doubles, all zeros, all equal losses, increasing losses, big values on both sides, lists of powers of two with both signs, lists of losses in "smaller then closer to zero" pairs, sorted and reversed lists of `10^5` days, and 8 days where every pair counts.

### Interview follow-ups

- "Count pairs with `a[i] > 3 · a[j]`." Same code, change the threshold. Ask whether the multiplier can be negative.
- "Count pairs with `a[i] > 2 · a[j]` **and** `i, j` at most `w` days apart." The window breaks the clean split: a pair across the cut also needs `j - i <= w`. That needs a different tool; say so instead of forcing merge sort.
- "Count pairs with `a[i] + a[j] > 0`, `i < j`." The order no longer matters for this condition, so sort once and use two pointers from both ends: `O(n log n)` without merge sort.
- "Balances are in rupees and paise, like `12.50`." Multiply everything by 100 and work with whole numbers; comparing doubles of decimals in floating point invites rounding mistakes at the exact-double boundary.
- "Return, for each day, how many later days it beats twice." Now the count must be kept per element, which means remembering which original day each sorted number came from. The next problem does exactly that for the plain condition.

**Reflection links a new idea to an old one: the inversion counter's split (inside + inside + across) still works for any pair condition that only compares a left number with a right number, but the counting needs its own two-pointer pass whenever the condition is not the merge's own comparison.**
