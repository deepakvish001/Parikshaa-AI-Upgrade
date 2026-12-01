## Problem

**Sort up to `10^5` sheet numbers with your own quick sort. The bundles are already sorted, reversed, rising then falling, all equal, or made of two or three values: exactly the inputs that break a careless quick sort.**

```text
Input          Output
6              1 1 4 5 5 9
5 1 4 1 5 9
```

Nothing surprising in the output. The whole problem is in the hidden tests, and in understanding why a quick sort that is correct on paper runs out of time on them.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a teaching problem. Sorting is easy, and the library sort passes every test. We ask for your own quick sort because the anti tests let you **feel** the difference between "correct" and "correct and safe". Every wrong solution below sorts correctly; each one just takes `5 · 10^9` steps on the wrong bundle.

Let's break the statement into its **key parts**:

- We print the numbers in **rising order**, all of them, repeats included.
- `n` goes up to **`10^5`**, so `O(n^2)` (about `5 · 10^9` steps) is far too slow, and `O(n log n)` (about `2 · 10^6`) is easy.
- The bundles have **shapes**: sorted, reversed, rising then falling, all equal, two or three values.
- We write `partition3` (a three-way split) and `quickSort3` (random pivot, smaller side first).

Before any logic, let's write the shape of the functions we will fill in:

```cpp
pair<int, int> partition3(vector<long long>& a, int lo, int hi, long long v) {
    // rearrange a[lo..hi] into  < v | == v | > v
    // return {lt, gt}: the first and last index of the == v block
}

void quickSort3(vector<long long>& a, int lo, int hi) {
    // pick v at random, partition3, sort the two outer blocks
}
```

We don't know every line yet. But the shape already holds the two defences: the pivot is chosen **inside** `quickSort3` (so we can make it random), and `partition3` returns a **block**, not a single place (so equal items are finished together).

### Questions about the input

- Can numbers repeat? **Yes**, a whole bundle can be one number.
- Can the bundle be sorted already? **Yes**, and reversed, and rising then falling.
- How big is a number? **Up to `10^9`**: fits in a 32-bit `int`.
- How many numbers? **Up to `10^5`.**

### Questions about the method

- Is any correct sort accepted? **Yes**, the output is just the sorted list. But a quick sort with a fixed pivot or a two-way split will run out of time.
- Is recursion allowed? **Yes**, but its depth must stay small. A bad quick sort can be `10^5` calls deep.
- Is the library sort allowed? **Yes.** We say so honestly. But write your own here at least once: you learn what the library protects you from.

### Questions about the output

- One line, `n` numbers, spaces between them.
- How large is it? For `10^5` numbers of 6 digits, about 700 KB: build the line in a buffer and print it once.

> **Note:** "Correct" is about the output. "Fast" is about the **worst** input, not the average one. A judge chooses its inputs, and the cheapest attack on quick sort is the most common data of all: data that is already in order.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first, with the naive quick sort from the lesson: the **first** item is the pivot, Lomuto split (`< pivot` goes left).

```text
quickSortFirst on 1 2 3 4 5 6
call (0..5): pivot 1, 5 comparisons, nothing is smaller, pivot stays at 0
  call (0..-1): empty
  call (1..5): pivot 2, 4 comparisons, lands at 1
    call (2..5): pivot 3, 3 comparisons
      call (3..5): pivot 4, 2 comparisons
        call (4..5): pivot 5, 1 comparison
          call (5..5): one item
comparisons: 5 + 4 + 3 + 2 + 1 = 15 = 6 * 5 / 2, depth 6
```

**Why this example?** A sorted bundle is the **worst** case for a first-item pivot. The pivot is always the smallest item of its range, so one side is always empty and the other side is only one item shorter. The recursion tree is a straight line.

```text
random pivot, two-way split, on 4 4 4 4 4
call (0..4): pivot 4, nothing is < 4, pivot lands at 0
  call (1..4): pivot 4, lands at 1
    call (2..4): pivot 4, lands at 2
      call (3..4): pivot 4, lands at 3
comparisons: 4 + 3 + 2 + 1 = 10 = 5 * 4 / 2
```

**Why this example?** A random pivot cannot help when **every** choice is the same value. A two-way split sends all equal items to one side, so the straight line comes back.

```text
middle pivot, two-way split, on 1 3 5 7 9 8 6 4 2
call (0..8): the middle item is a[4] = 9, the largest
             all 8 other items are < 9: the right side is empty
```

**Why this example?** A middle pivot is perfect on sorted and reversed bundles, because the middle of a sorted range is its median. But a bundle that rises and then falls has its **largest** item in the middle. The first split is as bad as possible, and on `10^5` sheets we measured that it keeps happening: about `2.5 · 10^9` comparisons and 49921 calls deep.

Now let's take the first sample, `5 1 4 1 5 9`, and sort it the safe way. Starting from index 0, say the random pivot is 4. The three-way split gives:

```text
smaller: 1 1      equal: 4      bigger: 5 5 9
```

The 4 is now in its final place. Sort `1 1`: say the pivot is 1; both items are equal, the two outer parts are empty, done. Sort `5 5 9`: say the pivot is 5; the two 5s are equal and final, the smaller part is empty, and `9` alone is sorted. Result: `1 1 4 5 5 9`.

Some observations:

- **One split costs one pass over its range.** The total cost is (passes per level) times (number of levels). Everything depends on how many levels there are.
- **A split that leaves an empty side wastes a level.** If that happens every time, there are `n` levels: `O(n^2)` time and `n` frames of stack.
- **A fixed pivot rule is a fixed target.** For first, last and middle there are common inputs that make every split bad.
- **Equal items need their own block.** Otherwise no pivot choice can save us.

### Brute force

The simplest correct sort to check by eye is insertion sort: take each sheet and slide it left past the bigger ones.

```python
for i in range(1, n):
    x = a[i]
    j = i - 1
    while j >= 0 and a[j] > x:
        a[j + 1] = a[j]
        j -= 1
    a[j + 1] = x
```

It is correct and short. On a reversed bundle each sheet slides all the way to the front, so it makes `n(n − 1) / 2` moves: about `5 · 10^9` for `10^5` sheets. Funny detail: on a sorted bundle it is the **fastest** sort there is, one comparison per sheet. Every sort has a favourite input and a worst input. We keep insertion sort as the referee for small tests.

What would be better? The complexity boxes:

- **`O(n log n)`**: merge sort (always), heap sort (later this stage), quick sort (expected, with a random pivot).
- **`O(n)`**: counting sort, only if the numbers were small. Here they go up to `10^9`.
- **`O(n^2)`**: insertion sort, and every quick sort whose splits can be made bad on purpose.

### Optimal

A safe quick sort needs three things. Each one answers one attack.

**1. A random pivot answers bad orders.** Pick the pivot index uniformly from `lo..hi`. Now there is no bad input: sorted, reversed and rising-then-falling bundles all cost the same as a random one, on average. The lesson's argument: half of the items are "good" pivots (between the 25% and 75% places), a good pivot cuts the range to at most 3/4, so every item takes part in `O(log n)` splits on average. We counted about `2 · 10^6` comparisons on `10^5` sheets for every shape.

Why exactly about `2 · 10^6`? There is a neat way to count. Name the items by their sorted order, `x1 < x2 < ... < xn` (say all different for now). Two items `xi` and `xj` with `i < j` are compared at most once, and only if one of them is the pivot while both are still in the same range. They stay together until the first pivot is chosen from the block `xi, x(i+1), ..., xj`. If that first pivot is `xi` or `xj`, they are compared; if it is anything in between, they are split apart and never meet. With a random pivot, each of the `j − i + 1` items of the block is equally likely to be first, so

```text
chance that xi and xj are compared = 2 / (j - i + 1)
```

Add this over all pairs. Neighbours (`j = i + 1`) are compared for sure, far apart items almost never. The sum is about `2 n ln n ≈ 1.39 n log2 n`: for `n = 10^5` that is about `2.3 · 10^6`, close to what we measured. Notice what the argument needs: only that the pivot is chosen at random **inside the current range**. The order of the input never appears in it. That is the precise meaning of "no bad input".

**2. A three-way split answers many equal values.** Partition into `< v`, `== v`, `> v` with three pointers. This rule is true before every step:

```text
a[lo..lt-1] < v     a[lt..i-1] == v     a[i..gt] not seen yet     a[gt+1..hi] > v
```

Look at `a[i]`:

- smaller than `v`: swap it with `a[lt]`, move `lt` and `i` on (the small zone grows, the equal zone shifts right by one);
- bigger than `v`: swap it with `a[gt]`, move `gt` back, and **do not** move `i`, because the item that came from `gt` has not been seen;
- equal to `v`: move `i` on.

When `i` passes `gt`, the equal block `a[lt..gt]` is in its final place, and we only sort `a[lo..lt-1]` and `a[gt+1..hi]`. On an all-equal bundle the first pass puts **everything** in the equal block: `10^5` comparisons, and the sort is over.

**3. Recursing into the smaller side answers the stack.** After the split, call `quickSort3` on the **smaller** of the two outer blocks, and handle the bigger one with the loop by moving `lo` or `hi`. A recursive call always gets at most half of its parent's range, so the depth is at most `log2(10^5) ≈ 17`, even if the random pivots are unlucky. The bigger block never costs a frame.

Pseudocode:

```text
partition3(a, lo, hi, v):
    lt = lo, i = lo, gt = hi
    while i <= gt:
        if a[i] < v:   swap a[lt], a[i];  lt++, i++
        elif a[i] > v: swap a[i], a[gt];  gt--
        else:          i++
    return (lt, gt)

quickSort3(a, lo, hi):
    loop:
        if lo >= hi: return
        v = a[random index in lo..hi]
        (lt, gt) = partition3(a, lo, hi, v)
        if lt - lo < hi - gt:  quickSort3(a, lo, lt - 1);  lo = gt + 1
        else:                  quickSort3(a, gt + 1, hi);  hi = lt - 1
```

Before the passes themselves, see what a random pivot does to the sorted bundle that killed the first-item pivot. Take `1 2 3 4 5 6 7 8`. Say the random picks are 5, then 2, then 7, then 3 (any other picks give a similar picture):

```text
quickSort3(0..7)  pivot 5: smaller 1 2 3 4 (0..3), bigger 6 7 8 (5..7)
  smaller side is 5..7: recurse
  quickSort3(5..7)  pivot 7: smaller 6, bigger 8: both sides have one item, done
  loop on 0..3: pivot 2: smaller 1 (0..0), bigger 3 4 (2..3)
    smaller side is 0..0: one item, returns
  loop on 2..3: pivot 3: bigger 4 alone, done
comparisons: 8 + 3 + 4 + 2 = 17, deepest stack: 3 frames
```

Compare with 28 comparisons and 8 frames for the first-item pivot on the same bundle. The bundle did not change; only the pivot rule did. On 8 items the gap is small, on `10^5` items it is `2 · 10^6` against `5 · 10^9`.

Let's run `partition3` by hand on the second sample, `3 3 1 3 2 3 3`, with `v = 3`, starting from index 0:

```text
start: lt = 0, i = 0, gt = 6        3 3 1 3 2 3 3
a[0] = 3 == v: i = 1                3 3 1 3 2 3 3
a[1] = 3 == v: i = 2                3 3 1 3 2 3 3
a[2] = 1 <  v: swap a[0], a[2]; lt = 1, i = 3     1 3 3 3 2 3 3
a[3] = 3 == v: i = 4                1 3 3 3 2 3 3
a[4] = 2 <  v: swap a[1], a[4]; lt = 2, i = 5     1 2 3 3 3 3 3
a[5] = 3 == v: i = 6                1 2 3 3 3 3 3
a[6] = 3 == v: i = 7                1 2 3 3 3 3 3
i > gt: stop. smaller 0..1, equal 2..6, bigger 7..6 (empty)
```

Five 3s were finished in one pass. Only `1 2` is left: one more split. Now compare with a two-way split on the same bundle: every 3 would need its own call.

And here are the frames of the whole sort, the calls going down and coming back:

```text
quickSort3(0..6)   pivot 3: smaller 0..1 (2 items), equal 2..6, bigger 7..6 (0 items)
  the bigger block is the smaller side: quickSort3(7..6) returns at once
  loop: hi = lt - 1 = 1, the range 0..1 holds 1 2
  pivot 2 (say): smaller 0..0 (1 item), equal 1..1, bigger 2..1 (0 items)
  the bigger block is the smaller side again: quickSort3(2..1) returns at once
  loop: hi = 0, the range 0..0 has one item: return
```

The stack never held more than two frames. The real work was two passes: 7 comparisons, then 2.

Now count the attacks exactly. Here are our measurements on `10^5` sheets, comparisons and maximum recursion depth:

```text
bundle      first pivot          middle, two-way      random, two-way      random, three-way
random      2.0 * 10^6, 36       2.0 * 10^6, 41       2.1 * 10^6, 43       2.1 * 10^6, 12
sorted      4999950000, 99999    1.5 * 10^6, 18       2.0 * 10^6, 37       2.0 * 10^6, 12
reversed    4.9 * 10^9, 97427    1.5 * 10^6, 22       2.0 * 10^6, 41       2.2 * 10^6, 11
organ       4.1 * 10^8, 16249    2.5 * 10^9, 49921    2.0 * 10^6, 45       2.3 * 10^6, 11
all equal   4999950000, 99999    4999950000, 99999    4999950000, 99999    100000, 2
two values  2.5 * 10^9, 50000    2.5 * 10^9, 50000    2.5 * 10^9, 50000    150000, 2
```

(The three-way column counts the recursion frames of the smaller side only; the others recurse on both sides.)

Read the table column by column, because each column is a wrong turn a learner really takes.

**The first pivot.** It is fine on random sheets and dies on sorted, reversed and equal bundles: `4999950000` comparisons, which is `n(n − 1) / 2` for `n = 10^5`, and 99999 nested calls. In C++ each frame is small, so the stack may just hold, but `5 · 10^9` comparisons take several seconds. In Java the default stack of other judges overflows long before. Our C++ wrong solution gets either verdict, so it is marked FAIL. **Lesson: "the first item" is the most predictable pivot there is, and sorted data is the most common data there is.**

**The middle pivot.** A popular fix, and it does fix sorted and reversed bundles (1.5 million comparisons). But it is still a fixed rule. On an organ-pipe bundle the middle is the maximum, and on all-equal or two-valued bundles the split is two-way. Our Java wrong solution runs out of time on organ and on all-equal sheets. **Lesson: a fixed rule moves the bad input somewhere else; it does not remove it.**

Here is the two-values case by hand, so you can see the peeling. Take `1 2 1 2 1 2` with a random pivot and a Lomuto split (`< pivot` goes left):

```text
call (0..5): pivot 2 (say). smaller: the three 1s. 2 lands at index 3
  call (0..2): 1 1 1, every pivot is 1, it lands at lo: peel, peel, done
  call (4..5): 2 2, pivot 2 lands at 4: peel, done
```

Once a range holds only one value, the two-way split can do nothing but peel one item per call. With `5 · 10^4` copies of each value, that is two triangles of about `1.25 · 10^9` comparisons each.

**The random pivot with a two-way split.** This one survives every **order**: the sorted, reversed and organ rows are all near `2 · 10^6`. And then the all-equal row: `4999950000` again. Each call puts the pivot at `lo` because nothing is smaller, and peels off one item. With two values in turn it is half as bad, still `2.5 · 10^9`. Our Python wrong solution gets TLE on those bundles (and on a large "three values" bundle). **Lesson: randomness defends against bad orders, not against bad values.**

**The random pivot with a three-way split.** Every row is near `2 · 10^6` or less, and the depth stays at 12. All-equal is the **best** case now: one pass.

> **Note:** The C++ `std::sort` is an introsort: quick sort that switches to heap sort if the recursion gets too deep, so its worst case is `O(n log n)`. Java's `Arrays.sort(int[])` is a dual-pivot quick sort with protections that make the common shapes fast, but special inputs built against it exist; sorting an `Integer[]` (a merge-based sort) or shuffling first avoids them. Python's `sorted` is a merge-based sort and has no bad input.

Why does the depth matter on its own, even before time runs out? Each call keeps a frame on the stack: its arguments, its local variables and the place to return to. A naive quick sort on `10^5` sorted sheets keeps 99999 frames at once. In C++ the usual stack is 8 MB, and a small frame of about 48 bytes fits about `1.7 · 10^5` times, so it may survive. In Java the default stack on many judges overflows after about `10^4` frames, so the program crashes with `StackOverflowError` long before it would run out of time. The fix "give Java a bigger stack" (running the work in `new Thread(null, task, "main", 1 << 27)`) only hides the problem: the sort is still quadratic. The real fix is to make the depth small, and recursing into the smaller side guarantees it.

How would you build these anti tests yourself? Think like the attacker. Write down your pivot rule, then ask: "which input makes the pivot the smallest or largest item of its range, every time?" For "first item" the answer is any sorted input. For "middle item" put the largest item in the middle, again and again: the organ pipe does that for the first split, and the splits after it stay poor. For any two-way split the answer is "few values", whatever the pivot rule. Then generate those shapes at the largest `n`, time your code, and keep the shapes that hurt. That is how our `gen.py` modes were chosen.

How deep is our recursion? With the smaller side first, at most about 17 frames for `10^5` items, and in practice 11 or 12. The Python reference does not sort in place; it builds `less`, `equal` and `more` lists with comprehensions and returns `quick_sort3(less) + equal + quick_sort3(more)`. Its depth is about 40 for `10^5` random items, and 2 for all-equal ones.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Is the pivot a **value** taken from a random index in `lo..hi`? Yes. (We compare against the value, so it does not matter that the item moves during the pass.)
- In `partition3`, after a swap with `a[gt]`, does `i` stay? Yes.
- Does the loop end with `i > gt`, not `i >= gt`? Yes: the item at `gt` itself must be checked.
- Is the equal block excluded from both recursive ranges? Yes: `lo..lt-1` and `gt+1..hi`.
- Does the recursion go to the **smaller** outer block? Yes, compare `lt − lo` with `hi − gt`.
- Is the output built in a buffer and printed once? Yes.

[[code-tabs]]

Look at how little the safe version adds to the naive one: one random index, one more pointer in the pass, and one comparison to choose the side for recursion.

> **Note:** The Python reference uses a fixed seed, `random.Random(7)`, so that the dry run shows the same pivots on every run. The tests were written in advance, so no test targets that seed. On a judge where other people can build tests against your submitted code, seed from the clock: a fixed seed is a fixed rule again.

## Testing / Reflection

Let's watch the code on the first sample: every call shows its pivot and the three parts, and the calls on 0 or 1 items return at once.

[[visual:quick-sort3-dry-run]]

### What is the time complexity?

With a random pivot and a three-way split, the expected time complexity is **`O(n log n)`** for every input: about `2 · 10^6` comparisons for `10^5` sheets. Many equal values only make it faster: with `d` different values it is `O(n log d)`, and `O(n)` when all are equal. The worst case is still `O(n^2)`, but only through a long run of unlucky random picks, which for `10^5` items you will never see.

```text
n          n(n - 1) / 2 (bad pivot)     about 1.4 n log2 n (random, three-way)
1000       499500                        about 14000
70000      about 2.45 * 10^9             about 1.6 * 10^6
100000     about 5 * 10^9                about 2.3 * 10^6
```

### What is the space complexity?

The sort is in place in C++, Java, C and JavaScript: `O(1)` extra memory plus `O(log n)` stack frames, at most about 17. The Python version builds new lists, `O(n)` per level of recursion in total.

### Interesting observations

- Every wrong solution in this problem is **correct**. The bug is only in the running time, and only on some inputs. Such a bug never shows up on small hand tests; only the anti tests show it.
- The bad inputs are not exotic: sorted data (a hall's bundle), reversed data (a bundle upside down), organ pipes (two halls back to back), equal values (a re-check bundle). Real data is full of order.
- Randomness moves the risk from the **input** to the **coin flips**. A judge can choose a bad input; it cannot choose your random numbers.
- The three-way split turns the worst case of the two-way split, all equal, into its best case.
- Recursing into the smaller side does not make the sort faster. It makes the stack small for **any** pivots. Speed and depth are separate problems with separate fixes.
- The same three defences protect quickselect. Quickselect follows only one side, so its bad inputs are the same shapes, and its fixes are the same: a random pivot, a three-way split, and a loop instead of recursion.
- Insertion sort is the fastest sort on a sorted bundle and the slowest on a reversed one. No sort is best on every input; a good one has no input that is terrible.

### Common mistakes

- A fixed pivot: first, last or middle. Each has a common input that makes it `O(n^2)`.
- A random pivot with a two-way split: `O(n^2)` on equal or two-valued bundles.
- Moving `i` after the swap with `a[gt]`: the item from `gt` is never checked, and the result is not sorted.
- Looping while `i < gt` instead of `i <= gt`: the last unseen item is skipped.
- Recursing into both sides: the expected depth is fine, but an unlucky run can go deep; with the smaller side first, it cannot.
- Printing number by number with a slow print: `10^5` separate prints can cost more than the sort.

Before trusting your sort, run it on the anti shapes yourself: `1 2 3 ... n`, `n ... 2 1`, the organ pipe, all equal, and two values in turn, with `n = 10^5`, and time it. Then compare its output with the library sort on many random small bundles. This **stress test** is exactly what the hidden tests do.

### Edge cases our tests check

One sheet, two sheets swapped, two equal sheets, the numbers 0 and `10^9`, small sorted, reversed, organ-pipe, all-equal and two-valued bundles, and `10^5` sheets that are sorted, reversed, rising then falling, all equal, two values in turn, nearly sorted, made of a repeated rising run, and made of three values. On the big ones each wrong solution runs out of time.

### Interview follow-ups

- "Can you make quick sort's worst case `O(n log n)`?" Yes: introsort. Count the depth, and if it passes about `2 log2 n`, switch that range to heap sort. Or pick the pivot by "median of medians", which is guaranteed but slow in practice.
- "Why not always use merge sort?" Merge sort is always `O(n log n)` but needs `O(n)` extra memory. Quick sort sorts in place and is usually faster on arrays because it reads memory in order.
- "Is quick sort stable?" No. Swapping across the range can change the order of equal items. When equal keys carry different data (a mark sheet with names), use a stable sort.
- "How would you attack a quick sort with a 'median of three' pivot?" Build the input backwards: decide which items the rule will pick at each step and place them so that each pick is the second smallest. Known constructions exist; that is why a fixed rule is never fully safe.
- "Your data is nearly sorted, with a few items out of place. What is fastest?" Insertion sort: it costs about `n` plus the number of out-of-order pairs, so a handful of swaps cost almost nothing. Real libraries (Python's `sorted`, Java's object sort) look for sorted runs for exactly this reason. Our `nearly` test is such a bundle; the random three-way quick sort handles it in the usual `2 · 10^6` comparisons.
- "Shuffle once, or pick a random pivot each time?" Both give the same expected `O(n log n)`. Shuffling once lets you keep a simple pivot rule in the sort itself.

**Reflection: a quick sort is only as safe as its worst input. A random pivot removes bad orders, a three-way split removes bad values, and recursing into the smaller side keeps the stack small whatever happens. The anti tests are there so you feel each of the three, one failure at a time.**
