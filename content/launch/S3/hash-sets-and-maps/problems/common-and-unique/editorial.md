## Problem

**Given 2 lists of ids `A` and `B`, print 3 sorted lines: the different ids in both lists, the ids only in `A`, and the ids only in `B`. Each line starts with how many ids it has.**

```
Input:
6 5
105 230 105 412 87 230
412 87 999 87 15

Output:
2 87 412
2 105 230
2 15 999
```

87 and 412 are in both registers. 105 and 230 are only in `A`, and each counts once although it is written 2 times. 999 and 15 are only in `B`, and on the line they come in increasing order: 15, then 999.

## Understand The Problem

Let's not jump to code. Every different id belongs to exactly 1 of 3 groups:

- **In both:** it appears in `A` and in `B`.
- **Only in `A`:** it appears in `A` but not in `B`.
- **Only in `B`:** it appears in `B` but not in `A`.

An id that appears in neither list does not exist for us. So the 3 groups split all the different ids, with no id in 2 groups.

Now the details that decide the output:

- **Repeats count once.** If 105 is written 2 times in `A`, it is still 1 student. It appears once on its line, and it adds 1 to the count.
- **Each line is sorted, small id first.** The order of the registers does not matter.
- **Each line starts with its count.** A group with no ids prints the line `0`.

The shape of the solution, before we know it:

```
read A and B -> remove repeats -> split the ids into 3 groups -> sort each group -> print 3 lines
```

> **Note:** A **set** holds each value at most once and answers "is x here?" quickly. A hash set (`unordered_set` in C++, `HashSet` in Java) answers it in O(1) time on average. Removing repeats and checking membership are exactly the 2 jobs this problem needs.

### Questions about the input

- How long are the lists? **From 1 to 4 · 10^4 ids each.**
- How big is an id? **From 1 to 10^9.** That fits in an `int` in C++ and Java, since an `int` holds up to 2,147,483,647. We never add ids, so nothing can overflow.
- Can an id repeat? **Yes, inside 1 list,** and it can also appear in both lists.

### Questions about the output

- How many lines? **Always 3,** even when a group is empty.
- What is on a line? **The count, then the ids in increasing order,** separated by spaces.
- Can the answer be unclear? **No.** The groups are fixed, and sorting fixes the order.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's split a few pairs of lists by hand.

**Example 1:** `A = 105 230 105 412 87 230`, `B = 412 87 999 87 15` → `2 87 412`, `2 105 230`, `2 15 999`.

**Why this example?** It has repeats in both lists, and in all 3 groups. A solution that walks the original lists prints 105 and 230 two times each. And the ids of `B` come in the order 999, 15, so a solution that keeps the input order prints them in the wrong order.

**Example 2:** `A = 5 3 1`, `B = 6 4` → `0`, `3 1 3 5`, `2 4 6`.

**Why this example?** Nothing is shared, so the first line has no ids and is just `0`. It checks that an empty group still prints its line.

**Example 3:** `A = 8 8 8`, `B = 8` → `1 8`, `0`, `0`.

**Why this example?** 1 student wrote the id 3 times on Saturday and once on Sunday. The answer is 1 id in both groups, not 3, and the other 2 lines are empty.

What did we do by hand? First we crossed out repeats, so each list became a set of different ids. Then, for each id of `A`, we asked "is it in `B`?", and for each id of `B`, we asked "is it in `A`?". The question "is it in the other list?" is asked about 8 · 10^4 times in the worst case, so it must be fast.

Observations:

- **Removing repeats is building a set.** Insert every id into a set, and the repeats vanish on their own.
- **The 3 groups come from 2 membership checks.** For an id of `A`: in `B` → both, else only `A`. For an id of `B`: not in `A` → only `B`. The ids of `B` that are in `A` are already on the first line.
- **Sorting comes last.** Each group is collected first and sorted after.

### Brute force

The plain way removes repeats and checks membership by scanning the other list.

```
for each different id x of A:
    if x appears somewhere in B (scan B): both.add(x) else onlyA.add(x)
for each different id y of B:
    if y does not appear in A (scan A): onlyB.add(y)
sort both, onlyA, onlyB and print them
```

This is clearly correct: each id is put into its group by the definition of the groups.

But each scan walks a whole list. With 4 · 10^4 different ids on each side, the first loop makes about 4 · 10^4 · 4 · 10^4 = 1.6 · 10^9 comparisons, and the second loop as many again. About 3.2 · 10^9 in all, far too slow. It is a fine checker on small lists.

### Optimal

Replace each scan with a lookup in a hash set.

**Step 1: build 2 sets.** Insert every id of `A` into `sa` and every id of `B` into `sb`. Repeats disappear: inserting 105 a second time changes nothing.

**Step 2: split.** Walk `sa`. For each `x`, if `sb` contains `x`, add it to `both`, else to `onlyA`. Then walk `sb`. For each `y` that `sa` does not contain, add it to `onlyB`.

**Step 3: sort and print.** Sort the 3 lists, and print each as its size followed by its ids.

Let's walk Example 1:

- `sa = {105, 230, 412, 87}` and `sb = {412, 87, 999, 15}`. 6 ids became 4, and 5 ids became 4.
- Walk `sa`: 105 is not in `sb`, so `onlyA`. 230 is not in `sb`, so `onlyA`. 412 is in `sb`, so `both`. 87 is in `sb`, so `both`.
- Walk `sb`: 412 and 87 are in `sa`, so we skip them. 999 and 15 are not, so `onlyB`.
- Sort: `both = 87 412`, `onlyA = 105 230`, `onlyB = 15 999`.

The output is `2 87 412`, `2 105 230`, `2 15 999`. As a self-check, the 3 counts add up to 2 + 2 + 2 = 6, the number of different ids in both lists together.

Example 3 is the extreme case of repeats. `A = 8 8 8` gives `sa = {8}`, and `B = 8` gives `sb = {8}`. The walk over `sa` finds 8 in `sb`, so `both = 8`. The walk over `sb` finds 8 in `sa` and skips it. So the lines are `1 8`, `0` and `0`. 4 ids in the input, 1 student in the answer.

**Why not an ordered set?** C++ `set` and Java `TreeSet` keep their elements sorted, so walking them gives increasing order with no extra sort. That is a fine solution too. Each insert and each lookup then costs O(log n) instead of O(1) on average, so the total is still O((n + m) log (n + m)). In this chapter we use the hash set for the lookups and sort only the groups at the end, which keeps the 2 jobs, "is it there?" and "in what order?", clearly apart. In practice the hash version is often a little faster, because the sort runs once on plain numbers.

**C++: `unordered_set<int>` with `count`.**

```cpp
unordered_set<int> sa, sb;
for (int x : A) sa.insert(x);
for (int x : B) sb.insert(x);
for (int x : sa) {
    if (sb.count(x)) both.push_back(x);
    else onlyA.push_back(x);
}
for (int x : sb)
    if (!sa.count(x)) onlyB.push_back(x);
sort(both.begin(), both.end());   // and the same for onlyA, onlyB
```

`sb.count(x)` returns 1 if `x` is in the set and 0 if not. Unlike `operator[]` on a map, it never inserts anything. `insert` of a value that is already there does nothing, which is how the repeats vanish.

**Java: `HashSet<Integer>` with `contains`.**

```java
HashSet<Integer> sa = new HashSet<>(), sb = new HashSet<>();
for (int x : a) sa.add(x);
for (int x : b) sb.add(x);
for (int x : sa) {
    if (sb.contains(x)) both.add(x);
    else onlyA.add(x);
}
for (int x : sb) if (!sa.contains(x)) onlyB.add(x);
Collections.sort(both);   // and the same for onlyA, onlyB
```

`HashSet` finds an element with `hashCode` and then confirms it with `equals`. `Integer` defines both by value, so 2 `Integer` objects holding 87 count as the same element. This is the same rule as for map keys: a set element must compare by content.

**Python and JavaScript.** Python's `set` does the same job, and `x in sb` is the O(1) check. A Python `set` even has `&` and `-` for both and difference. JavaScript uses `Set` with `has`. Watch the sort there: `ids.sort()` with no comparator compares the ids as **text**, so `10` comes before `9`. For example, `[9, 10, 100, 2].sort()` gives `[10, 100, 2, 9]`, because the text "10" starts with "1", which comes before "2" and "9". The reference passes `(x, y) => x - y`, which gives `[2, 9, 10, 100]`. The C reference has no hash set. It sorts both lists, drops repeats, and walks the 2 sorted lists together, which also gives the 3 groups already sorted.

**Why is it correct?** After step 1, `sa` holds exactly the different ids of `A`, and `sb` those of `B`. Each id of `sa` goes to `both` exactly when it is also in `sb`, and to `onlyA` otherwise. Each id of `sb` that is not in `sa` goes to `onlyB`. The ids of `sb` that are in `sa` are already in `both`. So every different id lands in exactly 1 correct group, once. Step 3 puts each group into increasing order.

Now the tempting wrong turns.

The first is to skip the sort. The 3 groups are correct after step 2, and a set feels "tidy", so why sort? **But this gives the wrong answer!** A hash set hands out its elements in the order of its internal buckets, not in the order of the values. On Example 1, a C++ program without the sort printed `2 230 105` on the second line. The ids were right, the order was not. The order also depends on the library version, the number of buckets and the order of inserts, so it can even change from one machine to another. The statement asks for increasing order, so we must produce it ourselves.

> **Note:** The iteration order of `unordered_set`, `unordered_map`, `HashSet` and `HashMap` is not defined. Never print in that order when the output needs an order. Collect the elements, then sort them, or use an ordered container like `set` or `TreeSet`.

Small tests can hide this bug. In Java, small `Integer` values often come out of a `HashSet` in increasing order by luck, because an `Integer`'s hash is the value itself. In Example 2, the C++ version also happened to print `1 3 5`. Only bigger ids, like those up to 10^9 in the hidden tests, show the real behaviour.

The second wrong turn uses a set for the lookups but walks the **original** lists. It writes `for (int x : a)` instead of `for (int x : sa)`. Every check is fast and correct, but in Example 1 it puts 105 into `onlyA` 2 times and prints `4 105 105 230 230`. Repeats must vanish before the walk, so walk the sets.

The third wrong turn is the brute force with a list where a set should be. In Python, `x in b` looks just like `x in sb`, but on a list it scans every element. With 4 · 10^4 different ids on each side, that is about 3.2 · 10^9 comparisons, and the judge stops it. The code looks O(n). The container makes it O(n · m).

> **Note:** `x in container` costs what the container makes it cost: O(1) on average for a hash set, O(n) for a list. The same line of code can be fast or slow.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Are both lists turned into hash sets, so that repeats vanish?
- Do we walk the sets, not the original lists?
- Does the walk over `sb` add only the ids that `sa` does not contain?
- Is every group sorted before printing, with a numeric comparator in JavaScript?
- Does every line start with its count, and is an empty group printed as `0`?
- Is the input read fast, and the output built in 1 string?

[[code-tabs]]

The C++ and Java code match step by step: read the ids into 2 hash sets, walk `sa` and then `sb` with membership checks, sort the 3 groups, and print each with its size first. Both reserve room in the sets at the start, about 2 times the list length, so the sets do not grow again and again. Java reads the numbers with a small byte reader, because 8 · 10^4 numbers through `Scanner` would be slow.

## Testing / Reflection

Let's run the code on `A = 4 7 4 9 2` and `B = 9 3 7 3`. We watch each id being placed into its group, then the 3 sorted lines.

[[visual:sets-dry-run]]

The sets are `{2, 4, 7, 9}` and `{3, 7, 9}`. 7 and 9 are in both. 2 and 4 are only in `A`. 3 is only in `B`, and its 2 copies count once. The output is `2 7 9`, `2 2 4` and `1 3`.

**Time complexity:** building the sets and the membership checks take O(n + m) on average. Sorting the groups takes O(k log k) for `k` different ids in all. In total, O((n + m) log (n + m)). For n = m = 4 · 10^4 that is about 1.3 · 10^6 steps.

**Space complexity:** O(n + m) for the 2 sets and the 3 groups.

Interesting observations:

- **A set removes repeats for free.** Inserting a value that is already there does nothing.
- **2 sets give all 3 groups.** Intersection, A minus B and B minus A need only "contains" checks.
- **Hash order is not an order.** It is whatever the buckets give, and it can change between runs, machines and library versions.
- **The counts are a self-check.** The 3 counts add up to the number of different ids in `A` and `B` together.

How we tested it:

- The brute force, scanning lists, checked every small test.
- Ids up to 10^9 in random order catch printing in hash order.
- Lists with many repeats catch walking the original lists.
- 4 · 10^4 different ids on each side, half of them shared, catch the list scan.
- Ids of 1 to 10 digits catch a text sort, as in JavaScript's default `sort()`.
- Lists with nothing shared, and lists with the same ids, check empty lines.

Common mistakes:

- Printing in the order of the hash set.
- Walking the original lists, so repeats are printed.
- Using a list where a set is needed, so every check is a scan.
- Forgetting the count at the start of each line, or skipping an empty line.
- In JavaScript, sorting numbers without a comparator.

Related problems in this chapter: `distinct-visitor-count` (a hash set to count different ids) and `pair-sum-count` (hash lookups for "is the partner there?").

Interview follow-ups:

- **What if the lists are already sorted?** Walk them together with 2 indices, as the C reference does. It is O(n + m) with no hash set at all.
- **What if you only need the counts, not the ids?** Skip the sort, and the whole thing is O(n + m) on average.
- **What if there are 3 or more registers and you want the ids present in all of them?** Keep a hash map from id to the number of registers it appears in, counting each register once, and keep the ids whose count equals the number of registers.
- **What if the roll ids have letters, like `KT2041`?** Use `unordered_set<string>` or `HashSet<String>`. The steps do not change, but the sort is then dictionary order, so decide with the office whether `KT9` should come before `KT10`. If not, sort by length first and then by text.
- **What if memory is tight and the ids are small, say up to 10^6?** Use 2 arrays of booleans indexed by id instead of hash sets, and walk the ids from 1 up, which also gives the sorted order for free.

**Revision card:** 2 hash sets remove repeats; id of `sa` → both if `sb` contains it, else only `A`; id of `sb` not in `sa` → only `B`; sort each line before printing; O((n + m) log (n + m)); never print in hash order, never walk the original lists, never check membership in a list.

**A hash set tells you what is there, never in what order: check membership with it, then sort for the output.**
