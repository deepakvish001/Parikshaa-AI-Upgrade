## Problem

**Given the earnings `a[1..n]` of `n` days and `q` questions, each a range of days `l..r` and a number `k`, print the `k`-th largest earning in each range. `n` can be `2 · 10^4` and `q` can be `50`.**

```text
Input                   Output
7 3                     70
40 15 90 15 60 25 70    15
1 7 2                   90
2 4 3
3 6 1
```

Days 1 to 7 from the largest down are `90 70 60 40 25 15 15`, so place 2 is 70. Days 2 to 4 are `15 90 15`, and place 3 from the top is 15. Days 3 to 6 have the largest 90.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** "k-th largest" and "k-th smallest" are mirror images, and most mistakes in this problem come from mixing them up. Before writing anything, decide **one** convention for indexes and convert everything to it. Here we will always ask quickselect for a 0-based index in rising order.

Let's break the statement into its **key parts**:

- Each question is about the days **`l` to `r`**, both included, numbered from 1.
- We want the **`k`-th largest**: `k = 1` is the largest, `k = r − l + 1` is the smallest.
- **Repeats count**: in `50 50 20 50 10 30`, the three 50s take places 1, 2 and 3.
- The questions are **independent**: each one looks at its own range of the original days.
- We print one number per question.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
long long quickselect(vector<long long>& b, int idx) {
    // return the item that would sit at index idx if b were sorted (rising)
}

long long kthLargest(const vector<long long>& a, int l, int r, int k) {
    // copy a[l..r], then ask quickselect for the right index
}
```

We don't know every line yet. But the shape already separates the two jobs: `kthLargest` handles the range and the meaning of `k`, and `quickselect` only knows about "the item at index `idx` in sorted order".

### Questions about the input

- Can earnings repeat? **Yes**, many times.
- Can an earning be 0? **Yes.**
- How big is an earning? **Up to `10^9`**: fits in a 32-bit `int`.
- How long can a range be? **Up to `2 · 10^4` days.**
- How many questions? **Up to 50**, so at most `10^6` days in all the ranges together.
- Can the earnings be sorted, reversed or all equal? **Yes**, and the hidden tests use exactly those.

### Questions about the method

- May we change the array? We may change a **copy**. The next question needs the original days in their places, so `quickselect` must work on a copy of `a[l..r]`.
- Do we need the whole range in order? **No**, only one place of it. That is the opening for something faster than sorting.
- Is recursion needed? **No.** Quickselect keeps only one side, so a `while` loop that moves `lo` and `hi` is enough.

### Questions about the output

- What do we print? **The value** at place `k`, not its day.
- Can a question have no answer? **No.** `1 ≤ k ≤ r − l + 1` always.

> **Note:** The size limits give a strong hint here. 50 questions of 20000 days is `10^6` items in total. Even an `O(len log len)` method is only about `1.5 · 10^7` steps. So this problem is not about passing at all costs; it is about passing **safely**, with a method whose speed does not depend on the shape of the data.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
days: 50 50 20 50 10 30
k = 1 -> 50     k = 3 -> 50     k = 4 -> 30     k = 6 -> 10
```

**Why this example?** It shows how **repeats** behave. The three 50s fill places 1, 2 and 3, so `k = 3` is still 50 and `k = 4` jumps to 30. A method that first removes duplicates would print 10 for `k = 4`, which is wrong.

```text
days: 1 2 3 4 100      question: days 4 to 5, k = 1   ->  100
```

**Why this example?** The answer is the **last** day of the range. A copy that stops one day early, a classic off-by-one, loses exactly the answer.

```text
days: 5 3 8 1 9        question: days 1 to 5, k = 3   ->  5
```

**Why this example?** In a range of 5, place 3 from the top is also place 3 from the bottom. Here the k-th largest and the k-th smallest **agree**, so this test cannot catch a solution that mixes them up. Good tests must also ask for `k = 1` and `k = len`.

Let's take the first question of the first sample as our main example: days 1 to 7, `k = 2`. It has a repeat, the answer is not at either end, and it is small enough to follow by hand.

Copy the range: `b = 40 15 90 15 60 25 70`, `len = 7`. Starting from index 0, sorted in rising order it would be:

```text
index:   0   1   2   3   4   5   6
sorted: 15  15  25  40  60  70  90
```

The 2nd largest is the 2nd from the right end, index `len − k = 7 − 2 = 5`: the value 70. In general:

```text
k-th largest  =  item at index len - k  in rising order (0-based)
k-th smallest =  item at index k - 1
```

Some observations:

- **We need one place, not the whole order.** Sorting finds all 7 places to read one of them.
- **A partition already finds the place of one item.** After partitioning around a pivot, the pivot (or its block of copies) sits exactly where it would be in sorted order.
- **The other places do not need to be in order**, only on the correct side. That is quickselect.

### Brute force

The first idea follows the words: copy the range, sort it from the largest down, read place `k`.

```python
for each question (l, r, k):
    b = sorted(a[l - 1:r], reverse=True)
    print(b[k - 1])
```

It is correct and very short. Its cost is `O(len log len)` per question. For 50 questions of 20000 days that is about `50 · 20000 · 14.3 ≈ 1.4 · 10^7` comparisons. That **passes**, and we keep it as the referee for the fast solution.

There is a second simple idea that does **not** pass: find the largest, remove it, repeat `k` times. That is `O(len · k)` per question. With `k = 20000` it is `4 · 10^8` steps for one question and `2 · 10^10` for 50. The lesson of this idea: when `k` can be as large as the range, "repeat `k` times" is a quadratic method in disguise.

What would be better? The complexity boxes:

- **`O(len log len)`**: sorting. It works here.
- **`O(len)` expected**: partition once, keep one side, repeat on a shrinking range. That is the quickselect box.
- **`O(log n)` per question** would need a data structure built once over all days (a merge sort tree or a persistent tree). That is far beyond this chapter, and with `q ≤ 50` it is not needed.

### Optimal

Quickselect is partition plus "keep one side". Here is the version we use, with a **three-way** split:

```text
quickselect(b, idx):
    lo = 0, hi = len(b) - 1
    loop:
        v = b[random index in lo..hi]
        three-way pass: b[lo..lt-1] < v, b[lt..gt] == v, b[gt+1..hi] > v
        if idx < lt:   hi = lt - 1          (the answer is smaller than v)
        elif idx <= gt: return v            (idx falls on a copy of v)
        else:          lo = gt + 1          (the answer is bigger than v)

kthLargest(a, l, r, k):
    b = copy of a[l..r]
    return quickselect(b, len(b) - k)
```

Why is this correct? After the three-way pass, every item in `b[lo..lt-1]` is smaller than `v`, every item in `b[lt..gt]` equals `v`, and every item in `b[gt+1..hi]` is bigger. So in the sorted order of `b[lo..hi]`, the smaller items take exactly the first `lt − lo` places, the copies of `v` the next ones, and the bigger items the rest. If `idx` falls in the middle block, the item at `idx` in sorted order **is** `v`. If it falls before, the answer is among the smaller items, and its index stays the same because the range keeps its place in the array. If it falls after, the answer is among the bigger items. Each round shrinks `lo..hi` and keeps the answer inside: this is the loop's invariant.

> **Note:** In the in-place version the index `idx` never changes, because the kept part stays where it is in the array: we only move `lo` and `hi`. In the Python reference the kept part is copied into a **new** list, so there the index must be shifted: `idx -= len(less) + equal` when we keep the bigger part.

Let's run it by hand on the main example: `b = 40 15 90 15 60 25 70`, `idx = 5`. The pivots are random; here is one possible run, the one in the dry run below. We show the part still searched as a new list, like the Python reference does:

```text
round 1: pivot 15. smaller: none, equal: 2 (15 15), bigger: 40 90 60 25 70
         idx 5 >= 0 + 2, so keep the bigger part, idx = 5 - 2 = 3
round 2: pivot 90. smaller: 40 60 25 70, equal: 1, bigger: none
         idx 3 < 4, so keep the smaller part, idx stays 3
round 3: pivot 25. smaller: none, equal: 1, bigger: 40 60 70
         idx 3 >= 1, keep the bigger part, idx = 3 - 1 = 2
round 4: pivot 40. smaller: none, equal: 1, bigger: 60 70
         keep the bigger part, idx = 2 - 1 = 1
round 5: pivot 70. smaller: 60, equal: 1
         idx 1 is in 1 .. 1: found, the answer is 70
```

Here is the same run as the in-place code sees it. The array is never copied again; only `lo` and `hi` move, and `idx` stays 5. (The order inside the array after each pass depends on the swaps, so we show only the bounds and the blocks.)

```text
round   pivot   lo..hi   smaller   equal    bigger    idx 5 is in
1       15      0..6     0..-1     0..1     2..6      bigger: lo = 2
2       90      2..6     2..5      6..6     7..6      smaller: hi = 5
3       25      2..5     2..1      2..2     3..5      bigger: lo = 3
4       40      3..5     3..2      3..3     4..5      bigger: lo = 4
5       70      4..5     4..4      5..5     6..5      equal: return 70
```

The kept range shrinks from both ends toward index 5 and stops when a block of copies covers it. This table is the loop's whole state: two numbers. That is why quickselect needs no recursion. Quick sort has to come back for the second side, so it must remember it on the stack; quickselect throws the second side away, so there is nothing to remember.

Five rounds, and the part searched went 7, 5, 4, 3, 2. This run was a little unlucky: pivot 15 and pivot 25 were the smallest items of their parts. A better first pivot, say 60, would have kept only `90 70` at once.

The second question, days 2 to 4 with `k = 3`: `b = 15 90 15`, `idx = 3 − 3 = 0`. Suppose the pivot is 15: smaller none, equal 2, so index 0 falls among the copies of 15. Found in one round. The **three-way** split helped: the two 15s were settled together.

Now the in-place pass itself, on the third question: days 3 to 6, `b = 90 15 60 25`, `k = 1`, so `idx = 3`. Take the pivot `v = 60`:

```text
start: lt = 0, i = 0, gt = 3        90 15 60 25
b[0] = 90 > v: swap with b[3], gt = 2       25 15 60 90
b[0] = 25 < v: swap with b[lt], lt = 1, i = 1   25 15 60 90
b[1] = 15 < v: lt = 2, i = 2         25 15 60 90
b[2] = 60 == v: i = 3                25 15 60 90
i > gt: stop. smaller 0..1, equal 2..2, bigger 3..3
idx = 3 > gt = 2: lo = 3. Next round: one item, pivot 90, found.
```

**Why this example?** It shows the rule "after a swap with `b[gt]`, do not move `i`": the 25 that arrived at index 0 still had to be checked, and it turned out to be small.

**Why is it fast?** The lesson's argument: a random pivot is "good" with chance 1/2, meaning it lands in the middle half of its part, and then the kept part is at most 3/4 of the size. So the expected work is at most about `len + (3/4) len + (3/4)^2 len + ... = 4 len`, and more carefully about `2` to `3.4 · len` comparisons. For one question of 20000 days that is under `7 · 10^4` steps; for all 50 questions, about `3 · 10^6`. Sorting costs about five times more.

Let's make the "expected `O(len)`" claim concrete with the numbers of this problem. Call a pivot **good** if at least a quarter of the part is smaller than it and at least a quarter is bigger. Then whichever side we keep has at most 3/4 of the part. Half of the items are good pivots, so a random pick is good with chance 1/2, and on average we wait 2 rounds for a good pivot. Group the rounds into phases: a phase ends with a good pivot. In phase 0 the part has at most 20000 items, in phase 1 at most 15000, in phase 2 at most 11250, and so on. Each phase has about 2 rounds, and each round costs at most the size of the part. So the expected cost is at most

```text
2 * (20000 + 15000 + 11250 + 8438 + ...) = 2 * 20000 * 4 = 160000 steps
```

That is a safe upper bound; the real average is lower, about `3.4 · 20000 ≈ 68000` comparisons when `idx` is the middle, and about `2 · 20000` when it is near an end. Either way it is a small multiple of the range length, whatever the data looks like.

**Where is the danger?** Not in random data. In the shapes of data that the tests use on purpose.

The tempting wrong turn is a **fixed pivot**, the last item of the part, with the Lomuto split from the lesson. On random days it is fine. Now take a **sorted** range and ask for the smallest, `k = len`, so `idx = 0`:

```text
range 1 2 3 4 5 6, idx = 0
round 1: pivot 6 (last). 5 items smaller. 6 lands at index 5. idx 0 < 5: keep 0..4
round 2: pivot 5. 4 smaller. lands at 4. keep 0..3
round 3: pivot 4. keep 0..2
round 4: pivot 3. keep 0..1
round 5: pivot 2. keep 0..0
round 6: pivot 1, found
comparisons: 5 + 4 + 3 + 2 + 1 = 15 = 6 * 5 / 2
```

Each round removes only one item. For 20000 sorted days that is `20000 · 19999 / 2 ≈ 2 · 10^8` comparisons for **one** question, and `10^10` for 50. The time limit is one second. **Lesson: a fixed pivot turns sorted data into the worst case. Real data is often sorted, so the worst case is not rare.**

The second wrong turn is subtler: the pivot is random, but the split is **two-way** (Lomuto: `< v` to the left, everything else to the right). On random days this is perfect. Now let all 20000 days earn the same amount:

```text
range 7 7 7 7 7 7, idx = 3
round 1: pivot 7 (any choice is 7). no item is < 7, the pivot lands at index 0. keep 1..5
round 2: pivot 7. lands at 1. keep 2..5
round 3: pivot 7. lands at 2. keep 3..5
round 4: pivot 7. lands at 3: found
```

Again one item per round. Randomness cannot help, because every choice is the same value. With 20000 equal days and `idx` near the far end, that is about `2 · 10^8` steps per question again. **Lesson: a random pivot protects against bad orders, a three-way split protects against many equal values. You need both.**

With the three-way split the same equal range ends in **one** round: all six 7s go to the middle block, and any `idx` falls inside it.

The third wrong turn is the meaning of `k`. A learner calls `quickselect(b, k - 1)`. That is the `k`-th **smallest**. On the first sample's first question it prints 15 instead of 70. It passes only when the two meanings agree, such as the middle place of an odd range or a range of equal values, which is exactly why our tests include `k = 1` and `k = len`.

The fourth wrong turn is the copy. In Java, `Arrays.copyOfRange(a, from, to)` copies `a[from..to-1]`: the end is **exclusive**. Days `l..r` (1-based) are `a[l-1..r-1]` (0-based), so the call is `copyOfRange(a, l - 1, r)`. Writing `r - 1` as the end loses the last day of the range. On the question "days 4 to 5, `k = 1`" over `1 2 3 4 100` the copy is just `4`, and the code prints 4 instead of 100. For a one-day range the copy is empty and the program crashes. In C++, the same trap is `vector<long long> b(a.begin() + (l - 1), a.begin() + r)`: the end iterator also points one past the last item, so `+ r` is correct and `+ (r - 1)` is the bug. In Python, `a[l - 1:r]`.

**Lesson: every library has a convention for ranges, almost always "start included, end excluded". Write the range for one tiny case, like `l = r = 1`, and check its length is 1.**

A fifth wrong turn skips the copy to save memory: it runs the in-place quickselect directly on `a[l-1..r-1]`. The first answer is right. But the pass has reordered those days, and the next question may cover only part of that range. Its range now holds different days than the input said. On the first sample, the first question shuffles all 7 days, and the second question, days 2 to 4, would look at whatever three values ended up there. **Lesson: an algorithm that changes its input needs its own copy when the input is read again later.**

Here is a simple way to check any answer `x` by hand, useful when you test: count how many earnings in the range are **bigger** than `x` and how many are **at least** `x`. Then `x` is the `k`-th largest exactly when

```text
count(bigger than x) < k <= count(at least x)
```

For the main example, `x = 70`: one day (90) is bigger, two days (90 and 70) are at least 70, and `1 < 2 ≤ 2`. For the second sample, `x = 50` with `k = 3`: no day is bigger, three days are at least 50, and `0 < 3 ≤ 3`. This test also explains the repeats: all `k` from `count(bigger) + 1` to `count(at least)` have the same answer.

How much memory and stack? One copy of the range per question, `O(len)`. No recursion at all: the loop only moves `lo` and `hi`.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Is the copy `a[l-1..r-1]`, length `r − l + 1`? Yes: `copyOfRange(a, l - 1, r)`, `a.begin() + (l - 1)` to `a.begin() + r`, `a[l - 1:r]`.
- Is the wanted index `len − k`, between `0` and `len − 1`? For `k = 1` it is `len − 1`, the largest; for `k = len` it is 0. Yes.
- Is the pivot random inside `lo..hi`? Yes.
- After a swap with `b[gt]`, does `i` stay? Yes.
- Three cases: `idx < lt` keep the left, `idx <= gt` return `v`, else keep the right. Yes.
- Does the loop always end? Each round either returns or removes at least the pivot's block, which is never empty. Yes.

[[code-tabs]]

The Python reference copies the kept part into a new list with list comprehensions instead of swapping in place. Python runs a comprehension much faster than a loop of swaps, and the total work is still expected `O(len)`. It also uses a fixed seed, `random.Random(2024)`, so that the dry run is the same on every run; the tests were written in advance, so no test targets that seed. On a judge where other people can submit tests against your code, seed from the clock instead.

> **Note:** C++ has this built in: `nth_element(b.begin(), b.begin() + idx, b.end())` puts the right item at `idx`, with smaller or equal items before it and bigger or equal items after it, in `O(len)` on average. It is a safe choice here. Writing quickselect yourself once is how you learn what `nth_element` promises and why.

## Testing / Reflection

Let's watch the code on the first sample: every round shows the pivot, how many items are smaller, and the part that is kept.

[[visual:kth-dry-run]]

### What is the time complexity?

Each question copies its range, `O(len)`, and runs quickselect, expected `O(len)`: about 2 to 3.4 comparisons per item. The time complexity is expected **`O(len)`** per question, and expected **`O(total length)`** over all questions: about `3 · 10^6` steps for `10^6` days. The worst case is still `O(len^2)`, but only if the random pivots are bad round after round, which for 20000 items never happens in practice.

```text
method                          one question, 20000 days      50 questions
sort the range                  about 2.9 * 10^5              about 1.4 * 10^7
largest k times (k = 20000)     about 2 * 10^8                about 10^10
fixed last pivot, sorted        about 2 * 10^8                about 10^10
random pivot, two-way, equal    about 2 * 10^8                about 10^10
random pivot, three-way         about 4 * 10^4 to 7 * 10^4    about 3 * 10^6
```

### What is the space complexity?

`O(len)` for the copy of one range, reused question after question. No recursion, so `O(1)` stack.

### Interesting observations

- Quickselect is quick sort that is **allowed to stop early** and to **ignore one side**. That is the whole difference, and it turns `O(n log n)` into expected `O(n)`.
- After quickselect returns, the copy is partitioned around the answer: everything before index `idx` is smaller or equal, everything after is bigger or equal. So the `k` largest days of the range sit at the end of the copy, in no order. That is free extra information.
- The three-way split makes many repeats a **good** case: a big block of equal values ends the search as soon as `idx` falls inside it.
- The two protections answer two different attacks. A random pivot answers "bad order" (sorted, reversed). A three-way split answers "bad values" (many equal). Neither replaces the other.
- The answer is always one of the earnings in the range. Quickselect never invents a value; it only decides which existing value sits at the wanted place. That is why a wrong index gives a believable wrong answer, and why only tests with known answers catch it.
- With only 50 questions, sorting each range also passes. The quickselect version is about five times faster, and, more importantly, it is the version that scales: with 500 questions sorting would start to hurt.

### Common mistakes

- Asking for index `k − 1`: that is the `k`-th smallest.
- Copying `a[l-1..r-2]`: an exclusive end used as if it were inclusive.
- A fixed pivot (first or last item): `O(len^2)` on sorted or reversed ranges.
- A two-way split: `O(len^2)` when all values are equal, even with a random pivot.
- Moving `i` after swapping with `b[gt]`: the item that came from `gt` is never checked.
- Running quickselect on `a` itself instead of a copy: the next question sees the days shuffled.
- Removing duplicates first: repeats count as separate places.

Before trusting the fast solution, compare it with the sorting brute force on many small random tests with tiny value ranges (so repeats are common), and with `k = 1`, `k = len` and the middle `k`. This **stress test** catches the k-th smallest mistake and the copy mistake at once.

### Edge cases our tests check

One day, two days with both `k`, an earning of 0, the largest value twice, all days equal, `k` equal to the length, the middle of an odd range, the answer on the last day of the range, sorted and falling ranges, and 50 questions over 20000 days that are sorted (smallest wanted), falling (largest wanted), all equal, and made of only three values, where a fixed pivot or a two-way split runs out of time.

### Interview follow-ups

- "Now `q` is `10^5`." Copying each range is too slow. Build a structure once: a merge sort tree (each node keeps its range sorted) answers by binary search on the value, in `O(log^3 n)` per question; a persistent segment tree answers in `O(log n)`. That is a later chapter.
- "Return the `k` largest days, not just the `k`-th?" Run quickselect for index `len − k`; the last `k` items of the copy are the answer. Sort just those `k` if they must be in order.
- "The earnings arrive one by one and the question is always the `k`-th largest so far?" Keep the `k` largest in a min-heap of size `k`: the top is the answer. Heaps come later in this stage.
- "What is the median of each range?" It is the `k`-th largest with `k = ⌈len / 2⌉` (or the average of two places for an even length, if the problem says so). Same code.
- "Can you make quickselect worst-case `O(n)`?" Yes, with the "median of medians" pivot: groups of 5, the median of each, and the median of those medians found recursively. It is guaranteed linear, but its constant is large, so random pivots win in practice.

**Reflection: we needed one place of a sorted order, not all of it. A partition puts one value in its final place; keeping only the side that holds the wanted index gives expected linear time, a random pivot makes that true for every order of the data, and a three-way split makes it true for every amount of repetition.**
