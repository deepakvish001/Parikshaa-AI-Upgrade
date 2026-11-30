## Problem

**Boxes arrive in a stream, each with a weight, and many boxes can share a weight; after every `count l r` line print how many boxes so far weigh from `l` to `r` grams, both ends included.**

```
Input:
9
add 50
add 20
add 50
count 20 50
count 21 49
count 50 50
add 35
count 1 1000000
count 36 60

Output:
3
0
2
4
2
```

After the 3 adds the shed has boxes of 20, 50 and 50 grams. All 3 lie in [20, 50]. None lies in [21, 49], because 20 is below 21 and 50 is above 49. 2 boxes weigh exactly 50. Then a box of 35 grams arrives, and all 4 boxes lie in [1, 10^6]. In [36, 60] only the 2 boxes of 50 grams are left.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **The shed is a bag of weights.** 2 boxes can weigh the same, and both count. So we must remember how many boxes have each weight.
- **`add x` prints nothing.** It only puts 1 more box of weight `x` into the shed.
- **`count l r` includes both ends.** A box of exactly `l` grams counts, and so does a box of exactly `r` grams.
- **Every count looks only at the boxes added so far.** A box that arrives later does not count for an earlier line. So we must answer in order, line by line.
- **Boxes never leave.** There is no line that removes a box.
- **At most 1000 different weights appear in the whole input.** The number of boxes can be much larger, up to 5 · 10^4, but they share a small set of weights.

The shape of the solution, before we know it:

```
read q -> for each line: add 1 box, or count the boxes in [l, r] -> print the counts in order
```

> **Note:** The last fact is the key to this problem. There can be 2.5 · 10^4 boxes, but only 1000 different weights. Any method that looks at every **box** is slow. A method that looks at every **different weight** in the range looks at no more than 1000 things per count. Always read the limits for a hint like this one.

### Questions about the input

- How many lines? **From 1 to 5 · 10^4.**
- How big is a weight, and `l` and `r`? **From 1 to 10^6, with `l ≤ r`.** All of them fit in a 32-bit `int`.
- How many boxes can share 1 weight? **Up to `q`.** A test can add the same weight thousands of times.
- How many different weights? **At most 1000**, over the whole input.

### Questions about the output

- How many lines? **1 for every `count`**, in order. An `add` prints nothing.
- How big is an answer? **From 0 to the number of boxes so far**, so at most 5 · 10^4. That fits in an `int`. We still add the counts in a `long long` (Java: `long`), which costs nothing and stays correct if a future version lets 1 line add many boxes at once.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** the 9 lines above → `3 0 2 4 2`.

**Why this example?** Both ends of a range land exactly on a weight in `count 20 50`, and a range with `l = r` lands on a weight with 2 boxes. A solution that drops 1 end prints 2 instead of 3 for the 1st count, or 0 instead of 2 for the 3rd. The range [21, 49] sits strictly between 2 weights, so its answer is 0.

**Example 2:** `count 1 1000000`, `add 1000000`, `add 1`, `count 1 1`, `count 2 1000000` → `0 1 1`.

**Why this example?** The 1st count comes before any box, so it prints 0. Then the smallest and the largest weights arrive. [1, 1] holds only the box of 1 gram, and [2, 10^6] holds only the box of 10^6 grams.

**Example 3:** `add 7` 4 times, `add 9`, `count 7 8`, `count 8 9` → `4 1`.

**Why this example?** 4 boxes share the weight 7. The count must add all 4, not just 1 per weight. A solution that keeps the weights in a set without counts would print 1 instead of 4.

What did we do by hand? We wrote the different weights in sorted order, and next to each weight a tally of its boxes. For `count l r` we put a finger on the first weight that is at least `l`, moved right while the weight was at most `r`, and added up the tallies.

Observations:

- The answer only depends on how many boxes each weight has. The order in which boxes arrived does not matter.
- The weights in [l, r] form **1 unbroken run** in sorted order. We never need to jump around.
- The finger moves over **different weights**, not over boxes. 4 boxes of 7 grams are 1 step with tally 4.
- So the walk is never longer than the number of different weights, which is at most 1000.

### Brute force

Let's first write something we are sure is correct. Keep every box in a plain list.

```
boxes = empty list
add x:      append x to boxes
count l r:  walk the whole list and count the boxes with l <= w <= r
```

This is clearly correct, because every count looks at every box. How fast is it? A test can add 2.5 · 10^4 boxes and then ask 2.5 · 10^4 counts. Each count walks all the boxes, so the total is about `2.5 · 10^4 · 2.5 · 10^4 ≈ 6 · 10^8` steps. In Python that takes minutes.

It is still useful. It is so simple that we believe it, and we use it to check the fast solution on small tests.

The chapter gives us a sorted bag: C++ `multiset<int>`. It keeps every box, in sorted order. `lower_bound(l)` is the first box that weighs at least `l`. `upper_bound(r)` is the first box that weighs more than `r`. Both take O(log n). The boxes in [l, r] are exactly the ones from the 1st iterator up to, but not including, the 2nd one. So the answer is the number of steps between them, and C++ has a function for it: `std::distance(lo, hi)`. The program is 3 lines long.

Let's time it. We built a test with 2.5 · 10^4 adds and then 2.5 · 10^4 counts over wide ranges. It ran for more than 8 seconds against a limit of 1 second. Why? `std::distance` is fast only for **random access** iterators, like those of a `vector` or an array, where it is 1 subtraction. The iterators of `set`, `multiset` and `map` are only **bidirectional**: they can step 1 node forward or back, nothing more. So `distance` walks 1 node at a time and counts the steps. A range with 2.5 · 10^4 boxes costs 2.5 · 10^4 steps, and we are back to the brute force, now hidden inside a library call.

> **Note:** `std::distance(a, b)` on iterators of `set`, `multiset` or `map` is O(k), where `k` is the number of elements between `a` and `b`. The same is true for `std::next(it, k)` and `std::advance`. The bounds are O(log n), but counting what lies between them is not. A plain `std::set` cannot answer "how many elements are below x" in O(log n); for that you need an order statistics tree, as in `rank-on-insert`.

The fix is the same idea as in our hand work: store the tally, and walk weights instead of boxes.

### Optimal

Keep a **sorted map** from weight to the number of boxes with that weight:

```
cnt = sorted map: weight -> boxes with that weight (always >= 1)
add x:      cnt[x] += 1
count l r:  total = 0
            for every key w from lower_bound(l) up to (not including) upper_bound(r):
                total += cnt[w]
            print total
```

Now let's look at the 2 bounds, because this is where the off-by-one mistakes live. `lower_bound(l)` is the first key **at least** `l`. That includes a key equal to `l`, which we want. `upper_bound(r)` is the first key **greater than** `r`. Stopping there includes a key equal to `r`, which we also want.

What if we mix them up? Say we start at `upper_bound(l)`. Run Example 1: the map is {20: 1, 50: 2}, and the line is `count 20 50`. `upper_bound(20)` is the key 50, so the walk sees only 50 and prints 2. **But this gives the wrong answer!** The box of 20 grams lies in [20, 50] and must count, so the answer is 3. In the same way, stopping at `lower_bound(r)` leaves out every box of exactly `r` grams, and `count 50 50` would print 0 instead of 2.

> **Note:** For a closed range [l, r] on a sorted container, the elements are exactly `[lower_bound(l), upper_bound(r))`. Remember it as "at least `l`" to start and "more than `r`" to stop. For a half-open range [l, r) the stop would be `lower_bound(r)` instead.

Why is this correct? We keep 1 rule true after every line: "the keys of `cnt` are exactly the different weights of the boxes so far, and each value is the number of those boxes". At the start both are empty. `add x` raises 1 value, or creates key `x` with value 1, so the rule still holds. The keys between the 2 bounds are exactly the weights `w` with `l ≤ w ≤ r`, because the keys are sorted. Adding their values counts every box in the range exactly once.

Why is it fast? Finding the 2 bounds costs O(log d), where `d` is the number of different weights. The walk visits each key in the range once, so it costs at most `d` steps, and `d` is at most 1000. With 2.5 · 10^4 counts that is at most about 2.5 · 10^7 steps in total, a small number for 1 second. The multiset walked over 2.5 · 10^4 **boxes** per count. The map walks over at most 1000 **weights**. That is the whole difference.

Now let's look at each language, because this chapter is about using the library well.

**C++: `map<int, int>`.** `cnt[x]++` adds a box. A missing key is created with value 0 and then becomes 1, which is exactly right for an add. The count is a plain loop:

```cpp
for (auto it = cnt.lower_bound(l), stop = cnt.upper_bound(r); it != stop; ++it)
    total += it->second;
```

We compute `stop` once, before the loop. Comparing `it->first <= r` in the loop condition works too.

**Java: `TreeMap<Integer, Integer>`.** `cnt.merge(x, 1, Integer::sum)` adds a box. For the count we use a view of the map: `cnt.subMap(l, true, r, true)`. The 2 `true` flags say "include `l`" and "include `r`". The view copies nothing; walking its `values()` walks the real tree from the first key at least `l` to the last key at most `r`.

> **Note:** Java's short form `subMap(l, r)` with 2 arguments means [l, r): it **leaves out** the key `r`. That is the Java version of stopping at `lower_bound(r)`. For a closed range always write the 4-argument form `subMap(l, true, r, true)`. The same flags exist on `headMap(r, true)`, `tailMap(l, true)` and on `TreeSet.subSet`.

A view also has a `size()` method, and it is tempting to think it is free. On a `TreeMap` view, `size()` walks the view and counts, just like `std::distance`. Here we need the sum of the values anyway, so walking is what we want.

**Python: 2 parallel lists.** Python has no built-in sorted map. The reference keeps `keys`, the sorted list of different weights, and `cnts`, where `cnts[j]` is the number of boxes that weigh `keys[j]`. A new weight is inserted into both lists at the position `bisect_left` gives. `bisect_left(keys, l)` is the first key at least `l`, like `lower_bound`, and `bisect_right(keys, r)` is the first key greater than `r`, like `upper_bound`. The answer is `sum(cnts[a:b])`, which runs at C speed over at most 1000 numbers. Inserting into the middle of a list moves the later items, but that happens at most 1000 times.

**JavaScript: the same 2 arrays.** A hand-written binary search gives both bounds, and a loop adds the counts between them.

**C: sort first.** C has no sorted map. The C reference reads every line first, sorts the different weights once, and keeps the counts in an array in that sorted order. A count uses 2 binary searches and adds the counts between them.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Does `add` create a missing key with count 1, and raise an existing one by 1?
- Does the walk start at `lower_bound(l)`, so a key equal to `l` counts?
- Does the walk stop at `upper_bound(r)`, so a key equal to `r` counts?
- In Java, is it the 4-argument `subMap(l, true, r, true)`?
- Does a count with no keys in range print 0?
- Is every answer added to 1 output string that is printed once?

[[code-tabs]]

The C++ and Java loops read the operation word first. An `add` reads 1 number and raises 1 count. A `count` reads 2 numbers, walks the keys in the range and adds their counts. C++ collects the answers in 1 `string` for 1 `cout`, and Java reads lines with a `BufferedReader` and collects them in a `StringBuilder`. The Python version keeps the 2 lists, and every answer goes into the list `out`, which is joined at the end.

## Testing / Reflection

Let's run the Python reference on Example 1 and watch the 2 lists after every line.

[[visual:range-dry-run]]

Line 1 adds 50, so `keys` is [50] and `cnts` is [1]. Line 2 adds 20, which goes in front: [20, 50] and [1, 1]. Line 3 adds another 50; the keys do not change, and `cnts` becomes [1, 2]. Line 4 counts [20, 50]: `bisect_left` gives 0 and `bisect_right` gives 2, so we add `cnts[0:2]` and print 3. Line 5 counts [21, 49]: both searches give 1, the slice is empty, and we print 0. Line 6 counts [50, 50]: the searches give 1 and 2, and we print 2. Line 7 adds 35 between 20 and 50: keys [20, 35, 50] and counts [1, 1, 2]. Line 8 counts everything and prints 4. Line 9 counts [36, 60]: the searches give 2 and 3, and we print 2. The output is 3, 0, 2, 4, 2.

**Time complexity:** O(q · (log d + d)) in the worst case, where `d ≤ 1000` is the number of different weights. An `add` costs O(log d). A `count` costs O(log d) for the bounds plus 1 step per key in the range. With `q = 5 · 10^4` that is at most about 2.5 · 10^7 steps.

**Space complexity:** O(d) for the map, at most 1000 keys, however many boxes arrive.

Interesting observations:

- **Store the tally, walk the keys.** A multiset has 1 node per box; a map from value to count has 1 node per different value. When values repeat a lot, the map is much smaller and much faster to walk.
- **Finding the ends is cheap, counting between them is not.** In `set`, `multiset`, `map`, `TreeSet` and `TreeMap` the bounds are O(log n), but `distance` and a view's `size()` are O(k).
- **1 rule for closed ranges:** start at "at least `l`", stop at "more than `r`".

How we tested it:

- The brute force, which keeps every box in a list, checked every small test.
- Tests with weights from 1 to 12 make the range ends land on real weights all the time, which catches both off-by-one mistakes and the 2-argument `subMap`.
- Tests with only 3 weights and many boxes each check that the tallies are added, not the keys counted.
- Tests that add 2.5 · 10^4 boxes over 1000 weights and then ask 2.5 · 10^4 wide counts catch `std::distance` on a multiset.
- Tests near 10^6 check the largest weights and ranges.

Common mistakes:

- Counting with `std::distance` over a multiset, or with `size()` of a Java view, and walking every box.
- Starting at `upper_bound(l)` and losing the boxes of exactly `l` grams.
- Stopping at `lower_bound(r)`, or using Java's 2-argument `subMap(l, r)`, and losing the boxes of exactly `r` grams.
- Keeping the weights in a set without counts.

Related problems in this chapter: `price-update-board` (a sorted set whose entries move when a price changes) and `rank-on-insert` (counting the elements below a value in O(log n)).

Interview follow-ups:

- **What if up to 5 · 10^4 different weights could appear?** Then 1 walk can cost 5 · 10^4 steps and the map is too slow. Read all lines first, sort the different weights, and keep a Fenwick tree over their positions: an add is a point update, a count is 2 prefix sums. Every line costs O(log q).
- **What if a line is `add x c`, meaning `c` boxes at once, with `c` up to 10^9?** Then `cnt[x] += c`, and a total can reach about 5 · 10^4 · 10^9 = 5 · 10^13, far above 2^31 - 1 = 2147483647. The map values and the total must be `long long` in C++ and `long` in Java.
- **What if boxes can also leave?** Lower the count, and erase the key when it reaches 0, so that the walk never visits empty weights.
- **What if a count asks only for boxes of at least `l` grams?** Walk from `lower_bound(l)` to `end()`, or use `tailMap(l, true)` in Java.

**Revision card:** many values, few different ones, and "how many values lie in [l, r]": keep a sorted map value → count (C++ `map<int, int>`, Java `TreeMap`) and add the counts from `lower_bound(l)` up to `upper_bound(r)` (Java: `subMap(l, true, r, true)`). Each count walks at most the number of different values. Never count with `std::distance` over a multiset; it walks every element.

**Finding the ends of a range is O(log n); what lies between them costs 1 step per element, so make the elements few.**
