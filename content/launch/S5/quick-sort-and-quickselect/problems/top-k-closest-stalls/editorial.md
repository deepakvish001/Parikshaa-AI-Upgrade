## Problem

**Print the `k` stalls nearest to home `h`, ordered by distance and, for equal distances, by smaller position. Find them with quickselect and sort only those `k`. Distances reach `3 · 10^9`, and the input may arrive sorted by distance or all at one spot.**

```text
Input                          Output
7 100 4                        100 95 70 130
130 70 160 100 40 95 205
```

The distances from 100 are 30, 30, 60, 0, 60, 5 and 105. The four nearest are 100 (0), 95 (5), and the two stalls 30 away, 70 and 130; the smaller position 70 goes first.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here four questions decide everything: "how are ties broken?", "how big can a distance get?", "can two stalls share a position?" and "do I need the `k` in order, or just the set?"

Let's break the statement into its **key parts**:

- Each stall has a **distance** `|p - h|` from home.
- We want the `k` stalls with the **smallest distances**.
- Ties are broken by **smaller position**. This decides both the printed order and **which** stall is chosen when several compete for the last place.
- The output is **in order**: nearest first.
- A distance can be **`3 · 10^9`**, more than a 32-bit `int` holds.
- The method should be **quickselect plus a sort of only `k` items**, and must survive inputs built against fixed pivots.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<int> closestK(const vector<int>& pos, int h, int k) {
    // build a key (distance, position) for every stall, distance in 64 bits
    // quickselect: put the k smallest keys in the first k places
    // sort only those k keys and return their positions
}
```

We don't know every line yet. But the shape already shows the plan: one select over all `n` keys, one small sort over `k` keys.

### Questions about the input

- Can a stall be at home? **Yes**, at distance 0.
- Can several stalls share a position? **Yes.** Each one is printed.
- Can home be outside the range of the stalls? **Yes**, even at the far end of the road.
- How big are the numbers? Positions and `h` from `-1.5 · 10^9` to `1.5 · 10^9`: they fit in `int`. **Their difference does not**: up to `3 · 10^9`.
- How many stalls? **Up to `7 · 10^4`**, and `k` can be anything from 1 to `n`.

### Questions about the output

- One line, `k` positions, nearest first? **Yes.**
- Is the answer unique? **Yes.** The pair (distance, position) orders the stalls completely, except stalls at the same position, which print the same number anyway.

> **Note:** A tie rule that "only affects the order" is a trap. Here it also decides **membership**. With home at 0, stalls at -3 and 3, and `k = 1`, the answer is -3 and only -3. Any method must use the full rule when it chooses, not only when it prints.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
h = 100, k = 4
stalls:  130  70  160  100  40  95  205
dist:     30  30   60    0  60   5  105
answer:  100 95 70 130
```

**Why this example?** It is the first sample. Two stalls, 70 and 130, are exactly 30 away, on both sides of home. Both are chosen, and the tie rule puts 70 first. Sorting by distance alone, with the input order kept for ties, would print 130 before 70.

```text
h = -1500000000, k = 3
stalls:  1500000000  -1499999999  0  1499999000  -1500000000
dist:    3000000000            1  1500000000  2999999000  0
answer:  -1500000000 -1499999999 0
```

**Why this example?** It is the second sample, and it is about **size**. The stall at 1500000000 is 3000000000 away. In 32-bit arithmetic, `1500000000 - (-1500000000)` wraps to `-1294967296`, and its absolute value 1294967296 looks **smaller** than 1500000000, the true distance of the stall at 0. A 32-bit solution then picks the far stall instead of 0.

```text
h = 0, k = 3
stalls:  4  4  4  -5  1
answer:  1 4 4
```

**Why this example?** Three stalls share position 4, and only two of them fit after stall 1. The `k`-th place falls **inside** a group of equal keys. The method must take exactly as many copies as needed.

We will use the first sample for the hand run.

Some observations:

- Give each stall the **key** `(distance, position)` and compare keys as pairs: first by distance, then by position. This one comparison is the whole rule of the statement, ties included. After that, "the `k` nearest" is just "the `k` smallest keys".
- We do not need all `n` keys in order. We need to know **which** `k` keys are smallest, and then the order of those `k` only.
- "Which `k` are smallest" is a **selection** question: the `k`-th smallest key is the boundary. Everything smaller is in; the boundary is in; everything bigger is out (equal keys are stalls at one position, so it does not matter which copies we take).
- Quickselect for index `k - 1` does more than find the boundary: the in-place version leaves the `k` smallest keys in places `0..k-1`. Then a sort of those `k` places finishes the job.

### Brute force

Sort all stalls by key and take the first `k`:

```python
best = sorted(pos, key=lambda p: (abs(p - h), p))[:k]
```

This is `O(n log n)`, about `1.1 · 10^6` comparisons for `7 · 10^4` stalls. With a library sort it is fast and correct, and it is our checker. So where is the problem?

It is in two places. First, it sorts `n` keys when only `k` need to be in order. When `k = 10` and `n = 10^7` (a real map application), sorting everything is a waste; selecting and then sorting 10 keys is almost free. Second, and this is what our tests attack, many learners **write the sort themselves**, and the first quick sort everyone writes takes the last element as the pivot. That version is the slow idea of this problem.

A complexity check for one input of `7 · 10^4` stalls:

```text
method                                   cost
library sort of all n keys               n log2 n         ~ 1.1 · 10^6
hand-written quick sort, last pivot      n^2 / 2 (bad)    ~ 2.45 · 10^9
quickselect + sort k (ours)              3.4n + k log k   ~ 2.4 · 10^5 + k log k
```

### Optimal

Three steps.

1. **Keys.** For every stall, `key = (|p - h|, p)`, with the subtraction done in 64 bits.
2. **Select.** Quickselect for index `k - 1` with a random pivot key and a three-way split. Afterwards every key in places `0..k-1` is at most the key in place `k - 1`, and every key after it is at least that key. So places `0..k-1` hold the `k` smallest keys, in no particular order.
3. **Sort the `k`.** Sort places `0..k-1` by key and print their positions.

In C++ a key is a `pair<long long, int>`; pairs already compare first by `.first`, then by `.second`. In Java we keep two parallel arrays, `long[] dist` and `int[] pos`, and write one small compare function. In C a `struct` with a compare function does the same.

The Python reference uses tuples, which also compare as pairs, and the list version of quickselect that returns the **boundary key**:

```python
def closest_k(pos, h, k):
    keys = []
    for p in pos:
        keys.append((abs(p - h), p))
    kth = kth_key(keys, k)
    chosen = [x for x in keys if x < kth]
    chosen += [kth] * (k - len(chosen))
    chosen.sort()
    return [p for _, p in chosen]
```

`chosen` first takes every key strictly smaller than the boundary. There are fewer than `k` of them, because the boundary is the `k`-th smallest. The rest of the `k` places are filled with copies of the boundary key itself. Copies are fine: a key equal to the boundary is a stall at the same position, and it prints the same number.

**Why is it correct?** The order on keys is exactly the order the statement asks for: smaller distance first, and for equal distance smaller position first. So the answer is the `k` smallest keys, in increasing order. Quickselect finds the `k`-th smallest key correctly (the same proof as in the last two problems: each round keeps the part that holds the wanted rank). Every key below it must be in the answer, and the answer holds exactly `k` keys, so the remaining places go to keys equal to it. Sorting those `k` keys gives the order.

Let's run it by hand on the first sample, from the first stall. `h = 100`, `k = 4`.

```text
stall 130: key (30, 130)
stall  70: key (30, 70)
stall 160: key (60, 160)
stall 100: key (0, 100)
stall  40: key (60, 40)
stall  95: key (5, 95)
stall 205: key (105, 205)
```

Now quickselect for the 4th smallest key. The pivots are the ones the Python reference draws with its fixed seed.

```text
k = 4, a = all 7 keys
  v = (30, 70):  less = (0, 100) (5, 95)  (2), same = 1
                 4 > 3                       -> right, k = 4 - 3 = 1
                 a = (30, 130) (60, 160) (60, 40) (105, 205)
  v = (60, 40):  less = (30, 130)  (1)
                 1 <= 1                      -> left, a = (30, 130)
  v = (30, 130): less = (0), same = 1
                 1 <= 1                      -> found the boundary (30, 130)
```

Look at the first round. The pivot `(30, 70)` and the key `(30, 130)` have the **same distance**, but they are different keys: `(30, 70) < (30, 130)` because 70 is smaller. So `(30, 130)` lands on the "bigger" side. That is the tie rule at work inside the selection, not only at printing time.

Then:

```text
keys smaller than (30, 130):  (30, 70) (0, 100) (5, 95)     3 keys
fill with the boundary:       (30, 130)                     k = 4 keys
sort:                         (0, 100) (5, 95) (30, 70) (30, 130)
print positions:              100 95 70 130
```

That is the expected output.

Here is the same first round done in place, the way the C++, Java, C and JavaScript references do it, with the pivot key `v = (30, 70)`. It starts with `lt = 0`, `i = 0`, `gt = 6`, and we look for index `k - 1 = 3`.

```text
(30, 130) > v: swap with place 6    gt=5
(105, 205) > v: swap with place 5   gt=4
(5, 95) < v: stays at place 0       lt=1, i=1
(30, 70) == v: i=2
(60, 160) > v: swap with place 4    gt=3
(60, 40) > v: swap with place 3     gt=2
(0, 100) < v: swap with place 1     lt=2, i=3
result: (5, 95) (0, 100) | (30, 70) | (60, 40) (60, 160) (105, 205) (30, 130)
```

The smaller part is places `0..1`, the equal part is place 2, and the bigger part is places `3..6`. Index 3 is in the bigger part, so the next round works on places `3..6` and looks for the smallest key there, which is `(30, 130)`. Note again that `(30, 130)` went to the bigger side in the very first step, even though its distance equals the pivot's: the pair comparison already applied the tie rule.

Now the third example, `h = 0`, stalls `4 4 4 -5 1`, `k = 3`. The keys are `(4, 4)` three times, `(5, -5)` and `(1, 1)`. In sorted order: `(1, 1) (4, 4) (4, 4) (4, 4) (5, -5)`. The 3rd smallest is `(4, 4)`, so that is the boundary. Keys strictly smaller than it: only `(1, 1)`. The remaining two places are filled with copies of `(4, 4)`. The output is `1 4 4`. The stall at -5 is 5 away and stays out, and one of the three stalls at 4 is left out too; since they are all at the same spot, it does not matter which one.

In the in-place version used by C++, Java, C and JavaScript, the end of the select looks different but means the same. Suppose the last round finds index `k - 1 = 3` inside the equal block `lt..gt`. Then all keys at places below `lt` are smaller than the pivot key, all keys in `lt..gt` equal it, and every key that earlier rounds pushed to the right of the range is bigger. So places `0..3` hold the four smallest keys. A sort of just those four places gives `(0, 100) (5, 95) (30, 70) (30, 130)`.

### The wrong turns

**Wrong turn 1: the tie rule only at the end.** "Sort by distance; ties don't matter much." With a stable sort by distance only, ties keep the **input** order. On the first sample the input has 130 before 70, so the output is `100 95 130 70`. Worse, with home at 0, stalls `3 -3` and `k = 1`, it prints 3 instead of -3: the wrong stall is **chosen**. **Lesson: when the statement has a tie rule, build it into the key, so the same comparison is used for choosing and for ordering.**

**Wrong turn 2: a 32-bit distance.** Positions fit in `int`, so it is natural to write `int d = abs(p - h)`. But `p - h` is computed in `int` before `abs` ever sees it. For `p = 1500000000` and `h = -1500000000` the true difference is `3000000000`; in 32 bits it becomes `3000000000 - 2^32 = -1294967296`, and `abs` gives `1294967296`. On the second sample that fake distance is smaller than 1500000000, the true distance of the stall at 0, so the far stall is printed as the third nearest. **Lesson: the size of a result is decided by the size of the inputs to the operation. Convert to 64 bits before subtracting: `(long long)p - h`, `(long) p[i] - h`.**

A related trap: some people pack a key into one 64-bit number, `dist * BIG + position`, to sort plain numbers instead of pairs. With `dist` up to `3 · 10^9` and positions needing about `3 · 10^9` values too, `BIG` must be above `3 · 10^9`, and `3 · 10^9 · 3 · 10^9 = 9 · 10^18` is right at the edge of `2^63 ≈ 9.22 · 10^18`. One step more and it overflows silently. Comparing pairs directly is safer and just as fast.

**Wrong turn 3: a hand-written quick sort with a fixed pivot.** Here is the version many people write first:

```cpp
void quickSort(vector<Key>& s, int lo, int hi) {
    if (lo >= hi) return;
    Key pivot = s[hi];
    int i = lo;
    for (int j = lo; j < hi; j++)
        if (s[j] < pivot) std::swap(s[i++], s[j]);
    std::swap(s[i], s[hi]);
    quickSort(s, lo, i - 1);
    quickSort(s, i + 1, hi);
}
```

When do the keys arrive already sorted? Whenever home is at one end of the road and the stalls are listed from near to far, which is a very natural input: a list of stalls "going east from home". Then the last key of every range is its largest, the pivot lands at `hi`, and the left call gets `n - 1` keys:

```text
quickSort(0, n-1)       n - 1 comparisons, pivot lands at n-1
  quickSort(0, n-2)     n - 2 comparisons, pivot lands at n-2
    quickSort(0, n-3)   n - 3 comparisons
      ...               one frame per key: the stack is n frames deep
```

The work is `(n - 1) + (n - 2) + ... + 1 = n(n - 1) / 2`, about `2.45 · 10^9` comparisons for `n = 7 · 10^4`, and the recursion is `7 · 10^4` frames deep. In C++ that is several seconds; in Java the same depth would also overflow the default stack. The same happens when every stall is at one spot: all keys are equal, nothing is smaller than the pivot, and each call again removes only one key. Our tests contain both inputs. **Lesson: a fixed pivot turns quick sort into a quadratic algorithm on the most ordinary inputs. Use the library sort, or a random pivot with a three-way split.**

Let's see wrong turn 3 on a tiny input: home at 0, stalls `1 2 3 4 5`, keys `(1,1) (2,2) (3,3) (4,4) (5,5)`, already sorted.

```text
quickSort(0, 4): pivot (5,5), 4 comparisons, lands at 4
  quickSort(0, 3): pivot (4,4), 3 comparisons, lands at 3
    quickSort(0, 2): pivot (3,3), 2 comparisons, lands at 2
      quickSort(0, 1): pivot (2,2), 1 comparison, lands at 1
        quickSort(0, 0): one key, returns
```

Ten comparisons, five frames deep, for five keys. Every right call `quickSort(i + 1, hi)` is empty. The lesson's trick of recursing into the **smaller** side and looping on the larger one would cut the depth to `O(log n)` even here, so the stack would be safe. But it would not cut the time: every call still removes only one key. Depth and time are two different dangers, and a fixed pivot needs both fixes; a random pivot fixes the time, and the smaller-side rule fixes the depth for sure. With a random pivot, the expected depth would be about `2 ln n` and the work about `2n ln n`.

### Choosing the k smallest: other ways

There are three classic ways to get the `k` smallest, and it is worth knowing when each one wins:

```text
method                            time                  good when
sort everything                   O(n log n)            simple, k close to n
quickselect, then sort k          O(n + k log k)        one query, any k
a heap of size k (later topic)    O(n log k)            data arrives as a stream
```

For our limits all three are fast. The first is the brute force. The second is ours. The third needs a heap, which you will meet later in this stage; it is the right tool when the stalls arrive one by one and you cannot keep them all.

In C++ the second line is two library calls: `nth_element(s.begin(), s.begin() + k - 1, s.end())` followed by `sort(s.begin(), s.begin() + k)`. There is also `partial_sort(s.begin(), s.begin() + k, s.end())`, which does both in `O(n log k)`.

> **Note:** "Do not sort all `n`" is not about speed on these tests; it is about **matching the work to the question**. The question asks for `k` items in order, so the sorting work should depend on `k`, not on `n`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the distance computed in 64 bits, with the conversion **before** the subtraction? Yes.
- Is the key the pair `(distance, position)`, compared distance first? Yes.
- Is the pivot a random key from `lo..hi`, and is the split three-way? Yes.
- Is the select for index `k - 1`, and do we sort only places `0..k-1`? Yes.
- Do equal keys (stalls at one position) work when the boundary falls inside them? Yes: the three-way split stops as soon as `k - 1` is in the equal block, and in Python we fill with copies.
- Do we print positions, not distances? Yes.
- Is `k = n` fine? Yes: the select does almost nothing useful and the final sort sorts everything.

Our C++, Java and C references use the small fixed random generator from the lesson; Python uses `random.Random(505)`, JavaScript `Math.random()`. JavaScript numbers hold `3 · 10^9` exactly, so its distances need no special care.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: every stall gets its key, quickselect finds the boundary key, and only the chosen keys are sorted.

[[visual:stalls-dry-run]]

### What is the time complexity?

Building the keys is `O(n)`. Quickselect is `O(n)` expected. Sorting the chosen keys is `O(k log k)`. The time complexity is `O(n + k log k)` expected: for `n = 7 · 10^4` and small `k`, about `3 · 10^5` steps; for `k = n` it becomes a full sort, `O(n log n)`. The worst case of quickselect is still `O(n^2)`, but with a random pivot it never happens in practice.

### What is the space complexity?

The `n` keys: `O(n)`. The in-place select needs a few variables; the final sort sorts in place.

### Interesting observations

- Distances alone are not enough as keys; positions alone are useless. The **pair** is what turns a two-part rule into one comparison. The same trick works for any "sort by A, then by B" rule.
- The boundary key is the `k`-th nearest stall. Its distance is the **radius** of the smallest circle around home that holds `k` stalls: a useful number by itself ("how far must Meena walk to reach `k` stalls?").
- For `k = 1` no select is needed at all: one pass that keeps the smallest key so far finds the nearest stall in `O(n)`, ties included.
- If `k` stalls are needed but not in order (just "which ones"), skip the final sort: `O(n)` expected.
- On the first sample the select needed 3 rounds: the first round already decided that three keys are in, and the second decided that three more are out. Most of the work of quickselect is in the first one or two rounds, when the range is still long.
- With home at an end of the road, the distance order is the position order. That is why "listed from home outwards" is the input that breaks a fixed-pivot sort: it is sorted in exactly the order the algorithm compares.
- The chosen stalls always form one **unbroken stretch** of the road around home: if a stall at distance 30 east is chosen, every stall nearer than 30 on either side is chosen too. That is why the follow-up with many homes can use two pointers on the sorted positions.
- Stalls at one spot are the extreme case of equal keys, and the three-way split handles them in one round: the whole block is equal to any pivot chosen from it.

### Common mistakes

- Sorting by distance only and leaving ties to input order.
- `abs(p - h)` in 32 bits: wraps for far stalls.
- Packing the key into one number with a multiplier that overflows.
- A Java comparator written as `(int) (dist[x] - dist[y])`: the difference of two `long` distances can pass `2^31 - 1`, and the cast wraps it, so the comparator lies. Use `Long.compare`.
- A fixed-pivot quick sort or quickselect: quadratic on keys that arrive sorted or equal, and in recursive form `n` frames deep.
- A two-way split: quadratic when many stalls share one spot.
- Sorting the whole array after the select, which throws away the point of selecting.
- Printing the keys or the distances instead of the positions.
- Selecting index `k` instead of `k - 1`.

### Testing against the brute force

The brute force sorts every key with the library sort and takes `k`, so it shares nothing with the select. Stress test with short random inputs where ties are common: home in the middle of a small range (say -10 to 10), positions mirrored around home, many repeated positions, every `k` from 1 to `n`. The tie bug shows up quickly. The 64-bit bug needs positions near both ends of the road, so include a few random tests over the full range with home near one end. The slow bug needs size: a list of `7 · 10^4` stalls sorted by distance, and one with all stalls at one spot.

### Edge cases our tests check

One stall at home and one away; a tie on both sides with `k` splitting it; every stall at home; equal stalls at the `k`-th place; `k = n`; home west of every stall and east of every stall; negative positions; distances up to `3 · 10^9` in both directions; stalls listed from near to far; all stalls at one spot; stalls on six spots only; mirrored stalls with `k` near `n`; and the largest input sizes.

### Interview follow-ups

- "Points in 2D, nearest to the origin." Use the squared distance `x^2 + y^2` as the first part of the key (64-bit, no square root needed) and do the same select.
- "Stalls arrive in a stream; keep the `k` nearest so far." A max-heap of size `k`: `O(log k)` per stall. Heaps come later in this stage.
- "Many homes, one list of stalls." Sort the stalls by position once; for each home, binary search its place and expand left and right with two pointers to collect `k` stalls: `O(log n + k)` per home.
- "Ties by larger position instead." Change only the key: use `(distance, -position)`, or a compare function that reverses the second part. Nothing else in the select or the sort changes, which is the reward for putting the whole rule into the key.
- "Print only the radius (the `k`-th smallest distance)." Quickselect on distances alone, `O(n)` expected, no sort.
- "Guarantee `O(n)`." Median of medians for the pivot, or accept expected `O(n)` with a random pivot, which is what every library does in practice.

**Reflection links a new idea to an old one: "the `k` nearest" is the `k`-th smallest from the last two problems applied to pair keys, and the only new parts are the key itself, its 64-bit distance and its tie rule, which all have to be right before the selection starts.**
