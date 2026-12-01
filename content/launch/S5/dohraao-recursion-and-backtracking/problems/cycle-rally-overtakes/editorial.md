## Problem

**Riders leave one by one, `g` seconds apart, and ride `D` km at constant paces. Count the overtakes on the road; catching someone exactly at the finish line does not count. Up to `10^5` riders.**

```text
Input        Output
4 60 10      3
200 180 195 170
```

The finish seconds are 2000, 1860, 2070 and 1880. Rider 2 passes rider 1, and rider 4 passes riders 1 and 3: 3 overtakes.

## Understand The Problem

Let's not jump to code. This is a revision problem, and the story hides its tools well. Nobody here says "sort" or "pairs". So let's read the limits first: up to **`10^5` riders**. Checking every pair is about `5 · 10^9` checks, too slow. That points to an `O(n log n)` idea. And the question "how many times does a later one get ahead of an earlier one?" is a question about **order**. Two tools from this module fit: first a small piece of **reasoning** that turns overtakes into something we can count, then **merge sort** that counts it.

> **Note:** In an interview, ask your questions before you write code. Here three questions decide everything: "can two riders pass each other twice?", "what if they arrive at the same second?" and "how big can the answer get?"

Let's break the statement into its **key parts**:

- Rider `k` (counting from 1) **starts** at second `(k − 1) · g`. Later in the list means **later start**.
- Every rider rides at a **constant pace**, `p_k` seconds per km, for the whole `D` km.
- So rider `k` **finishes** at `f_k = (k − 1) · g + D · p_k`.
- An **overtake** is a later starter passing an earlier starter **on the road**.
- Arriving at the **same second** is **not** an overtake.
- The count can be about **`5 · 10^9`**, past `2^31`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long sortCount(vector<long long>& f, int lo, int hi) {
    // one rider: no overtakes, already sorted
    // count inside the left half, count inside the right half (leap of faith)
    // merge the two sorted halves, counting the pairs across them
    // return left + right + across
}
```

We don't know every line yet. In fact we don't even know yet **why** sorting finish times has anything to do with overtakes. Let's find that out first.

### Questions about the input

- How many riders? **Up to `10^5`**, and at least 1.
- How big are the numbers? The gap `g` is **1 to 60** seconds, the road **1 to 100** km, a pace **up to 999999** seconds per km. A finish time is at most about `10^8`, which fits in 32 bits, but we keep it 64-bit to be safe.
- Can two riders have the same pace? **Yes.** Can they finish at the same second? **Yes.**

### Questions about the race

- Can two riders pass each other twice? **No.** Constant paces make straight lines, and straight lines cross at most once. So each pair adds 0 or 1 to the answer.
- Can a rider pass someone who started after him? **No.** He is ahead at that rider's start, and the same straight-line argument says he can only be passed, not pass. So every overtake belongs to exactly one pair "earlier starter, later starter".
- Does a rider who passes three others count three times? **Yes.** We count overtakes, one per pair, not riders who overtook.

### Questions about the output

- What do we print? **One number**: the overtakes.
- How big? At most one overtake per pair of riders, so at most `n · (n − 1) / 2`, which is `4999950000` for `10^5` riders. That needs **64 bits**.

> **Note:** The finish times fit in an `int`, the count does not. It is the **number of pairs**, not any single time, that grows like `n^2`. Always ask how big your counter can get.

Could we simply **simulate** the race? Step the clock one second at a time, move every rider, and count each time the order on the road changes. The last rider can finish after about `10^8` seconds, and there are `10^5` riders to move at every second: far too slow. A smarter simulation would jump from one passing moment to the next, but finding the next passing moment among `10^5` riders is itself a hard problem. The trick of this problem is that we don't need **when** or **where** riders pass, only **whether** they pass. The finish times answer that.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

First, the reasoning. Take two riders, `a` who starts earlier and `b` who starts later. Draw their distance from the start against time:

```text
distance
  D |                    a .......*            a finishes at f_a
    |               b ......*                  b finishes at f_b < f_a
    |            .      .
    |         .      .
    |      .     .
  0 +---a------b-----------------------> time
       start  start
```

Each rider's line is **straight**, because the pace is constant. When `b` starts, `a` is already ahead. Two straight lines cross **at most once**. So:

- If `b` finishes **before** `a` (`f_b < f_a`), `b` must have crossed `a`'s line somewhere before the finish: **one overtake**.
- If `b` finishes **at the same second** (`f_b = f_a`), the lines meet exactly at the finish: they arrive together, **no overtake**.
- If `b` finishes **after** `a`, `b` was behind at the start and behind at the end, and the lines never cross: **no overtake**.

We can check the picture with a little algebra too. Let rider `a` start at second `s_a` with pace `p_a`. At second `t ≥ s_a` he has ridden `(t − s_a) / p_a` km. Rider `b` starts later, `s_b > s_a`. Look at the gap in **time**: at any spot `x` km along the road, `a` passes it at second `s_a + x · p_a` and `b` at second `s_b + x · p_b`. Their difference

```text
d(x) = (s_b + x * p_b) - (s_a + x * p_a) = (s_b - s_a) + x * (p_b - p_a)
```

is a straight line in `x`. At the start, `d(0) = s_b − s_a > 0`: `b` passes the start line after `a`. At the finish, `d(D) = f_b − f_a`. A straight line that starts positive becomes negative **once**, and only if its end is negative. So `b` gets ahead of `a` before the finish exactly when `f_b < f_a`. If `f_b = f_a`, the line reaches 0 only at `x = D`, the finish line itself. This is the proof behind the picture, and it is short enough to say in an interview.

So the whole problem becomes: **count the pairs where the rider who started later finishes strictly earlier.** In the list of finish times `f_1, …, f_n`, written in start order, that is the number of pairs that are **out of order**. Overtakes are inversions, wearing a cycling jersey.

Let's look at a few examples.

```text
D = 10, g = 60, paces 200 180 195 170   ->  f = 2000 1860 2070 1880   ->  3
```

**Why this example?** It is the first sample. Rider 4 has the best pace of all, but against rider 2 he loses: he starts 120 seconds later and gains only `10 · (180 − 170) = 100` seconds on the road. So a faster pace alone does not mean an overtake.

```text
D = 2, g = 30, paces 100 85 120 100 90   ->  f = 200 200 300 290 300   ->  1
```

**Why this example?** It is the second sample, and it is full of ties. Rider 2 gains exactly the 30 seconds of the gap and meets rider 1 on the finish line. Riders 3 and 5 also finish together. Only rider 4 passes rider 3. If you count the paces instead of the finish times, you get 5.

```text
D = 100, g = 60, paces 999999 999998 ... 900000   ->  every pair   ->  4999950000
```

**Why this example?** Each rider is 1 second per km faster than the one before, so over 100 km he gains 100 seconds, more than the 60-second gap. Every later rider passes every earlier one. The answer is the largest possible, past `2^31`.

Some observations:

- An overtake depends only on the **finish times** and the **start order**. Positions on the road in between don't matter.
- The start order is the input order, so we never need to sort the riders by start.
- A pair is counted exactly when **`f_a > f_b` with `a` before `b`**. Equal finish times never count.

### Brute force

Compute every finish time, then check every pair:

```python
count = 0
for a in range(n):
    for b in range(a + 1, n):
        if f[a] > f[b]:
            count += 1
```

It is correct, and it is our judge for small tests. But for `10^5` riders it checks about `5 · 10^9` pairs. Even in C++ that took about 2.5 seconds on our machine, more than double the time limit.

How far apart are the two ideas? Here is the work for a few sizes, counting one step per pair for the double loop and about `n · log2(n)` steps for merge sort:

```text
riders n    pairs n(n-1)/2    n * log2(n)
10          45                about 33
1000        499500            about 10^4
10^5        4999950000        about 1.7 * 10^6
```

For 10 riders the double loop is even simpler and just as fast. For `10^5` riders it is about three thousand times more work. The limit `n ≤ 10^5` is the problem telling us which idea it wants.

### Optimal

Let's count the out-of-order pairs with **merge sort**, the tool of chapter 5. `sortCount(f, lo, hi)` works on riders `lo` to `hi − 1`. It returns the overtakes among them and leaves their finish times **sorted**. Trust it on each half:

- **Base case:** one rider, `hi − lo == 1`. No pair, so **0**. One number is already sorted.
- **Split:** `mid = (lo + hi) / 2`. `left = sortCount(f, lo, mid)`, `right = sortCount(f, mid, hi)`. Now each half is sorted, and the pairs **inside** each half are counted.
- **Across:** every other pair has its earlier rider in the left half and its later rider in the right half. Count those while merging.
- **Combine:** return `left + right + across`.

How do we count the pairs across while merging? Keep a pointer `i` in the left half and `j` in the right half, both sorted:

- If **`f[i] <= f[j]`**, take `f[i]`. It is not beaten by `f[j]`, nor by anything after `f[j]`, which is even bigger. On a tie, the left one goes first, so equal times are **not** counted.
- Else `f[j] < f[i]`. Take `f[j]`. It is smaller than `f[i]` **and** than every left item after `f[i]`, because the left half is sorted. So `f[j]` beats **`mid − i`** riders of the left half at once: `across += mid − i`.

```python
def sort_count(f, lo, hi):
    if hi - lo == 1:
        return 0
    mid = (lo + hi) // 2
    left = sort_count(f, lo, mid)
    right = sort_count(f, mid, hi)
    merged, i, j, cross = [], lo, mid, 0
    while i < mid and j < hi:
        if f[i] <= f[j]:
            merged.append(f[i])
            i += 1
        else:
            merged.append(f[j])
            cross += mid - i
            j += 1
    merged.extend(f[i:mid])
    merged.extend(f[j:hi])
    f[lo:hi] = merged
    return left + right + cross
```

Why is every across pair counted exactly once? Take a left rider `a` and a right rider `b` with `f_a > f_b`. During the merge, `b` is taken while `a` is still waiting in the left half, because `a` is bigger and the merge takes the smaller one first. At that moment `a` is one of the `mid − i` left riders still waiting, so the pair is counted, and only then, because `b` is taken once. And a pair with `f_a ≤ f_b` is never counted: `a` is taken before `b`, so when `b` is taken `a` is no longer waiting.

Why may we sort the halves at all, if sorting moves riders out of start order? Because the across count needs only **which half** a rider came from, not his place inside it. Every left rider started before every right rider, whatever order they are in now. The inside pairs were already counted by the deeper calls before the sorting changed anything.

Now let's draw the recursion tree of the first sample, `f = 2000 1860 2070 1880`:

```text
sortCount([2000 1860 2070 1880])
  sortCount([2000 1860])
    sortCount([2000])           base: 0
    sortCount([1860])           base: 0
    merge [2000] + [1860]       1860 < 2000: across 1   -> [1860 2000], returns 1
  sortCount([2070 1880])
    sortCount([2070])           base: 0
    sortCount([1880])           base: 0
    merge [2070] + [1880]       1880 < 2070: across 1   -> [1880 2070], returns 1
  merge [1860 2000] + [1880 2070]
    1860 <= 1880: take 1860
    2000 >  1880: take 1880, across += 1   (2000 is still waiting)
    2000 <= 2070: take 2000
    take 2070                    -> [1860 1880 2000 2070], across 1
returns 1 + 1 + 1 = 3
```

The three overtakes are found in three different places: rider 2 over rider 1 in the left half, rider 4 over rider 3 in the right half, and rider 4 over rider 1 across the halves. Here are the stack frames on the way to the first count, from the bottom frame to the top one:

```text
step 1  [sc(0,4)]                          split at 2
step 2  [sc(0,4), sc(0,2)]                 split at 1
step 3  [sc(0,4), sc(0,2), sc(0,1)]        base case: 0
step 4  [sc(0,4), sc(0,2), sc(1,2)]        base case: 0
step 5  [sc(0,4), sc(0,2)]                 merge: across 1, returns 1
step 6  [sc(0,4), sc(2,4)]                 split at 3, and so on
```

The stack is never deeper than about `log2(n) + 1` frames: 18 for `10^5` riders. Recursion depth is no worry here.

Let's hand run the second sample too, because of its ties. `f = 200 200 300 290 300`, split into `[200 200]` and `[300 290 300]`:

```text
merge [200] + [200]             200 <= 200: take left, across 0
inside [300 290 300]:
  merge [290] + [300]           290 <= 300: take left, across 0  -> [290 300]
  merge [300] + [290 300]       290 < 300: take 290, across += 1
                                300 <= 300: take left 300, across stays 1
merge [200 200] + [290 300 300] every left item is smaller: across 0
total 0 + 1 + 0 = 1
```

The two ties, at 200 and at 300, both go "take left" and add nothing. Only rider 4 (290) passing rider 3 (300) counts. The answer is 1.

One more hand run, on 8 finish times, shows how the counts spread over the levels of the tree. Take `f = 5 1 7 3 8 2 6 4`. We write, level by level, what each merge counts across its two halves:

```text
level 3 (pairs):   [5|1] 1   [7|3] 1   [8|2] 1   [6|4] 1        sum 4
level 2 (fours):   [1 5|3 7] 1   [2 8|4 6] 2                   sum 3
level 1 (eight):   [1 3 5 7|2 4 6 8]  3 + 2 + 1 = 6             sum 6
total 4 + 3 + 6 = 13
```

In the last merge, `2` beats the three left items `3 5 7` still waiting, `4` beats `5 7`, and `6` beats `7`: `3 + 2 + 1 = 6`. Count the pairs of the list by hand and you also get 13. Each pair is counted on exactly one level: the level where its two riders are split into different halves for the first time.

> **Note:** time = calls × work per call. There are about `2n` calls, and the merges on each level of the tree touch every rider once, so each level costs `O(n)`. With `log2(n)` levels, the total is `O(n log n)`: about `1.7 · 10^6` steps for `10^5` riders, against `5 · 10^9` for all pairs.

Now the wrong turns. There are four, and each one is a mistake learners really make.

**Wrong turn 1: checking every pair.** The double loop is the most natural code, and it is correct. But `n = 10^5` makes it about `5 · 10^9` checks, and it runs out of time. **Lesson: `n` up to `10^5` with a question about pairs means "count the pairs without looking at each one". Merge sort counting does exactly that.**

**Wrong turn 2: counting the paces.** It is tempting to say "a faster rider who started later overtakes", and count the pairs with `p_a > p_b`. But a faster pace has to make up the gap of `(b − a) · g` seconds over `D` km. In the first sample, rider 4 is faster than rider 2 and still does not catch him. The pace count gives 5 for the first sample and 5 for the second, instead of 3 and 1. **Lesson: turn the story into one exact number per item, here the finish second, and prove that comparing those numbers is the same as the question.**

**Wrong turn 3: counting ties.** In the merge, someone writes `f[i] < f[j]` to take the left item. Then on equal times the right item goes first and the pair is counted. The second sample shows it: it prints 3 instead of 1. **Lesson: decide on purpose which way a tie goes. "Same second is not an overtake" means equal items must go left first, `<=`.**

**Wrong turn 4: the count in 32 bits.** Every finish time fits in an `int`, and so does `mid − i`. But the sum of all the `across` values can reach `4999950000`. In Java the `int` wraps around to a wrong number with no error at all. **Lesson: a counter of pairs grows like `n^2`. For `n` around `10^5`, use `long long` / `long`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the finish time **`k · g + D · p`** with `k` counted **from 0**? Yes: rider 1 starts at second 0.
- Does the merge take the left item on **`<=`**? Yes, ties are not overtakes.
- Is **`mid − i`** added when the right item is taken? Yes, all left riders still waiting.
- Are the counts and the return type **64-bit**? Yes, `long long` / `long`.
- Do we use **one shared buffer** for merging, not a new list in every call? Yes in C++, Java, C and JavaScript.
- Is the depth safe? About 18 frames.

One practical point about the merge. The Python version builds a small new list in every merge, which is simple and fast enough. In C++, Java, C and JavaScript we allocate **one buffer of `n` numbers** before the first call and let every merge write into its part `lo..hi`, then copy back. Making a new vector in each of the `2 · 10^5` calls works too, but it spends most of its time asking for memory. The shared buffer is safe because a merge writes only to its own range, and the deeper calls on that range are already finished when it runs.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step. Look at the four base cases, then the three merges, and how the counts add up to 3.

[[visual:cycle-overtakes-dry-run]]

### What is the time complexity?

Merge sort makes about `2n` calls. On each of the `log2(n)` levels of the recursion tree the merges together touch every rider once. So the time complexity is `O(n log n)`. For `10^5` riders that is a few million steps, fast in every language. The brute force is `O(n^2)`.

### What is the space complexity?

The merge needs a buffer of `n` numbers, and the stack holds `O(log n)` frames. That is `O(n)` in all. We also keep the `n` finish times, which the input needs anyway.

### Interesting observations

- The answer is the number of **inversions** of the finish times. It is also the number of swaps of **neighbours** you would need to sort the finish times, the way bubble sort works: every swap of two neighbours fixes exactly one out-of-order pair.
- On the race, that means something nice: if you watched the riders' order on the road change, every change is one rider passing one other rider, and the total number of changes is our answer.
- If every rider has the **same pace**, the finish times rise by `g` each time, and nobody passes anybody: the answer is 0, however long the road. To pass a rider who started `m` places earlier, a rider needs a pace better by more than `m · g / D` seconds per km.
- The order of finishing alone does not give the answer. You need the order of **starting** too. Here it is the input order, which is why we compute `f` in input order and sort only inside the recursion.
- If the gap `g` were 0, everyone would start together, and pairs of riders starting at the same moment cannot "overtake". The formula would count a faster rider ahead of a slower one in the list as an overtake, which would be wrong. That is why `g ≥ 1`.
- Merge sort can also be written bottom-up, with no recursion: merge runs of length 1, then 2, then 4, and so on, adding the across counts each time. It gives the same answer. The recursive version is easier to prove with the leap of faith, and its depth of 18 frames is no risk.
- A Fenwick tree over the finish times gives the same count in `O(n log n)` too. Merge sort needs no extra structure, and it is the tool of this module.

### How to test it yourself

Use the double loop as the judge on random small races: up to 30 riders, small paces, so that overtakes and ties both happen often. Make some tests where many riders finish at the same second, because that is where the tie bug hides. Then run one race where every pair is an overtake, with `10^5` riders, and check that you print `4999950000`. If your Java solution prints a negative or a much smaller number there, your counter is an `int`.

A small stress test makes this routine. Write a generator that prints a random race, run the double loop and your merge sort on it, and compare. Repeat a thousand times with different seeds. When they differ, print the race: it is small, so you can draw the finish times and find the pair that one of them got wrong by hand.

### Common mistakes

- The double loop over all pairs.
- Counting by pace instead of by finish time.
- `<` instead of `<=` in the merge, so ties are counted.
- An `int` counter.
- Starting the first rider at second `g` instead of 0. It shifts every time by the same amount, so the answer does not change, but it is a sign of a 1-indexing slip that can hurt elsewhere.

### Edge cases our tests check

One rider (answer 0); two riders in both orders and tied; riders who finish exactly together, one pair and many; a fast rider who still cannot close the gap; every pair an overtake with `10^5` riders, answer `4999950000`; nobody overtaking (finish times rising), answer 0; and random races of `10^5` riders with all kinds of paces.

### Interview follow-ups

- "For each rider, how many riders did he pass?" Count for each right item the `mid − i` it adds, and keep it with the rider's number while sorting.
- "Count only overtakes where the passing rider gains more than `t` seconds." That is pairs with `f_a − f_b > t`: during each merge, move a second pointer to count them before merging, as in the chapter 5 problem on pairs with a gap.
- "Which overtake happened first?" Now the moment matters, not just whether. Each pair that overtakes passes at the spot where `d(x) = 0`, so its time can be computed exactly as a fraction. But there can be billions of pairs, so listing them all is out; for the first one, think about which riders can possibly be involved, such as neighbours in the current order on the road.
- "What is the smallest gap `g` for which nobody overtakes?" Nobody overtakes when the finish times never fall along the list: `k · g + D · p_k` must not decrease. That gives one condition per neighbour, `g ≥ D · (p_k − p_(k+1))`, so the answer is the largest of those values, or 1 if all are smaller. No sorting is needed at all.
- "Riders may also start at the same second." Then pairs that start together are never overtakes: sort by start time, and within equal starts by finish time, before counting.

**Reflection: when a story asks how many times something gets ahead of something else, find one number per item whose order tells the whole story, prove it, and then count the out-of-order pairs with merge sort. Decide the ties on purpose, and size the counter for `n^2`.**
