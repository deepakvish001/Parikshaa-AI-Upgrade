## Problem

**There are `k` shops, and shop `j` has a sorted list of prices. A band `[lo, hi]` is good if every shop has a price inside it. Print the narrowest good band (the smallest `lo` on ties) and how many different good bands have that smallest width.**

```text
Input              Output
1                  8 10 2
3
4 3 8 14 20
3 6 9 21
4 1 10 16 22
```

The band `[8, 10]` takes 8 from shop 1, 9 from shop 2 and 10 from shop 3, so its width is 2. The band `[20, 22]` takes 20, 21 and 22, also width 2. Nothing narrower works: no price is sold by all three shops, and no band of width 1, such as `[8, 9]` or `[9, 10]`, catches all three. So the answer is `8 10`, and there are 2 narrowest bands.

## Understand The Problem

Let's not jump to code. The statement asks for three numbers, and each one has its own trap: the band, the tie rule and the count. If we understand the problem with a system first, we make fewer mistakes later.

> **Note:** In an interview, ask what "different" means before you count anything. Here two bands are different when their `lo` differ. A band reached through two equal prices is still one band. That one sentence decides a whole line of the code.

Let's break the statement into its **key parts**:

- There are `k` shops; each has **at least one** price, and its prices are **sorted** (non-decreasing, repeats allowed).
- A band `[lo, hi]` is **good** if **every** shop has a price `p` with `lo ≤ p ≤ hi`.
- We want the **smallest width** `hi − lo`.
- Among the narrowest bands, print the one with the **smallest `lo`**.
- Also print **how many** different narrowest bands exist, counted by their `lo`.
- `t` festivals, each on its own.

Let's also settle one fact the statement hints at: **a narrowest band starts and ends at real prices.** If `lo` were not a price, the band's smallest chosen price would be above `lo`, and moving `lo` up to it would give a good band that is narrower. The same holds for `hi`. So every narrowest band is `[some price, some price]`, and there are only finitely many.

Before any logic, let's write the shape of the function we will fill in:

```python
def narrowest_band(shops):
    # shops[j]: the sorted prices of shop j, at least one each
    # return: (lo, hi, count)
    #   [lo, hi] = the narrowest good band, the smallest lo on ties
    #   count    = how many different lo give that same narrowest width
    ...
```

We don't know the body yet. But we know it takes a list of sorted lists and returns three numbers.

### Questions about the input

- How many shops? **1 to `10^5`.** One shop is allowed.
- How many prices in all? **Up to `10^5`** in the whole file.
- Can a shop have one price? **Yes.** Then every good band must contain that price.
- Can prices repeat inside a shop? **Yes**, and across shops too.
- How big are the prices? **0 to `10^9`.** Differences fit in 32 bits, but we use 64-bit integers anyway to be safe in every language.

### Questions about bands

- Can the width be 0? **Yes**, when one price is sold by every shop.
- With one shop, what is the answer? Every price is a good band of width 0 by itself. So `lo = hi =` the smallest price, and the count is the number of **different** prices.
- Is the narrowest band unique? **No**, the first sample has two. That is why the tie rule and the count exist.

### Questions about the method

- Is there a natural order to look at the bands in? **Yes, by `lo`.** For each possible `lo`, there is one best `hi`: the narrowest good band that starts at `lo`.
- What is that best `hi` for a given `lo`? For every shop, take its **cheapest price at least `lo`**. The band must reach the largest of these. If some shop has no price at least `lo`, no good band starts at `lo`.
- Do we need the bands in any special order to count them? Counting by `lo` is easiest if the candidates for `lo` come in sorted order, so equal `lo` values come next to each other.

### Questions about repeated prices

- Can one shop list the same price twice? **Yes.** For the band it changes nothing: a shop either has a price inside the band or not. For the merge it means the same price can be popped more than once.
- Can two shops share a price? **Yes**, and if every shop has that price, the answer is a band of width 0.
- Does a repeated price add a band to the count? **No.** The count is over different `lo`, so `[5, 5]` reached from three copies of 5 is one band.
- Will repeats make our method slower? **No.** Every copy is one push and one pop, so the cost stays proportional to the number of prices.

### Questions about the output

- Three numbers per festival: `lo`, `hi`, and a count from 1 up to the number of different prices.
- The count is at least 1: a narrowest band always exists, because the band from the smallest to the largest price of the whole festival is good.

> **Note:** Questions are short but important; if one answer changes, the solution changes. If bands were counted by `(lo, hi)` pairs of chosen prices instead of by `lo`, the count would be a completely different number.

Now we understand the input and the output. Let's move towards a solution.

## Coming Up With The Solution

Let's look at a few small examples first.

```text
one shop: 5 5 7                    ->  5 5 2
```

**Why this example?** It is the easiest case. With one shop, each different price is a band of width 0: `[5, 5]` and `[7, 7]`. The count is 2, not 3, because the two 5s give the same band.

```text
shops: (1 4) (4 4 9)               ->  4 4 1
```

**Why this example?** Both shops sell at 4, so `[4, 4]` is good and has width 0. Nothing can beat width 0. The second shop has 4 twice, but that is still one band.

```text
shops: (1 5 9) (3 7 11)            ->  1 3 5
```

**Why this example?** Many bands tie: `[1, 3]`, `[3, 5]`, `[5, 7]`, `[7, 9]` and `[9, 11]` all have width 2. The answer prints the first one, and the count is 5. A program that keeps the last band found, or counts wrongly, fails here.

```text
shops: (50) (1 2 3 4) (96 97 98 99)  ->  4 96 1
```

**Why this example?** One shop has a single price, 50, in the middle, and another shop is far above it. The band must stretch from shop 2 to shop 3, and the best is `[4, 96]`: the largest price of shop 2 and the smallest of shop 3. A single-price shop also means the search must stop early: once we pass 50, no band can hold it.

We will use the first sample for the hand run: it has three shops of different lengths, a best band in the middle, a second best band at the very end, and a stop caused by a shop running out.

Some observations:

- A good band is decided by **one chosen price per shop**: the band is `[smallest chosen, largest chosen]`.
- For a fixed `lo`, the best choice in each shop is its **cheapest price `≥ lo`**. Any more expensive choice can only push `hi` up.
- As `lo` grows, each shop's "cheapest price `≥ lo`" **only moves forward** in its sorted list. It never goes back.
- So if we try `lo` values in increasing order, each shop needs only **one pointer** that moves forward. That smells like a merge of sorted lists.

### Brute force

The most naive idea picks one price from every shop in every possible way and measures each band. The first sample has `4 · 3 · 4 = 48` ways; with 5000 shops of 20 prices it would be `20^5000` ways, a number with more than 6000 digits. We need something smarter even for the brute force.

Let's start from index 0, as a careful person would on paper. The simplest correct idea: try every price as `lo`. For each `lo`, look into every shop and find its cheapest price `≥ lo` with a binary search. The band ends at the largest of these. Keep the narrowest band, the first one on ties, and count the ties.

```python
best = None
for lo in sorted(set(p for s in shops for p in s)):
    hi = -1
    for s in shops:
        i = bisect_left(s, lo)
        if i == len(s):
            hi = None
            break
        hi = max(hi, s[i])
    if hi is None:
        continue
    if best is None or hi - lo < best[0]:
        best = [hi - lo, lo, hi, 1]
    elif hi - lo == best[0]:
        best[3] += 1
```

Notice two things. We loop over **different** prices (`set`), so each `lo` is tried once, which makes the count right. And we try them in increasing order with a strict `<`, so the first narrowest band is kept.

Let's run it from index 0 on the first sample. The different prices are 1, 3, 6, 8, 9, 10, 14, 16, 20, 21 and 22.

```text
lo   shop 1 (3 8 14 20)  shop 2 (6 9 21)  shop 3 (1 10 16 22)   hi   width
1        3                   6                1                  6     5
3        3                   6               10                 10     7
6        8                   6               10                 10     4
8        8                   9               10                 10     2   best
9       14                   9               10                 14     5
10      14                  21               10                 21    11
14      14                  21               16                 21     7
16      20                  21               16                 21     5
20      20                  21               22                 22     2   tie
21       -                                                      stop
```

At `lo = 21`, shop 1 has no price `≥ 21`, so no good band starts there or later. The narrowest width is 2, first reached at `lo = 8`, and reached again at `lo = 20`. The answer `8 10 2` matches.

This is our `solutions/brute.py`. Its cost: up to `N` different prices as `lo`, times `k` binary searches of `O(log m)` each, so `O(N · k · log m)`. With `10^5` prices in 5000 shops of 20 prices each, that is about `10^5 · 5000 · 5 = 2.5 · 10^9` steps. Our anti tests are exactly that shape, and a C++ version of this runs out of time.

Let's look at the **complexity boxes**:

- `O(N log N)`: sorting all prices together, or a heap with one push and one pop per price.
- `O(N log k)`: a heap of size `k` with one push and one pop per price.
- `O(N · k)`: one scan of every shop per `lo`, what we have (with a log on top).

The observation "each shop's pointer only moves forward" says we should not search each shop again for every `lo`. We should **move** the pointers.

> **Note:** Don't decide yet which observation will help; look at all of them. Here two of them fit together: "try `lo` in increasing order" and "each shop's pointer only moves forward" together describe a merge.

### Optimal

Let's put a pointer in every shop, at its first price. Call the prices under the pointers the **heads**. The heads hold one price from every shop, so `[smallest head, largest head]` is always a good band.

Now, which pointer should move?

- If we move a pointer that is **not** on the smallest head, the smallest head stays, and the largest head can only grow or stay. The band cannot get narrower. Useless.
- If we move the pointer on the **smallest** head, the smallest head may grow, and the band may get narrower. That is the only move that can help.

So the rule is: **record the band `[smallest head, largest head]`, then move the pointer of the smallest head to the next price of its shop.** When that shop has no next price, **stop**.

Why is it safe to stop? The smallest head `v` belonged to a shop whose last price is `v`. Any band that starts above `v` has no price from that shop. So all remaining good bands start at `v` or lower, and those we have already seen.

Why do we see the best band for every `lo`? When the smallest head is `v` and it is popped for the first time, every shop's pointer is at its cheapest price `≥ v`. Here is why: a pointer only moved past prices that were popped as the smallest head earlier, and those were all smaller than `v` (or equal to `v`, which we will handle with the count). Every price not yet passed is a head or after a head, and every head is `≥ v`. So the largest head is exactly the best `hi` for `lo = v`, the same number the brute force found with its binary searches.

We need two things fast:

1. **The smallest head**, again and again, while heads change: a **min-heap** of `(price, shop, index)`.
2. **The largest head**: it only ever goes up (heads only move forward), so a **single variable** `cur_max`, updated on every push, is enough. No second heap is needed.

This is the lesson's **k-way merge**: the same heap of `(value, list, index)` that merges `k` sorted lists, with a running maximum on the side. The merge pops prices in increasing order, which is exactly "try `lo` in increasing order".

**Wrong turn #1: the largest head computed once.** It is tempting to compute `cur_max` from the first prices and forget it. Run it on the shops `(1 2 100)` and `(50)`. At the start the heads are 1 and 50, so `cur_max = 50`, and the band `[1, 50]` has width 49. Pop 1, push 2: band `[2, 50]`, width 48. Pop 2, push 100. Now pop 50: with a stale `cur_max` the band would be `[50, 50]`, width 0!

**But this is a wrong answer!** Shop 1's head is now 100, so the true band at `lo = 50` is `[50, 100]`, width 50. The best is `[2, 50]`, width 48. The lesson for our toolbox: **a running maximum must be updated every time something enters the set**, not once at the start.

**Wrong turn #2: keep merging after a shop runs out.** A merge of sorted lists normally goes on until **every** list is empty. Here that is wrong. Run it on shops `(1 50)` and `(2)`. Pop 1: band `[1, 2]`, width 1. Push 50. Pop 2: band `[2, 50]`, width 48, and shop 2 is now empty. If we go on, we pop 50 and record the "band" `[50, 50]` of width 0. **But this is a wrong answer!** That band has no price from shop 2. The lesson: **in a "one from each list" merge, the first list to run out ends the search.**

Now the **tie rule** and the **count**.

- The tie rule asks for the smallest `lo`. The merge tries `lo` in increasing order, so we update the best only on a **strictly** smaller width. Then the first narrowest band stays.
- The count asks for the number of different `lo` with the best width. A price can be popped several times: a 5 in shop 1 and a 5 in shop 2 are two pops with `v = 5`. The **first** of those pops sees the best `hi` for `lo = 5` (we argued above). Later pops of the same `v` see heads that have moved on, so their `hi` is the same or larger, never smaller. So we count a `v` only when its band has the best width **and** `v` is different from the last counted `lo`. Because pops come in increasing order, equal `v` are next to each other, and one variable `last` is enough.

**Wrong turn #3: counting every pop.** If we count every pop whose band has the best width, the third festival of sample 2, shops `(5 5)` and `(5)`, counts the band `[5, 5]` twice or three times: the first pop of 5 has width 0, and the next pop of 5 still has width 0. **But this is a wrong answer!** It is one band. The lesson: **when you count answers, decide what makes two answers different, and make the code compare exactly that.**

A **recap** of the method:

1. Push the first price of every shop into a min-heap as `(price, shop, 0)`; `cur_max` = the largest first price.
2. Repeat: pop the smallest `(v, j, i)`. The band `[v, cur_max]` is the best band with `lo = v`.
3. If its width is **smaller** than the best, it becomes the best, and the count restarts at 1 with `last = v`. If it is **equal** and `v ≠ last`, the count grows and `last = v`.
4. If shop `j` has no price after index `i`, stop. Otherwise push `(shops[j][i + 1], j, i + 1)` and update `cur_max`.

Here is the pseudocode:

```text
heap = {(shops[j][0], j, 0) for every shop j}
cur_max = max of the first prices
best = none, count = 0, last = none
loop:
    (v, j, i) = pop the smallest from heap
    width = cur_max - v
    if best is none or width < best:
        best = width, lo = v, hi = cur_max, count = 1, last = v
    else if width == best and v != last:
        count = count + 1, last = v
    if i + 1 == length of shop j:
        stop
    push (shops[j][i + 1], j, i + 1)
    cur_max = max(cur_max, shops[j][i + 1])
return lo, hi, count
```

Let's run it by hand on the first sample, from the start. Shops: 1 = `(3 8 14 20)`, 2 = `(6 9 21)`, 3 = `(1 10 16 22)`.

```text
heads 3, 6, 1         cur_max 6
pop 1  (shop 3)   band [1, 6]    width 5    best 5, lo 1, count 1
       push 10    cur_max 10
pop 3  (shop 1)   band [3, 10]   width 7
       push 8     cur_max 10
pop 6  (shop 2)   band [6, 10]   width 4    best 4, lo 6, count 1
       push 9     cur_max 10
pop 8  (shop 1)   band [8, 10]   width 2    best 2, lo 8, count 1
       push 14    cur_max 14
pop 9  (shop 2)   band [9, 14]   width 5
       push 21    cur_max 21
pop 10 (shop 3)   band [10, 21]  width 11
       push 16    cur_max 21
pop 14 (shop 1)   band [14, 21]  width 7
       push 20    cur_max 21
pop 16 (shop 3)   band [16, 21]  width 5
       push 22    cur_max 22
pop 20 (shop 1)   band [20, 22]  width 2    equal, new lo: count 2
       shop 1 has no price after 20: stop
answer 8 10 2
```

Every row matches a row of the brute-force table, in the same order. Look at how the best changed: width 5 at `lo = 1`, then 4 at `lo = 6`, then 2 at `lo = 8`, and later only an equal width at `lo = 20`. The pops at 9, 10, 14 and 16 gave wider bands and changed nothing; they are still needed, because the merge cannot know in advance which `lo` will win. The heap did with one pop and one push what the brute force did with three binary searches.

Let's also run the third festival of sample 2, shops `(5 5)` and `(5)`, to watch the count:

```text
heads 5, 5            cur_max 5
pop 5  (shop 1)   band [5, 5]    width 0    best 0, lo 5, count 1, last 5
       push 5     cur_max 5
pop 5  (shop 1)   band [5, 5]    width 0    equal, but v == last: not counted
       shop 1 has no price after index 1: stop
answer 5 5 1
```

And the third example, shops `(1 5 9)` and `(3 7 11)`, where five bands tie:

```text
heads 1, 3            cur_max 3
pop 1  (shop 1)   band [1, 3]    width 2    best 2, lo 1, count 1
       push 5     cur_max 5
pop 3  (shop 2)   band [3, 5]    width 2    equal, new lo: count 2
       push 7     cur_max 7
pop 5  (shop 1)   band [5, 7]    width 2    equal, new lo: count 3
       push 9     cur_max 9
pop 7  (shop 2)   band [7, 9]    width 2    equal, new lo: count 4
       push 11    cur_max 11
pop 9  (shop 1)   band [9, 11]   width 2    equal, new lo: count 5
       shop 1 has no price after 9: stop
answer 1 3 5
```

The best was set once, at the first pop, and never replaced, because every later width was equal and not smaller. That is the strict `<` at work: the first band stays the answer, and the equal ones only add to the count.

Finally the fourth example, shops `(50)`, `(1 2 3 4)` and `(96 97 98 99)`, where a single-price shop ends the search:

```text
heads 50, 1, 96       cur_max 96
pop 1  (shop 2)   band [1, 96]   width 95   best 95, lo 1, count 1
       push 2     cur_max 96
pop 2  (shop 2)   band [2, 96]   width 94   best 94, lo 2, count 1
       push 3     cur_max 96
pop 3  (shop 2)   band [3, 96]   width 93   best 93, lo 3, count 1
       push 4     cur_max 96
pop 4  (shop 2)   band [4, 96]   width 92   best 92, lo 4, count 1
       shop 2 has no price after 4: stop
answer 4 96 1
```

The merge stopped before it ever popped 50: once shop 2 is used up at 4, every band starting higher misses shop 2. The single-price shop never had to be the one that stops the search; any shop running out is enough.

Which 5 is popped first does not matter: the heap compares the shop number on equal prices, but any order gives the same answer, because the first pop of 5 always sees every head at 5.

### Why the merge never misses a band

Let's make the argument fully careful once, because the whole method rests on it. We claim: **when a price `v` is popped for the first time, every shop's pointer stands on that shop's cheapest price `≥ v`.**

Take any shop `s`. Its pointer has moved past some prices; each of those was popped earlier. The merge pops in non-decreasing order, and this is the **first** pop of `v`, so every price popped earlier is **smaller** than `v`. So every price the pointer has passed is `< v`. On the other side, the price under the pointer is in the heap, and the heap's smallest entry is `v`, so the price under the pointer is `≥ v`. Since the list is sorted, the price under the pointer is the first price `≥ v`: exactly the cheapest price `≥ v`.

So at the first pop of `v`, `cur_max` is the largest of the cheapest prices `≥ v` over all shops: the best `hi` for `lo = v`. And every good band starts at some price (we proved that at the start), and every price is popped before the merge stops, unless the merge stopped earlier because a shop ran out, in which case no good band starts at that price anyway. So every candidate `lo` is seen with its best `hi`. Nothing is missed.

### Why not just sort all the prices?

A fair question: the merge pops all prices in sorted order, so why not sort all `N` prices once and walk through them? Because for each `lo` we also need the **largest head**, and the heads depend on which shop each price came from. Sorting alone gives the order of `lo`, but not the band. The heap gives both at once: the order of `lo` (by popping) and the current head of every shop (by pushing the next price of the shop just popped). The two-pointer method below is the other way to recover the heads from a sorted list: it keeps a count per shop.

### A different route to the same answer

There is another `O(N log N)` method worth knowing, because it shows the problem from a new side. Put all prices in one list as `(price, shop)` and sort it. Now a good band is a **window** of this sorted list that contains every shop at least once. Slide two pointers: move the right end until the window holds every shop, then move the left end as far as it can while it still does. Each time, the window `[left price, right price]` is a candidate. This is the "smallest window that contains all colours" pattern, with a count per shop.

Let's run it on the first sample. The merged list, with the shop of each price:

```text
price  1  3  6  8  9  10  14  16  20  21  22
shop   3  1  2  1  2   3   1   3   1   2   3
```

The right end moves to 6 (shops 3, 1 and 2 are all in): window `[1, 6]`, width 5. The left end moves: dropping 1 loses shop 3, so it stops. Right end to 8, 9, 10 (shop 3 again): drop 1, now `[3, 10]`; drop 3 (shop 1 still has 8): `[6, 10]`, width 4; drop 6 (shop 2 still has 9): `[8, 10]`, width 2; dropping 8 would lose shop 1, so the left end stops, and so on. The windows found are the same bands as the heap found. It just reaches them by counting instead of by heads.

It is correct and just as fast. The heap version has two small advantages here: it uses `O(k)` memory instead of `O(N)` for the merged list, and it **stops early**, as soon as one shop runs out. The two-pointer version has one advantage: it needs no heap at all. In an interview, it is a strong move to mention both and say why you picked one.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Does the heap hold **one entry per shop**, as `(price, shop, index)`? Yes. Comparing the price first and the shop second keeps the order fixed on ties.
- Is `cur_max` updated **on every push**? Yes.
- Do we **stop** when the popped shop has no next price, before pushing? Yes.
- Is the best updated only on a **strictly** smaller width? Yes, so the smallest `lo` wins.
- Is the count raised only for a **new** `v` (`v != last`)? Yes.
- Do we reset the heap, `cur_max`, the best, the count and `last` for **every festival**? Yes: they live inside the function.
- In Java the comparator uses `Long.compare`, never `a[0] - b[0]`. In C and JavaScript the heap is written by hand.

[[code-tabs]]

> **Note:** Why store the index in the heap entry? Because when a price is popped, we must know where its shop's **next** price is. The tuple `(price, shop, index)` carries everything the loop needs, and the shop number also breaks ties in a fixed way, so every language pops in the same order.

> **Note:** See how short the loop is: pop, compare, maybe stop, push, update the maximum. The real work was the argument that only the smallest head should move, and the decision of what to count.

## Testing / Reflection

Let's watch the code on the first sample. Each pop tries a new `lo`; the maximum of the heads gives its best `hi`; the merge stops when shop 1 runs out.

[[visual:price-band-dry-run]]

### What is the time complexity?

Each price is pushed into the heap at most once and popped at most once. The heap never holds more than `k` entries, so each operation costs `O(log k)`. The time complexity is `O(N log k)`, where `N` is the number of prices. With `N = 10^5` and `k = 5000`, that is about `10^5 · 13 ≈ 1.3 · 10^6` heap steps, against about `2.5 · 10^9` for the binary-search brute force.

### What is the space complexity?

The heap holds `k` entries, and the shops themselves take `N`. So `O(k)` extra space beyond the input.

Two extreme shapes help to check the formula. With `k = 1` (one shop), the heap has one entry, every operation is `O(1)`, and the loop walks the shop once: `O(N)`. With `k = N` (every shop has one price), the heap is built once with all `N` prices, the first pop already finds the band `[smallest, largest]`, and the first shop runs out at once: the loop stops after one pop. The slow cases are in between, with many shops and many prices each, which is exactly the shape of our anti tests.

### Interesting observations

- The proof has a familiar shape: "any other move can only make things worse, so the greedy move is safe". The same shape showed up in this chapter's bus problem (the biggest passed pump is never a worse choice) and the certificates problem (dropping the longest course never hurts). Learn the shape, and you will recognise it in new problems.
- **Only the smallest head should move.** This one sentence turns a search over all combinations (`m[1] · m[2] · ... · m[k]` of them) into one pass. It is a greedy step with a short proof: moving any other head can only widen the band.
- The maximum of the heads **never goes down**, so it needs no heap of its own. When one side of a band only grows, a variable is enough; only the side that moves both ways needs a heap.
- The merge pops prices in increasing order, which gives us the tie rule (strict `<`) and the count (equal `v` are neighbours) for free. Choosing the order of work often makes the bookkeeping trivial.
- Stopping at the first empty shop is the difference between "merge all lists" and "pick one from each list". The same heap code serves both patterns, but the stopping rule is different.
- The count needed no extra pass. Because the merge visits `lo` values in increasing order and computes each band exactly once at its first pop, a single variable `last` was enough to skip repeats. Whenever you must count optimal answers, first ask in which order your algorithm produces candidates; a sorted order usually makes the counting a one-line change.
- The answer starts and ends at real prices. Proving small facts like this early (it took two lines) removes whole classes of doubts later, such as "what if the best `lo` is between two prices?".

### Common mistakes

- **A stale maximum.** Computing the largest head once and never updating it. The bands then look narrower than they are, and the answer can even be a band that misses a shop. Our edge test `(1 2 100) (50)` catches it.
- **Merging past an empty shop.** The first shop to run out ends the search. Our `short` tests give one shop a single price.
- **`<=` when updating the best.** That keeps the last narrowest band, not the first. Our `steps` tests are full of equal widths.
- **Counting pops instead of different `lo`.** Equal prices across shops create repeated pops. Our `dup` tests use only three different prices.
- **Counting `(lo, hi)` pairs of chosen prices.** The statement counts bands, which are identified by `lo` once the width is fixed.
- **A subtracting comparator in Java.** `a[0] - b[0]` on `long` values cast to `int` can overflow; use `Long.compare`.
- **Reading the input wrongly.** Each shop line starts with its count `m`, then the prices. Reading the count as a price shifts everything.
- **Not resetting between festivals.** The heap, `cur_max`, the best and `last` all belong to one festival.
- **Re-searching every shop for every `lo`.** Correct, but our anti tests with 5000 shops make it far too slow.

### How the tests were built

The small random tests were checked against the binary-search brute force, which is slow but simple enough to trust. Special shapes target each mistake: `dup` uses only three different prices so that repeated pops are everywhere; `steps` gives every shop an evenly spaced run so that many bands tie; `far` puts one shop far above the rest; `short` gives one shop a single price so the merge must stop early. The anti tests have 5000 shops with 20 prices each, which costs the brute force billions of steps and the heap about a million.

> **Note:** When you study a problem like this, write down the three traps (stale maximum, stop at the first empty shop, count different `lo`) on a card and look at it again in a few days. Spaced, active recall like this keeps a pattern much better than reading the solution twice in one sitting.

### Edge cases our tests check

One shop with one price, one shop with a repeated price, one shop with five different prices (five bands of width 0), two single-price shops, the widest band from 0 to `10^9`, a band of width 0 at the top price, three equal shops, five equal-width bands in a row, a single-price shop in the middle, the same price everywhere, two narrowest bands far apart, the stale-maximum trap, a band that must stretch across a gap, and up to `10^4` festivals in a file.

### Interview follow-ups

- "Print the chosen price from each shop." When the best band is found, the heads at that moment are the chosen prices; copy them out of the heap (or remember the step and replay).
- "The band must hold prices from at least `r` of the `k` shops, not all." Use the two-pointer version on the merged list, with a count of how many shops the window covers.
- "Shops get new prices over the day, and the committee asks again and again." Then the lists change; a balanced tree per shop and a smarter structure are needed, or a rebuild per question if they are rare.
- "Each shop's list is huge and arrives as a stream, one price at a time, in sorted order." The heap method still works, because it only ever needs the **next** price of the shop it just popped; it never looks back. That is a real advantage over methods that need all prices in memory at once.
- "Prices are not sorted." Sort each shop first: `O(N log N)`, and the rest is unchanged.
- "Count, for every width `w`, how many good bands of width exactly `w` exist." The merge gives the best band for each `lo`; bands with the same `lo` and a wider `hi` are also good, so the count per `w` needs more care. Say what you know and what is new.
- "Among the narrowest bands, print the cheapest one, the smallest `hi`." With a fixed width, the smallest `hi` is the smallest `lo`, so the answer does not change. Checking that a new rule changes nothing is part of the answer too.
- "There are only two shops." Then two pointers on the two sorted lists are enough; no heap at all. A good sign that you understand the method is knowing when you do not need it.

**Reflection links a new idea to an old one: the lesson's k-way merge pops sorted lists in order; add a running maximum and a stop at the first empty list, and the same heap finds the narrowest band that holds one item from every list.**
