## Problem

**Bookings `l r` of whole seconds arrive 1 at a time. Bookings that share a second or touch (one ends at `r`, the next starts at `r + 1`) form 1 busy block. After each booking, print the number of blocks and the total number of booked seconds.**

```
Input:
5
1 3
10 12
5 8
4 4
9 9

Output:
1 3
2 6
3 10
2 11
1 12
```

The first 3 bookings leave the free seconds 4 and 9, so they are 3 separate blocks with 3 + 3 + 4 = 10 seconds. Then the booking `4 4` fills second 4. It touches `1 3` on the left and `5 8` on the right, so all 3 become 1 block, from 1 to 8. Finally `9 9` fills the last gap, and everything is 1 block of 12 seconds. Notice that 1 small booking can join 2 or more blocks at once.

## Understand The Problem

Let's not jump to code. First let's be sure what is counted.

Break the statement into parts:

- **A booking is a range of whole seconds**, `l` to `r` with both ends included. The booking `4 4` holds exactly 1 second. The booking `1 3` holds 3 seconds: 1, 2 and 3.
- **A busy block is a longest run of booked seconds with no free second inside.** 2 bookings land in the same block when they share a second, or when they sit right next to each other.
- **"Right next to each other" is exact.** `1 3` and `4 6` touch, because second 3 is followed by second 4 and nothing is free between them. `1 3` and `5 6` do not touch, because second 4 is free. In symbols: a block ending at `f` and a booking starting at `l` join when `l ≤ f + 1`.
- **The total counts different seconds.** If 2 bookings both hold second 7, second 7 is counted once.
- **We answer after every booking**, not only at the end. That is what "online" means here: we cannot wait to see all bookings and then sort them once.

So after each booking we must know the shape of the whole log: how many blocks, and how many seconds they cover in all.

The shape of the solution, before we know it:

```
keep the blocks sorted by start -> for each booking, find the blocks it joins -> remove them, add 1 merged block -> update the count and the total -> print
```

> **Note:** We store **blocks**, never the raw bookings. Blocks have a very useful property: no 2 of them overlap and no 2 of them touch. Every step of the fast method uses that property, so keep it in mind.

### Questions about the input

- How many bookings? **From 1 to 4 · 10^4.** If every booking stays a block of its own, there can be 4 · 10^4 blocks at once. Looking at every block for every booking is then about 8 · 10^8 steps. We want close to O(log n) per booking.
- How big are the seconds? **From −2 · 10^9 to 2 · 10^9.** Each second fits in a 32-bit `int`, which holds −2147483648 to 2147483647. Even `l − 1` and `r + 1` still fit: −2000000001 and 2000000001.
- How big can the total get? A single block from −2 · 10^9 to 2 · 10^9 holds 4 · 10^9 + 1 = 4000000001 seconds. That is far above 2147483647. **The total needs 64 bits**: `long long` in C++, `long` in Java. So does the length `r − l + 1` of 1 block.

### Questions about the output

- What do we print? **2 integers per booking**: the block count and the total.
- Can the block count be 0? **No.** Every booking holds at least 1 second, so there is at least 1 block.
- Is it unique? **Yes**, both numbers are counts.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at small cases by hand first.

**Example 1:** the bookings `1 3`, `10 12`, `5 8`, `4 4`, `9 9` → the lines `1 3`, `2 6`, `3 10`, `2 11`, `1 12`.

**Why this example?** It tests the touching rule 2 times. The booking `4 4` shares no second with any block, yet it joins 2 blocks, because it touches both. A program that joins only on a shared second would print 4 blocks after it, not 2. It also shows that a booking can join a block on its left and a block on its right at the same time.

**Example 2:** the bookings `-2000000000 0`, `1 2000000000`, `-5 5` → the lines `1 2000000001`, `1 4000000001`, `1 4000000001`.

**Why this example?** Every second fits in an `int`, but the total does not. After the 2nd booking the block covers 4000000001 seconds. In an `int` that wraps around and prints −294967295. The 3rd booking sits fully inside the block and must change nothing.

**Example 3:** the bookings `10 20`, `30 40`, `15 25`, `5 50` → the lines `1 11`, `2 22`, `2 27`, `1 46`.

**Why this example?** The booking `15 25` starts **inside** the block `10 20`. The block it joins starts before it. A search that only looks at blocks starting at or after `l = 15` finds `30 40`, which is too far, and misses `10 20` completely. Then `5 50` swallows both blocks and the gap between them.

### Brute force

The direct way: keep every booking so far. After each new booking, sort all of them by start and sweep from left to right. Keep a current block `[cur_l, cur_r]`. For the next booking `[l, r]`, if `l ≤ cur_r + 1`, it joins: set `cur_r = max(cur_r, r)`. Otherwise the current block is finished. Count it, add `cur_r − cur_l + 1` to the total, and start a new block.

```
seen = []
for each booking (l, r):
    seen.append((l, r))
    blocks = 0, total = 0, cur = none
    for (a, b) in sorted(seen):
        if cur exists and a <= cur_r + 1: cur_r = max(cur_r, b)
        else:
            if cur exists: blocks += 1, total += cur_r - cur_l + 1
            cur = (a, b)
    blocks += 1, total += cur_r - cur_l + 1
    print blocks, total
```

Why is it correct? After sorting by start, a booking can only join the block that is being built right now. Every earlier block ended before `cur_l`, and since starts only grow, the new booking cannot reach back past the current block. The test `a ≤ cur_r + 1` is exactly the join rule: share a second or touch.

How fast is it? After booking `i` we sort `i` bookings. The total work is about `n² log n / 2`, roughly 10^10 basic steps for `n = 4 · 10^4`. Far too slow, but it is a perfect checker for small tests.

A smarter brute force does not sort from scratch. It keeps a list of blocks and, for each booking, walks over every block. A block `[s, f]` that joins the booking is merged into it and dropped. The other blocks are kept. That is O(number of blocks) per booking. But when the bookings never join, there are up to `n` blocks, and the walk costs `1 + 2 + ... + n ≈ n² / 2 = 8 · 10^8` visits. In Python that took over 12 seconds on our test. We need to avoid looking at blocks that cannot join.

### Optimal

**Step 1: what does a join look like?** A block `[s, f]` and a booking `[l, r]` join when they share a second or touch. They are **apart** only if the block ends at least 2 seconds before the booking starts, or starts at least 2 seconds after the booking ends. So they join exactly when

```
s <= r + 1   and   f >= l - 1
```

Check it on Example 1. The block `[1, 3]` and the booking `[4, 4]`: `1 ≤ 5` and `3 ≥ 3`. They join. The block `[1, 3]` and the booking `[5, 8]`: `1 ≤ 9`, but `3 ≥ 4` is false. They stay apart, because second 4 is free.

**Step 2: the blocks that join form 1 run.** Sort the blocks by start. Because no 2 blocks overlap or touch, each block ends before the next one starts, at least 2 seconds before. So the ends are sorted too: `s1 ≤ f1 < s2 ≤ f2 < s3 ≤ ...`.

Now look at the 2 conditions. "`f ≥ l − 1`" is false for the first few blocks and then true for all the rest, because the ends grow. "`s ≤ r + 1`" is true for the first few blocks and then false for all the rest, because the starts grow. Both are true exactly on 1 run of consecutive blocks in the middle. The blocks that join a booking are a run with no holes, in sorted order.

So the plan is: find the first block of the run, then walk forward until a block starts after `r + 1`.

**Step 3: where does the run start?** This is the part where most wrong solutions go wrong, so let's go slowly. We keep the blocks in a sorted map from start to end: `map<long long, long long>` in C++, `TreeMap<Long, Long>` in Java.

`upper_bound(l)` returns the first block whose start is **greater than** `l`. Every block before it starts at or before `l`. Can such a block join? Yes, if its end reaches `l − 1` or later. In Example 3, the block `[10, 20]` starts before `l = 15` but ends at 20, so it joins `[15, 25]`.

How many of the earlier blocks can join? **At most 1: the last one, just before `upper_bound(l)`.** Call it `[s, f]`. Any block before it ends before `s − 1`, so it ends before `l − 1` too, because `s ≤ l`. It cannot reach the booking.

So the first block of the run is:

- the block just before `upper_bound(l)`, if it exists and its end is at least `l − 1`;
- otherwise `upper_bound(l)` itself (which may be the end of the map, meaning no block joins).

In C++:

```cpp
auto it = blocks.upper_bound(l);
if (it != blocks.begin() && prev(it)->second >= l - 1)
    --it;
```

We must check `it != blocks.begin()` before `prev(it)`. Taking `prev` of `begin()` is undefined behaviour. With an empty map, `begin()` and `end()` are the same, and that check also keeps us safe.

**Why `upper_bound` and not `lower_bound`?** Think about a block that starts exactly at `l`. `lower_bound(l)` would land on it, `upper_bound(l)` lands after it. With `upper_bound` the block starting at `l` is the block "just before", and the step back picks it up (its end is at least `l`, so at least `l − 1`). With `lower_bound` you would need a different step-back test. Both can be made right. We use `upper_bound` because "the last block that starts at or before `l`" is then always `prev(it)`, which is the same idea as `floorEntry(l)` in Java.

**Step 4: walk forward and erase.** From `it`, while the block starts at most `r + 1`, it joins. We grow the booking to cover it, take its seconds out of the total, and erase it from the map:

```cpp
while (it != blocks.end() && it->first <= r + 1) {
    l = min(l, it->first);
    r = max(r, it->second);
    total -= it->second - it->first + 1;
    it = blocks.erase(it);
}
blocks.emplace_hint(it, l, r);
total += r - l + 1;
```

Look at `it = blocks.erase(it)`. In C++, `erase(it)` destroys the node that `it` points to. After that, `it` is **invalidated**: using it, even with `++it`, is undefined behaviour. The program may seem to work, may print garbage, or may crash. Since C++11, `map::erase` returns an iterator to the element after the erased one, so `it = blocks.erase(it)` erases and moves forward in 1 safe step. This is the standard way to erase while iterating over a `set` or a `map`.

Why do we update `r` inside the loop? The last block of the run can stick out past the booking. In Example 3, `[15, 25]` joins `[10, 20]`, and the merged block is `[10, 25]`. If a block ended after `r`, the merged block must end there too. Does the growing `r` make the loop look at more blocks? It could only add a block that starts at most `new r + 1`, but `new r` is the end of a block in the run, and the next block starts at least 2 seconds after it. So the run stops in the same place either way. The loop is correct whichever way you think of it.

Why `l = min(l, it->first)`? Only the first block of the run can start before `l`: the one we stepped back to. Taking the minimum each time is simpler than a special case.

After the loop, `it` points to the first block after the run (or to the end). The merged block goes right before it, so `emplace_hint(it, l, r)` inserts it in amortised O(1). `blocks[l] = r` also works, in O(log n).

**Step 5: the total, kept up to date.** We never recompute the total from scratch. Each erased block takes its own length out, and the merged block puts its length in. Because the blocks never overlap, the total is just the sum of their lengths. The block count is simply `blocks.size()`.

Let's run it on Example 1. The map starts empty and the total is 0.

- `1 3`: the map is empty, so no step back and no walk. Insert `[1, 3]`. Total 3. Print `1 3`.
- `10 12`: `upper_bound(10)` is the end. The block before is `[1, 3]`. Is `3 ≥ 9`? No. No walk. Insert `[10, 12]`. Total 6. Print `2 6`.
- `5 8`: `upper_bound(5)` is `[10, 12]`. The block before, `[1, 3]`: is `3 ≥ 4`? No, second 4 is free. Walk: does `[10, 12]` start at most 9? No. Insert `[5, 8]`. Total 10. Print `3 10`.
- `4 4`: `upper_bound(4)` is `[5, 8]`. The block before, `[1, 3]`: is `3 ≥ 3`? Yes. Step back. Walk: `[1, 3]` starts at most 5: erase it, total 7, `l = 1`. `[5, 8]` starts at most 5: erase it, total 3, `r = 8`. `[10, 12]` starts at 10, more than 9: stop. Insert `[1, 8]`. Total 3 + 8 = 11. Print `2 11`.
- `9 9`: `upper_bound(9)` is `[10, 12]`. The block before, `[1, 8]`: is `8 ≥ 8`? Yes. Step back. Walk: erase `[1, 8]` (total 3) and `[10, 12]` (total 0). Insert `[1, 12]`. Total 12. Print `1 12`.

All 5 lines match.

**Why is it correct?** We keep an invariant: after each booking, the map holds exactly the busy blocks of the bookings so far, sorted, with no 2 of them overlapping or touching, and `total` is the sum of their lengths.

- At the start, the map is empty and the total is 0. True.
- For a new booking, the new busy blocks are: the old blocks that do not join it, unchanged, plus 1 block made of the booking and every block that joins it. Steps 2 and 3 show that the blocks that join are exactly the run we erase. The merged block covers from the smallest start to the largest end of the run and the booking, with no gap inside, because every piece joins the booking. It does not join any block left in the map, since those failed the join test with the merged range as well (the run stops where it stops either way). So the invariant holds again.

**How fast is it?** Each booking does 1 `upper_bound`, at most 1 step back, 1 insert and some erases. The erases are the only part that can be big: 1 booking can swallow thousands of blocks. But each booking **creates exactly 1 block**, and a block can be erased only once. So over all `n` bookings there are at most `n` erases in total. This is **amortised** analysis: 1 booking can be expensive, but the expensive ones are paid for by the cheap ones that created the blocks. The whole run is O(n log n), with each map operation O(log n).

> **Note:** "Each element is inserted once and erased at most once" is a pattern worth remembering. Whenever a loop inside a loop only ever removes things, count the removals over the whole run, not per outer step.

**Types.** The seconds fit in an `int`, but we read them into `long long` (Java `long`) anyway, so that `r − l + 1` and every sum of lengths is computed in 64 bits without casts. The total can be 4000000001.

**Java: `floorEntry`, `tailMap` and `Iterator.remove()`.**

```java
long from = l;
Map.Entry<Long, Long> before = blocks.floorEntry(l);
if (before != null && before.getValue() >= l - 1)
    from = before.getKey();
Iterator<Map.Entry<Long, Long>> it = blocks.tailMap(from, true).entrySet().iterator();
while (it.hasNext()) {
    Map.Entry<Long, Long> e = it.next();
    long s = e.getKey(), f = e.getValue();
    if (s > r + 1) break;
    l = Math.min(l, s);
    r = Math.max(r, f);
    total -= f - s + 1;
    it.remove();
}
blocks.put(l, r);
```

`floorEntry(l)` is the block with the largest start at most `l`: the same block as `prev(upper_bound(l))` in C++. It returns `null` when there is none, so check it before calling `getValue()`. `tailMap(from, true)` is a live view of the blocks that start at `from` or later. Removing through its iterator removes from `blocks` itself.

Why `it.remove()` and not `blocks.remove(s)`? Changing a `TreeMap` while an iterator walks over it, other than through that iterator, makes the next `it.next()` throw `ConcurrentModificationException`. `it.remove()` is the Java form of `it = erase(it)`.

The keys and values are `Long` objects. `before.getValue() >= l - 1` unboxes the `Long` to a `long` before comparing, which is what we want. Be careful with `==` between 2 `Long` objects: it compares references, not values. We never do that here.

**Python and JavaScript: 2 sorted lists.** Neither language has a sorted map in its standard library. We keep `starts` and `ends` as 2 lists in the same order. `bisect_right(starts, l)` is `upper_bound`. The run is the slice `i..j`, removed with `del starts[i:j]` and replaced by 1 insert. Inserting into a list shifts the elements after it, so 1 booking costs O(n) in the worst case. With `n = 4 · 10^4` that shift is a fast memory copy, and our largest test runs in under half a second. Python ints never overflow. In JavaScript every value stays below 4 · 10^9 + 2, far below 2^53, so a plain `Number` is exact.

**C: a Fenwick tree.** C has no sorted map either. Every block starts at the `l` of some booking, so the C reference reads all bookings first, sorts the different `l` values, and keeps a Fenwick tree that marks which of them start a block now. "The `t`-th start in sorted order" is then an O(log n) search, which gives both the block before `l` and the walk forward.

### The tempting wrong turns

**Wrong turn 1: start the walk at `upper_bound(l)` and never step back.** It feels natural: "the blocks that matter start at or after my booking".

**But this gives the wrong answer!** In Example 3, `[15, 25]` arrives with `[10, 20]` and `[30, 40]` in the map. `upper_bound(15)` is `[30, 40]`, which starts after 26, so the walk joins nothing and `[15, 25]` goes in as a 3rd block. The program prints `3 33` instead of `2 27`. Seconds 15 to 20 are counted twice. In Example 1 the same bug leaves `[1, 3]` alone when `4 4` arrives and prints `3 11` instead of `2 11`.

**Wrong turn 2: join only on a shared second.** Writing the tests as `f ≥ l` and `s ≤ r` feels like the usual overlap check. It is the right check for "do 2 ranges share a second", but not for this problem. With whole seconds, `[1, 3]` and `[4, 4]` leave no free second between them. On Example 1 this bug prints `4 11` and `5 12`: the totals are right, but the block counts are wrong. The total happens to stay right because touching blocks share no second.

**Wrong turn 3: an `int` total.** All inputs fit in `int`, so `int total` looks fine. On Example 2 the 2nd line needs 4000000001. In Java an `int` wraps around silently and prints −294967295. In C++ signed overflow is undefined behaviour, and in practice you get the same wrong number. Even 1 block can overflow: `r − l + 1` for `[−2 · 10^9, 147483647]` is exactly 2^31 = 2147483648, 1 more than an `int` holds.

**Wrong turn 4: erase, then move the iterator.** Writing `blocks.erase(it); ++it;` in C++ uses an iterator to a node that no longer exists. It is undefined behaviour. It may pass small tests and fail at random on big ones. We do not test for it, because undefined behaviour does not fail the same way twice. Just always write `it = blocks.erase(it)`.

**Wrong turn 5: walk over every block.** The smarter brute force from above. It is correct, but with 4 · 10^4 bookings that never join it makes about 8 · 10^8 visits. Our tests with many separate blocks catch it with TLE.

> **Note:** The touching rule `l ≤ f + 1` belongs to whole-number ranges where both ends are included. For half-open ranges `[l, r)`, like the booking clerk problem earlier in this chapter, `[1, 3)` and `[3, 5)` touch and the rule becomes `l ≤ f`. Always ask which kind of range you have before you write the test.

## Writing The Solution

The plan is clear, so the code is short. Sanity checks first:

- Does the walk start 1 block before `upper_bound(l)` when that block's end is at least `l − 1`?
- Is `it != begin()` checked before `prev(it)` in C++, and `before != null` in Java?
- Does the loop continue while the block starts at most `r + 1`, so touching blocks join?
- Is every block erased with `it = erase(it)` in C++, and with `it.remove()` in Java?
- Are `r − l + 1` and the total 64-bit (`long long`, `long`)?
- Do the fast readers handle the minus sign?

[[code-tabs]]

The C++ and Java code match line by line: find the block before `l`, step back if it reaches `l − 1`, walk forward erasing every block that starts at most `r + 1`, insert the merged block, print the size and the total. Python and JavaScript do the same with 2 sorted lists, and C with a Fenwick tree over the starts.

> **Note:** `blocks.size()` in C++ is O(1) for `std::map`, and so is `size()` for a Java `TreeMap`. We print it every time without worry.

## Testing / Reflection

Let's run the code on Example 1. Watch the 2 lists of starts and ends, and see the booking `4 4` step back to `[1, 3]` and then swallow 2 blocks.

[[visual:merge-blocks-dry-run]]

The first 3 bookings go in without a step back, because the block before each of them ends too early. For `4 4`, the block before is `[1, 3]`, which ends at 3 = `l − 1`. The walk starts there, swallows `[1, 3]` and `[5, 8]`, and stops at `[10, 12]`. For `9 9`, the same thing happens with `[1, 8]` and `[10, 12]`. The last line is `1 12`.

**Time complexity:** O(n log n). Each booking does 1 search and 1 insert, each O(log n). Each block is erased at most once over the whole run, so all the erases together cost O(n log n). For `n = 4 · 10^4` that is under 10^6 basic steps. The rescanning method needs up to 8 · 10^8.

**Space complexity:** O(n) for the map, which holds at most `n` blocks.

Interesting observations:

- **Store the merged shape, not the history.** The raw bookings can overlap in any way. The blocks never overlap and never touch, and that order makes every search a single `upper_bound`.
- **Only 1 block on the left can matter.** Because blocks never touch, everything before the block just before `l` ends too early. This "check the neighbour before" step also appears in the nearest-value problems of this chapter.
- **The join test is just 2 comparisons.** `s ≤ r + 1` and `f ≥ l − 1`. The `+ 1` and `− 1` are the whole difference between "overlap" and "overlap or touch".
- **Amortised cost beats worst case per step.** 1 booking can erase thousands of blocks, yet the whole run is fast, because each block dies at most once.

How we tested it:

- The brute force, which sorts all bookings and sweeps them, checked every small test.
- Small tests with seconds from 0 to 40 have many overlaps, touches and repeats.
- "Touch" tests aim most bookings to start right after a block or end right before one, so the `+ 1` rule decides almost every line.
- "Back" tests start most bookings inside an existing block, which catches a missing step back.
- "Wide" tests have long bookings near both ends of the range, so the total passes 2^31 − 1.
- "Disjoint" tests never join, so there are up to 4 · 10^4 blocks at once. They catch the rescanning method with TLE.
- "Sweep" tests mix many short blocks with rare long bookings that swallow hundreds of blocks at once.

Common mistakes:

- Forgetting the block that starts before `l`.
- Joining only on overlap, not on touch.
- Keeping the total or a block length in an `int`.
- Erasing with `blocks.erase(it); ++it;` in C++.
- Calling `blocks.remove(...)` inside a Java iterator loop, which throws `ConcurrentModificationException`.
- Calling `prev(it)` when `it` is `begin()`.

Related problems in this chapter: `booking-conflict-check` (the same sorted map of ranges, but a clash means reject instead of merge) and `timeline-map-events` (a sorted map keyed by time, read in order).

Interview follow-ups:

- **What if someone asks "is second `x` busy?" between bookings?** Take `upper_bound(x)`, step back 1 block, and check that it exists and that its end is at least `x`. O(log n).
- **What if bookings can also be cancelled?** Blocks no longer tell you enough, because a second may be held by 2 bookings. Keep a count of bookings per second range instead. A segment tree that stores "how many seconds have count 0" handles both directions.
- **What if you also need the longest block after each booking?** Keep a `multiset` of block lengths next to the map. Erase 1 copy of each swallowed length with `erase(find(len))`, not `erase(len)`, which would remove every copy. Insert the merged length and read the largest from the end.
- **What if the ranges are half-open `[l, r)`?** Replace `l − 1` and `r + 1` by `l` and `r` in the join test. Then `[1, 3)` and `[3, 5)` merge into `[1, 5)`.
- **What if all bookings are known in advance?** Sort them once and sweep, which is the brute force done only once: O(n log n) without a map. The map is what you pay for answering online.

**Revision card:** a map from block start to end; `it = upper_bound(l)`, step back 1 if `prev(it)->second >= l − 1`; while `it->first <= r + 1`, grow `l` and `r`, subtract the length, `it = erase(it)`; insert the merged block; each block is erased once, so O(n log n); total in 64 bits.

**Keep the blocks, not the bookings: step back 1 block, swallow the run with it = erase(it), and let every block die at most once.**
