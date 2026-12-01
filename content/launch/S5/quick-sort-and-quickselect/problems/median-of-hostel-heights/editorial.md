## Problem

**For each hostel wing, find the lower median height in expected `O(n)` time with quickselect, and count the students whose height is at most `d` away from it. The sum of all `n` is up to `10^5`, and some wings are sorted, reversed or all equal.**

```text
Input                                                   Output
2                                                       1648400 4
7 30000                                                 1650000 3
1625400 1702100 1580900 1655200 1678400 1600300 1648400
6 50000
1700000 1650000 1590000 1800000 1625000 1760000
```

Wing 1 has 7 students; sorted, the 4th height is 1648400, and four students are within 30000 of it (one of them exactly 30000 away). Wing 2 has 6 students; the two middle heights are 1650000 and 1700000, the lower one is the median, and three students are within 50000.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here four questions decide everything: "which median for an even count?", "is the distance `d` inclusive?", "how many lists and how long?" and "can the input be sorted or full of equal values?"

Let's break the statement into its **key parts**:

- There are `t` independent wings. Each one is its own small problem.
- For a wing, the **lower median** is the height at sorted position `(n + 1) / 2` (rounded down), counting from 1. In 0-based terms it is **index `(n - 1) / 2`**.
- For an even `n`, that is the **smaller** of the two middle heights.
- Then we count students with **`|h - m| ≤ d`**, with `≤`: exactly `d` away counts.
- The median must be found with **quickselect**, which must stay fast on sorted, reversed and all-equal wings.

Before any logic, let's write the shape of the two functions we will fill in:

```cpp
int lowerMedian(vector<int>& a) {
    // quickselect for 0-based index (n - 1) / 2:
    // random pivot value, three-way split, keep only the side that holds the index
}

int countWithin(const vector<int>& a, int m, int d) {
    // one loop: count heights with abs(h - m) <= d
}
```

We don't know every line yet. But we already see that the problem has two separate parts: a **selection** and a **count**. The count is easy; the selection is where the danger is.

### Questions about the input

- Can `n` be 1? **Yes.** Then that student is the median, and the count is 1.
- Can `n` be even? **Yes.** Then we take the lower middle.
- Can heights repeat? **Yes**, a whole wing can be equal.
- Can `d` be 0? **Yes.** Then we count students exactly as tall as the median.
- How big are the numbers? Heights up to `3 · 10^6`, `d` up to `3 · 10^6`. A difference `h - m` is at most `3 · 10^6` in size, far inside `int`.
- How much input? **Up to `10^5` heights in total**, in up to `10^4` wings.

### Questions about the output

- One line per wing, in input order? **Yes**, two numbers: `m` and the count.
- Is the count at least 1? **Yes**: the median student is at distance 0 from himself.

> **Note:** "Sum of `n` at most `10^5`" means the total work over all wings must be about linear. A method that is `O(n)` per wing is `O(10^5)` in total; a method that is `O(n^2)` on one bad wing of `10^5` students is `10^10` and dies, no matter how small the other wings are.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 7, d = 30000
1625400 1702100 1580900 1655200 1678400 1600300 1648400
sorted: 1580900 1600300 1625400 [1648400] 1655200 1678400 1702100
m = 1648400, near: 1625400 1648400 1655200 1678400   -> 4
```

**Why this example?** It is wing 1 of the first sample: odd `n`, the median is the exact middle. The height 1678400 is **exactly** 30000 away, so it is the test of `≤` against `<`. The height 1600300 is 48100 away and does not count.

```text
n = 6, d = 50000
sorted: 1590000 1625000 [1650000] 1700000 1760000 1800000
m = 1650000 (lower middle), near: 1625000 1650000 1700000   -> 3
```

**Why this example?** It is wing 2: even `n`. The two middle heights are 1650000 and 1700000. Taking the **upper** one would print `1700000 2`. This example separates the lower median from the upper median, and again one student (1700000) is exactly `d` away.

```text
n = 5, d = 0
1700000 1650000 1650000 1720000 1650000
sorted: 1650000 1650000 [1650000] 1700000 1720000
m = 1650000, near: the three students of 1650000   -> 3
```

**Why this example?** It is from the second sample. Three equal heights sit in the middle, and `d = 0` counts exactly them. Equal values are where a careless quickselect gets slow, so we want them in our very first examples.

We will use the first sample for the hand run.

Some observations:

- The lower median is just the **`k`-th smallest** with `k = (n + 1) / 2`. So the previous problem's quickselect solves the hard part.
- Once `m` is known, the count is one pass over the wing. The order of the heights does not matter for it, so it is fine that quickselect reordered the array.
- The count does **not** need anything sorted. Students below `m - d` or above `m + d` are out, everyone else is in.
- Every wing is independent. The total work is the sum of the work per wing.

### Brute force

Sort each wing, read index `(n - 1) / 2`, and count:

```python
m = sorted(a)[(n - 1) // 2]
near = sum(1 for h in a if abs(h - m) <= d)
```

That is `O(n log n)` per wing: about `1.7 · 10^6` comparisons for one wing of `10^5`. It is fast, correct, and our checker. In a contest you could submit it. So what is this problem training?

It trains **selection in linear expected time**, and above all the two ways selection goes wrong. The statement asks for quickselect, and the tests are built to break the versions of quickselect that people usually write first. That is a very real skill: in an interview the follow-up to "find the median" is almost always "can you do it faster than sorting?", and the follow-up to quickselect is "what is its worst case, and how do you avoid it?"

A complexity check: one wing of `10^5`. Sorting costs about `n log2 n ≈ 1.7 · 10^6` comparisons. A good quickselect costs about `3.4n ≈ 3.4 · 10^5`. A bad quickselect costs about `3n^2 / 8 ≈ 3.75 · 10^9`. The first two are fine; the third is two thousand times too slow. The whole problem is about staying out of that third row.

### Optimal

Quickselect for the 0-based index `idx = (n - 1) / 2`:

1. Keep a range `a[lo..hi]` that surely contains sorted index `idx`. At first it is the whole wing.
2. Pick a **random** position in `lo..hi`; its height is the pivot value `v`.
3. **Three-way partition** `a[lo..hi]` around `v`: `a[lo..lt-1] < v`, `a[lt..gt] == v`, `a[gt+1..hi] > v`.
4. If `idx < lt`, continue in `lo..lt-1`. If `idx > gt`, continue in `gt+1..hi`. Otherwise `idx` is inside the equal block, so the answer is `v`.

Then count:

```python
def count_within(a, m, d):
    near = 0
    for h in a:
        if abs(h - m) <= d:
            near += 1
    return near
```

The Python reference does the selection with new lists, which is shorter and fast in Python:

```python
def lower_median(a):
    k = (len(a) + 1) // 2
    while True:
        v = a[rng.randrange(len(a))]
        less = [x for x in a if x < v]
        same = a.count(v)
        if k <= len(less):
            a = less
        elif k <= len(less) + same:
            return v
        else:
            k -= len(less) + same
            a = [x for x in a if x > v]
```

Here `k` is 1-based: the lower median is the `k`-th smallest with `k = (n + 1) / 2`. When we drop the `less` part and the `same` part, the target moves to the `(k - len(less) - same)`-th smallest of what remains.

**Why is it correct?** In sorted order, every height smaller than `v` comes first, then every height equal to `v`, then every bigger height. So the sorted positions split into three intervals, and the position we want lies in exactly one of them. Keeping only that part keeps the answer. The range shrinks every round by at least the equal block, which contains the pivot itself, so the loop ends.

Let's run it by hand on the first sample. The pivots below are the ones the Python reference really draws with its fixed seed. Wing 1 has `n = 7`, so `k = 4`.

```text
wing 1, k = 4, a = 1625400 1702100 1580900 1655200 1678400 1600300 1648400
  v = 1655200: less = 1625400 1580900 1600300 1648400 (4), same = 1
               4 <= 4                        -> left,  a = the 4 smaller heights
  v = 1600300: less = 1580900 (1), same = 1
               4 > 2                         -> right, k = 4 - 2 = 2, a = 1625400 1648400
  v = 1625400: less = (0), same = 1
               2 > 1                         -> right, k = 1, a = 1648400
  v = 1648400: less = (0), same = 1
               1 <= 1                        -> found m = 1648400
count: |1625400 - m| = 23000, |1702100 - m| = 53700, |1580900 - m| = 67500,
       |1655200 - m| = 6800,  |1678400 - m| = 30000, |1600300 - m| = 48100, |1648400 - m| = 0
       within 30000: 23000, 6800, 30000, 0   -> 4
```

```text
wing 2, n = 6, k = 3, a = 1700000 1650000 1590000 1800000 1625000 1760000
  v = 1700000: less = 1650000 1590000 1625000 (3), same = 1
               3 <= 3                        -> left, a = 1650000 1590000 1625000
  v = 1650000: less = 1590000 1625000 (2), same = 1
               2 < 3 <= 3                    -> found m = 1650000
count within 50000: 1650000 (0), 1625000 (25000), 1700000 (50000)   -> 3
```

The output is `1648400 4` and `1650000 3`, exactly as expected. Notice that the selection is a **chain**, not a tree: each round has one child. Drawn like the recursion trees of quick sort, it looks like this for wing 1:

```text
range of 7, pivot 1655200 lands at sorted positions 5..5
└── left: range of 4, pivot 1600300 at positions 2..2
    └── right: range of 2, pivot 1625400 at position 3
        └── right: range of 1, pivot 1648400 at position 4   <- the median
```

Quick sort would also sort the other branches at every level. Quickselect walks down one path only, and that is where the speed comes from.

The same chain can be written as a recursive function, and it helps to see its stack once. Here the range is passed as `lo`, `hi`, and the function calls itself on one side only:

```python
def select(a, lo, hi, idx):
    if lo == hi:
        return a[lo]
    lt, gt, v = partition3(a, lo, hi)   # random pivot v, three parts
    if idx < lt:
        return select(a, lo, lt - 1, idx)
    if idx > gt:
        return select(a, gt + 1, hi, idx)
    return v
```

For wing 1 with the same pivots, the frames go down like this, and each one simply passes the answer back up unchanged:

```text
select(lo=0, hi=6)   pivot 1655200 lands at index 4, idx 3 < 4: call left
  select(lo=0, hi=3)   pivot 1600300 lands at index 1, idx 3 > 1: call right
    select(lo=2, hi=3)   pivot 1625400 lands at index 2, idx 3 > 2: call right
      select(lo=3, hi=3)   one height: base case, returns 1648400
    returns 1648400
  returns 1648400
returns 1648400
```

No frame does any work after its call returns. A call whose result is returned as it is, with nothing done afterwards, is a **tail call**, and a tail call can always be turned into a loop that just changes `lo` and `hi`. That is exactly the `while True` loop of our references. With a random pivot the recursive version is about `2 log n` frames deep on average, but on an unlucky run it could reach `n / 2` frames, which is `5 · 10^4` for our largest wing: too deep for Java's default stack on most judges. The loop has no such risk.

### Why the random pivot is fast: the expected O(n)

Call a pivot **good** if it lands in the middle half of the current range, between the 25% and 75% points of its sorted order. A random pivot is good with chance at least 1/2. A good pivot throws away at least a quarter of the range, so the range is at most `3/4` of what it was.

Group the rounds into **phases**: a phase ends with a good pivot. A phase needs 2 rounds on average (a coin that comes up good half the time). In phase `j` the range has at most `(3/4)^j · n` heights, and each round of that phase costs at most that much. So the expected total work is at most

```text
2 · (n + (3/4)n + (3/4)^2 n + ...)  =  2 · 4n  =  8n
```

That is a loose bound; the real average for the middle index is about `3.4n`. Either way it is **linear**, and over all wings the expected total is `O(sum of n)`.

How unlikely is the slow case for a random pivot? Even a "bad" round removes something, and usually a lot: a pivot in the lowest quarter still throws away every height below it when the median lies above it. Quickselect is truly slow only when the pivot is one of the very few most extreme heights of its range again and again. For a range of `10^5`, the chance that a random pivot is among the 10 smallest or the 10 largest is `20 / 10^5 = 2 · 10^-4`. Needing that a hundred times in a row has probability `(2 · 10^-4)^100`, a number with more than 360 zeros after the decimal point. In practice the selection itself takes a few milliseconds on every one of our tests, the sorted, reversed, "tallest first" and all-equal wings included.

### Why a fixed pivot is slow: the anti tests

Now the slow idea, the one most learners write first. Copy quick sort's partition with the **first** element as the pivot:

```cpp
int pivot = a[lo], i = lo + 1;
for (int j = lo + 1; j <= hi; j++)
    if (a[j] < pivot) std::swap(a[i++], a[j]);
std::swap(a[lo], a[i - 1]);
int p = i - 1;   // the pivot's final place
```

On random heights it is fast. Now feed it a **sorted** wing. The first element of every range is the smallest one. Nothing is smaller, so it lands at `p = lo`, and since `idx` is in the middle, the next range is `lo + 1..hi`: **one** height fewer. The rounds cost `n`, `n - 1`, `n - 2`, ..., until `lo` reaches the middle:

```text
work  =  n + (n - 1) + ... + (n/2 + 1)   ≈   (n/2) · (3n/4)   =   3n^2 / 8
```

Let's see it on a tiny sorted wing, `10 20 30 40 50 60 70`, where the median is at index 3:

```text
range 0..6: pivot 10 (first), nothing smaller, lands at 0   -> continue in 1..6   (6 comparisons)
range 1..6: pivot 20, nothing smaller, lands at 1           -> continue in 2..6   (5 comparisons)
range 2..6: pivot 30, nothing smaller, lands at 2           -> continue in 3..6   (4 comparisons)
range 3..6: pivot 40, nothing smaller, lands at 3           -> found 40           (3 comparisons)
```

Four rounds and 18 comparisons for 7 heights, where a good pivot would need one or two rounds. Each round looks at the whole remaining range and removes only the pivot. Grow the wing to `10^5` and the same pattern gives the sum above.

For `n = 10^5` that is `3.75 · 10^9` comparisons, several seconds even in C++. Our tests contain such a wing.

Picking the **last** element instead does not help: then a reversed wing is the bad case. And a wing that is sorted except that the **tallest** student stands first beats the first-element pivot from the other side: the pivot is then always the **largest** of its range, it lands at `hi`, and the range shrinks by one from the right. Our tests contain that wing too. Any fixed rule can be beaten by an input built against it; only randomness cannot be predicted by the person who writes the tests.

The second slow idea is subtler: a **random** pivot with a **two-way** split. Lomuto sends every height equal to the pivot to the right side. If the whole wing has one height, nothing is smaller than the pivot, it lands at `lo`, and again one height leaves per round: about `3n^2 / 8` steps for the median. Randomness cannot help, because every choice is the same value. The cure is the **three-way** split, where the whole equal block leaves at once and the search ends in a single round.

Here is the work for one wing of `10^5`, the largest our tests use:

```text
method                                   sorted wing     all-equal wing    random wing
sort, then index                         1.7 · 10^6      1.7 · 10^6        1.7 · 10^6
first-element pivot, two-way             3.75 · 10^9     3.75 · 10^9       ~3.4 · 10^5
random pivot, two-way                    ~3.4 · 10^5     3.75 · 10^9       ~3.4 · 10^5
random pivot, three-way (ours)           ~3.4 · 10^5     10^5              ~3.4 · 10^5
```

Only the last row is safe in every column.

To see why the three-way split rescues equal heights, run one in-place round on the third wing of the second sample, `1700000 1650000 1650000 1720000 1650000`, with the pivot value `v = 1650000`. It starts with `lt = 0`, `i = 0`, `gt = 4`, and the median is at index `idx = 2`.

```text
a[0]=1700000 > v: swap a[0], a[4]   1650000 1650000 1650000 1720000 1700000   gt=3
a[0]=1650000 == v: i=1
a[1]=1650000 == v: i=2
a[2]=1650000 == v: i=3
a[3]=1720000 > v: swap a[3], a[3]   1650000 1650000 1650000 1720000 1700000   gt=2
```

Now `lt = 0` and `gt = 2`: the equal block is `a[0..2]`, and `idx = 2` lies inside it. The answer 1650000 is found in **one** round. A two-way split would have put the three equal heights on one side and found the median only after more rounds; on a wing of `10^5` equal heights it would need `5 · 10^4` rounds.

> **Note:** Quickselect needs no recursion. It keeps one side only, so the "recursive call" is just a change of `lo` or `hi` in a loop. A recursive version is fine too, but on a bad input it would go `n / 2` calls deep; the loop never has that problem. This is the extreme case of the lesson's "recurse into the smaller side" rule: here we recurse into one side and drop the other.

### The other wrong turns

**Wrong turn: the upper median.** "The median is `sorted[n / 2]`." For odd `n`, `n / 2` and `(n - 1) / 2` are the same index, so every odd test passes. For even `n`, `n / 2` is the upper middle. On wing 2 of the first sample it prints `1700000 2`. **Lesson: for an even count, say out loud which middle you take, and turn it into an index with a 6-element example before coding.**

**Wrong turn: `<` instead of `≤`.** "Within `d`" sounds strict to some people. The statement says a student exactly `d` away counts. With `<`, wing 1 of the first sample loses 1678400 and prints 3 instead of 4; with `d = 0` the count becomes 0, which can never be right because the median student himself is at distance 0. **Lesson: test the boundary value itself. Our tests choose `d` as the exact distance of some student in most wings.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the target index `(n - 1) / 2` (or `k = (n + 1) / 2` in 1-based form)? Yes, for both odd and even `n`.
- Is the pivot chosen at random from `lo..hi`? Yes: `lo + rnd(hi - lo + 1)`.
- Is the split three-way, and do we stop as soon as the index is inside the equal block? Yes.
- Does the count use `abs(h - m) <= d`? Yes.
- Do we count over all `n` heights, after the selection reordered them? Yes, the count does not care about order.
- Is any value too big for `int`? No: heights and `d` are at most `3 · 10^6`.
- Do we print one line per wing, with fast output? Yes.

The C++, Java and C references use the small fixed random generator from the lesson, so every run is the same. The Python reference uses `random.Random(504)`, and JavaScript `Math.random()`. In Java, `Math.abs(h - m)` on two `int` values is safe here because the difference is small.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each round keeps one side, the pivot that lands on the median ends the search, and then one pass counts the middle row.

[[visual:median-dry-run]]

### What is the time complexity?

Quickselect is `O(n)` expected per wing (at most `8n` by the phase argument, about `3.4n` in practice), and the count is `O(n)`. Over all wings the time complexity is `O(sum of n)` expected, at most about `10^6` steps here. The worst case is still `O(n^2)` if every random pivot is unlucky, but the chance of that is far smaller than the chance of a hardware fault.

### What is the space complexity?

The array of one wing: `O(n)`. The in-place selection needs only a few variables. The Python list version builds new lists, at most `O(n)` at a time.

### Interesting observations

- The median minimises the **sum of distances**: if all students had to walk to one spot on a line, the median spot makes the total walk smallest. That is why medians appear in "meeting point" problems, like the related one in this chapter.
- For an even `n`, **every** height between the two middle ones gives the same smallest total distance. The lower median is just a fixed choice, so that the answer is unique.
- The index `(n - 1) / 2` in small cases: `n = 1` gives 0, `n = 2` gives 0, `n = 3` gives 1, `n = 4` gives 1, `n = 5` gives 2, `n = 6` gives 2. Each even `n` shares its index with the odd `n` just below it, which is exactly the "lower" choice. Writing this little table before coding catches the upper-median bug for free.
- The count around the median is not the same as "students between the 25% and 75% points". It depends on the actual heights, not on positions.
- After the in-place select, the array is split around the median: everything at indexes below `(n - 1) / 2` is at most `m`, everything above is at least `m`. The count could use that, but it does not need to.
- C++ users would write `nth_element(a.begin(), a.begin() + (n - 1) / 2, a.end())`. It is introselect: quickselect that switches to a guaranteed method if it notices it is going badly. Java has no `nth_element`, which is one reason to know quickselect by heart.
- A random pivot protects against **inputs built in advance**. On judges with hacks, someone could build an input against a **fixed seed**; seeding from the clock removes that last door.

### Common mistakes

- `sorted[n / 2]`: the upper median for even `n`.
- `abs(h - m) < d`: students exactly `d` away are lost.
- A first- or last-element pivot: `3n^2 / 8` on sorted, reversed or "tallest first" wings.
- A two-way split: `3n^2 / 8` on an all-equal wing, even with a random pivot.
- Choosing the random pivot from the whole array instead of from `lo..hi`: the pivot may lie outside the range, and the partition breaks.
- Forgetting that the count must use the **original** heights of the wing. Here the reordered array has the same heights, so it is fine; a version that counts only the kept part of the last round would be wrong.
- Reading all wings into one array and selecting over everything: the wings are separate.
- Using `Scanner` in Java or unbuffered `cin` in C++ for `10^5` numbers spread over `10^4` wings: correct, but slow input can cost more than the selection itself.

### Testing against the brute force

The brute force sorts each wing and reads index `(n - 1) / 2`. Stress test with many small wings: sizes 1 to 12, heights from 1 to 20 (many ties), `d` from 0 to 5. The upper-median bug appears as soon as an even wing has two different middle heights, and the strict-distance bug as soon as some student is exactly `d` away. The slow bugs never appear on small wings; they need the large sorted, "tallest first" and all-equal wings, which is why the anti tests exist. Time those separately: a correct answer after ten seconds is still a wrong solution.

### Edge cases our tests check

One student; two equal students; two different students (the lower one is the median); `d = 0`; `d` covering everyone; students exactly `d` away; even wings whose two middles are equal and wings whose two middles are far apart; sorted, reversed, increasing-then-decreasing and "tallest first" wings; all-equal wings; wings with only four different heights; one wing of `10^5`; ten wings of `10^4`; a thousand small wings of random sizes; the largest heights and `d`.

### Interview follow-ups

- "Upper median, or the average of the two middles." Select index `n / 2` as well; for the average, select both or take the minimum of the right part after the first select.
- "Heights arrive one by one; print the median after each." Quickselect would redo `O(n)` work each time. Two heaps (a max-heap for the lower half, a min-heap for the upper half) do it in `O(log n)` per student. You will meet heaps later in this stage.
- "Guaranteed linear time." Median of medians: groups of five, recursive median of the group medians as pivot. Worst case `O(n)`, slower in practice.
- "The k students closest to the median." Compute distances to `m` and select the `k` smallest distances: that is the next problem's idea.
- "Weighted median": each student counts with a weight. Quickselect still works if each round compares the weight on each side with half of the total.

**Reflection links a new idea to an old one: the median is just the `k`-th smallest with `k = (n + 1) / 2`, and the quick sort lesson's two dangers, a predictable pivot and many equal keys, decide whether that selection costs `10^5` steps or `3.75 · 10^9`.**
