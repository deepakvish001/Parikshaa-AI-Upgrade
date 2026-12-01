## Problem

**Given the fruit types of `n` trees in a row, `t[1..n]` (codes up to 10^9), find the longest block of consecutive trees that uses at most 2 different types.**

```
Input:
10
12 12 40 12 40 77 77 40 77 77

Output:
6
```

Trees 5 to 10 carry only types 40 and 77, so they fit in 2 baskets: 6 fruits. Trees 1 to 5 use types 12 and 40, only 5 fruits. Every block of 7 trees contains all 3 types, so 6 is the most.

## Understand The Problem

Let's not jump to code. The story has a bicycle and baskets; let's turn it into something we can compute.

Meena picks 1 fruit from **every** tree she passes, and she rides forward without skipping. So a ride is a **block of consecutive trees**, from tree `l` to tree `r`, and it gives `r - l + 1` fruits. Each basket holds 1 type, so the block may contain **at most 2 different types**. A type can appear many times; only the number of **different** types matters.

So the task is: **find the longest block with at most 2 different values.**

That is a "longest valid window" again, like `budget-longest-stretch` and `longest-ones-after-k-flips`. What is new is the thing the window has to keep. A sum is 1 number, and a zero count is 1 number. "How many different types are in the window" is not something you can update with `+` and `-` alone: when a tree of type 40 leaves, the number of types drops only if it was the **last** 40 in the window. So the window needs a **count per type**.

The details that decide the output:

- **Type codes go up to 10^9.** We cannot make an array of size 10^9 to count them. We need a hash map, or a tiny hand-made list, since the window never holds more than 3 types at once.
- **The answer is at least 1.** A single tree has 1 type.
- **The answer can be `n`,** when the whole row has at most 2 types.
- **She may stop early,** so any block with at most 2 types counts, not only blocks that end just before a third type.

The shape of the solution, before we know it:

```
read t -> look at blocks of trees -> keep the longest one with at most 2 different types -> print its length
```

> **Note:** "At most 2 different values" is a property of the whole window, not of a single number you can add and subtract. Ask: "What do I need to know to tell when a type disappears from the window?" The answer, a count for each type, is the state of the window.

### Questions about the input

- How many trees? **From 1 to 2 · 10^5.**
- How big is a type code? **From 1 to 10^9.** It fits in an `int`, but it cannot be an array index.
- How many different types in the whole row? **Up to `n`.** But the window itself never needs more than 3 at a time.
- Do we need 64 bits? **No.** Every length is at most `n`.

### Questions about the output

- Can the answer be 1? **Only when `n = 1`.** With 2 or more trees, any 2 neighbours use at most 2 types, so the answer is at least 2.
- Can the answer be `n`? **Yes,** when the row has at most 2 types.
- Can several outputs be right? **No.** We print a length.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** types `12 12 40 12 40 77 77 40 77 77` → `6`.

**Why this example?** Type 12 appears 3 times before the third type, 77, shows up. When 77 arrives, the window must lose every 12, and the last 12 is on tree 4, so 4 trees leave in one go. A window that counts "types seen" without erasing gets this wrong.

**Example 2:** types `1000000000 4 1000000000 4 4 1000000000` → `6`.

**Why this example?** Only 2 types, so the whole row is the answer. The code 10^9 shows that the types cannot be array indexes.

**Example 3:** types `1 2 3 4 5` → `2`.

**Why this example?** Every tree is new. The window can never hold 3 trees, so the answer is 2. It checks the case where the window shrinks on almost every step.

Let's start from index 0 on Example 1 and try the blocks that start on tree 1:

- Trees 1 to 2: `12 12`, 1 type.
- Trees 1 to 5: `12 12 40 12 40`, 2 types. Fine, length 5.
- Trees 1 to 6: adds 77, 3 types. Too many.

Can trees 1 to 7 be fine? No: they still hold 12, 40 and 77. **Once a block has 3 types, every longer block with the same start does too.** And a block inside a valid block is valid, since it can only lose types. The same monotone behaviour as before, so the window template applies.

Observations:

- **Adding a tree never lowers the number of types; removing one never raises it.**
- **The number of types drops only when the last tree of some type leaves.**
- **A count per type tells us exactly that moment:** the count goes from 1 to 0.
- **The window holds at most 3 types**, and only for a moment, so the map stays tiny.

### Brute force

The plain way tries every start tree and walks right, remembering the types it has seen.

```
best = 0
for l = 1 to n:
    a = t[l], b = none
    for r = l to n:
        if t[r] is not a and not b:
            if b is none: b = t[r]
            else: stop this walk
        best = max(best, r - l + 1)
print best
```

It is correct: each walk finds the longest block from `l` with at most 2 types, and stops at the first tree with a third type, after which every block has 3 types too.

How slow is it? If 3 types alternate quickly, each walk stops after 2 or 3 trees. But if the row has only 2 types, no walk ever stops: every start walks to the end. That is about `n^2 / 2`, **2 · 10^10 steps for `n = 2 · 10^5`**, far over 1 second. Our tests include rows with only 2 types, and rows with a long 2-type block in the middle, so the slow version really fails.

> **Note:** Notice that this brute force does not even need a map; 2 variables are enough. The slow part is not the data structure, it is starting over from every tree.

### Optimal

We keep a window `l..r` and a map `cnt`: for every type in the window, how many trees of that type it holds. The number of types in the window is simply the **size of the map**, as long as we keep only types with a count of at least 1.

- **Grow:** move `r` right and do `cnt[t[r]]++`. If the type is new, the map gets a new key.
- **Shrink:** while the map has more than 2 keys, lower `cnt[t[l]]`. If it reaches 0, **erase** that key. Then `l++`.
- **Record:** now the map has at most 2 keys, so compare `r - l + 1` with the best.

The erase is the line that makes `size()` mean "types in the window". Without it, a type whose count is 0 still sits in the map, and `size()` counts it.

Let's walk Example 1. Trees are 1-based in the text, and `cnt` is shown as `type:count`.

- Trees 1 to 5 join: `12:3, 40:2`. 2 types. Best grows to 5.
- Tree 6 (77) joins: `12:3, 40:2, 77:1`, 3 types.
  - Tree 1 (12) leaves: `12:2`. Still 3 types.
  - Tree 2 (12) leaves: `12:1`. Still 3.
  - Tree 3 (40) leaves: `40:1`. Still 3.
  - Tree 4 (12) leaves: `12:0`, **erase 12**. Now `40:1, 77:1`, 2 types. Window trees 5 to 6.
- Trees 7 to 10 join: types 77, 40, 77, 77. The map stays `40, 77`. Window trees 5 to 10, **length 6, best 6.**

We print 6. Notice that tree 3 (a 40) had to leave even though 40 stays in the window: a window is a block, so to get rid of the 12 on tree 4, every tree before it must go too. The count for 40 just drops from 2 to 1.

**Why is it correct?** For each `r`, the `while` removes trees from the left only while the window has 3 types. When it stops, the window is the longest block ending at `r` with at most 2 types (1 more tree on the left would bring back a type, making 3). And `l` never needs to go back, because a start that gave 3 types for `r` still gives at least 3 types for `r + 1`.

**How much work is that?** Every tree joins once and leaves at most once, so there are at most `2n` map updates. The map holds at most 3 keys, so each update is O(1). The total is **O(n)**.

Now the tempting wrong turns.

The first is to forget the erase. A learner writes `cnt[t[l]]--` and moves on. On Example 1, when 77 arrives, the 12 reaches a count of 0 but stays as a key. The map still has 3 keys, so the `while` keeps going: tree 5, tree 6, then past `r`, and past the end of the array. In Java that is an `ArrayIndexOutOfBoundsException`; in C++ it reads memory it does not own. Even when it does not crash, the answer is wrong. **The lesson: a map's size counts keys, not positive counts.** Erase a key when its count hits 0 (C++ `erase`, Java `remove`), or count the types with a positive count yourself.

The second wrong turn is an off-by-one in the limit: `while (size > 3)`, as if each of 2 baskets had room for "one more". **But this gives the wrong answer!** It accepts windows with 3 types: on Example 1 the whole row has exactly 3 types, so it prints 10. The condition for a broken window is "more than 2 types", `size() > 2`, because 2 is the number of baskets.

The third wrong turn is to index an array by the type, `cnt[t[r]]` with `int cnt[1000000001]`. That is 4 GB of memory. With codes up to 10^9, use a hash map, or compress the codes first by sorting.

**C++: `unordered_map` with erase at 0.**

```cpp
unordered_map<int, int> cnt;
int best = 0, l = 0;
for (int r = 0; r < n; r++) {
    cnt[t[r]]++;
    while (cnt.size() > 2) {
        int x = t[l];
        if (--cnt[x] == 0) cnt.erase(x);
        l++;
    }
    if (r - l + 1 > best) best = r - l + 1;
}
cout << best << "\n";
```

`--cnt[x] == 0` lowers the count first, then compares the new value. `x` is always in the map here, because tree `l` is inside the window, so `cnt[x]` never creates a new key by accident.

**Java: `HashMap` with `merge` and `remove`.**

```java
HashMap<Integer, Integer> cnt = new HashMap<>();
int best = 0, l = 0;
for (int r = 0; r < n; r++) {
    cnt.merge(t[r], 1, Integer::sum);
    while (cnt.size() > 2) {
        int x = t[l];
        if (cnt.merge(x, -1, Integer::sum) == 0) cnt.remove(x);
        l++;
    }
    if (r - l + 1 > best) best = r - l + 1;
}
System.out.println(best);
```

`cnt.merge(x, -1, Integer::sum)` adds -1 to the count and returns the new value as an `Integer`; comparing it with `== 0` unboxes it to an `int`, so the comparison is by value. Then `remove(x)` erases the key.

There is also a map-free way, the **two-last-types trick**: remember the last 2 types seen, the length of the current block, and how many trees at the end of the block have the same type (the "tail run"). When a third type arrives, the new block is that tail run plus the new tree. It is O(n) with a few variables, and it is how the C reference here works in spirit (it keeps at most 3 `(type, count)` pairs in small arrays). The map version is easier to extend to "at most `k` types", which is the next problem, `longest-k-distinct-letters`.

## Writing The Solution

If the walk through Example 1 is clear, the code is short. Sanity checks first:

- Is the window state a count per type, in a hash map (or a tiny list), not an array indexed by the code?
- Is a type erased when its count reaches 0?
- Is the shrink condition `size() > 2`?
- Does every pass of the `while` remove exactly 1 tree and move `l` by 1?
- Is `r - l + 1` recorded after the `while`?

[[code-tabs]]

All 5 programs grow the window by 1 tree and shrink it while it holds 3 types. C++ uses `unordered_map`, Java `HashMap`, Python a `dict`, JavaScript a `Map`, and C, which has no hash map, keeps at most 3 `(type, count)` pairs in 2 small arrays and removes a pair by moving the last pair into its slot. Lengths fit in an `int`.

## Testing / Reflection

Let's run the code on Example 1 and watch the type count drive the window.

[[visual:baskets-window-dry-run]]

The window grows to 5 trees with types 12 and 40. Type 77 makes 3 types, and 4 trees leave before the last 12 is gone. Then the window grows over 40s and 77s to 6 trees.

**Time complexity:** O(n). Every tree joins once and leaves at most once, and each map step is O(1) on a map of at most 3 keys: about 4 · 10^5 steps for the largest input, against 2 · 10^10 for the brute force on a 2-type row.

**Space complexity:** O(n) for the row; the map holds at most 3 keys, so the window itself is O(1).

Interesting observations:

- **"How many different values" needs a count per value.** The number of types drops only when a count goes from 1 to 0.
- **A map's size is the number of types only if zero counts are erased.**
- **Large codes rule out arrays.** A hash map, a sort-and-compress step, or a tiny list are the options.
- **The template did not change.** Grow, shrink while broken, record after; only the window state is richer.

How we tested it:

- The brute force, building a set for every block, checked every small test.
- Tests where a type must leave completely (several copies on the left) catch a missing erase.
- Tests where the whole row has exactly 3 types catch `size() > 3`.
- Tests with codes near 10^9 check that the code does not use the type as an index.
- Tests where 3 types alternate check the answer 2, and tests with 1 or 2 types check the answer `n`.
- Tests with `n = 2 · 10^5` and only 2 types (or a long 2-type block) make the brute force do about 2 · 10^10 steps.

Common mistakes:

- Lowering a count without erasing the key at 0.
- Using `size() > 3`, or `>= 2`, instead of `size() > 2`.
- Indexing an array by a type code up to 10^9.
- Reading `cnt[t[l]]` in C++ for a type that is not in the window, which inserts it.
- Walking from every start, which is O(n^2).

Related problems in this chapter: `longest-k-distinct-letters` (the same window with "at most `k` types" for letters, where an `int[26]` count is enough), `budget-longest-stretch` (the same template with a sum), and `exact-k-distinct-subarrays` (counts blocks with exactly `k` types, using `atMost(k) - atMost(k - 1)`).

Interview follow-ups:

- **What if Meena had `k` baskets?** Replace 2 with `k`. The map then holds up to `k + 1` keys, still O(n) overall.
- **What if you must also print where the best ride starts?** Save `l + 1` when the best improves.
- **How many rides (blocks) with at most 2 types are there?** For each `r`, add `r - l + 1` to a 64-bit counter; the total can reach about 2 · 10^10.
- **And how many with exactly 2 types?** Count "at most 2" minus "at most 1", the `atMost(k) - atMost(k - 1)` trick from the lesson.
- **What if the trees stand in a circle?** Append the row to itself and cap the window length at `n`.

**Revision card:** `cnt[t[r]]++`; while `cnt.size() > 2`: `cnt[t[l]]--`, erase at 0, `l++`; `best = max(best, r - l + 1)`. Hash map for codes up to 10^9. O(n).

**When the window must count different values, give it a count per value and erase a value the moment its count hits 0: then the map's size is the truth, and the usual grow-and-shrink loop does the rest.**
