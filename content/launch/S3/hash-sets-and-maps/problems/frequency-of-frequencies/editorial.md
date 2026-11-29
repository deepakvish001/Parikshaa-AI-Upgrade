## Problem

**Given `n` book ids, print every count `c` that occurs together with the number of different ids issued exactly `c` times, sorted by `c`.**

```
Input:
9
7 3 7 5 3 7 8 5 1

Output:
1 2
2 2
3 1
```

Count each id: 7 comes 3 times, 3 and 5 come 2 times each, and 8 and 1 come once each. So 2 different ids have count 1, 2 different ids have count 2, and 1 id has count 3. Those are the 3 lines, from the smallest count to the largest.

## Understand The Problem

Let's not jump to code. The statement has 2 levels of counting, and it is easy to mix them up. Let's read it slowly.

Break the statement into parts:

- **Level 1: how many times was each id issued?** That is the count of the id. In the example, the count of 7 is 3.
- **Level 2: for each count, how many different ids have it?** In the example, count 2 belongs to 2 different ids, 3 and 5. The answer for count 2 is 2, not 4. We count ids, not books.
- **Only counts that occur are printed.** In the example no id has count 4 or more, so there are no lines for them.
- **The lines are sorted by `c`, from small to big.** Not in the order the ids came, and not in any order a container happens to keep.

The shape of the solution, before we know it:

```
read the ids -> count each id -> count the counts -> print the counts in order
```

> **Note:** When a problem says "how many values appear exactly c times", it is asking you to count twice. First build a map value → count. Then walk over that map and build a second map count → how many values. Keep the 2 maps apart in your head and in your code.

### Questions about the input

- How many books? **From 1 to 10^5.**
- How big is an id? **From 1 to 10^6.** Many ids may come only once, and some may come thousands of times.

### Questions about the output

- How many lines? **1 per different count.** That is never many. If the different counts are `c1 < c2 < … < cL`, then `c1 ≥ 1`, `c2 ≥ 2`, and so on, and each of them belongs to at least 1 id. So the books add up to at least 1 + 2 + … + L = L(L + 1) / 2. With at most 10^5 books, L is at most 446.
- What is on a line? **2 numbers, `c` and `m`**: `m` different ids were issued exactly `c` times.
- A free check: adding `c · m` over all lines gives exactly `n`, because every book belongs to exactly 1 id.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand.

**Example 1:** ids `7 3 7 5 3 7 8 5 1` → `1 2`, `2 2`, `3 1`.

**Why this example?** 2 different ids share count 2, and 2 different ids share count 1. So the answer for a count is clearly not 1 every time. It also shows the trap of counting books: count 2 covers 4 books, but only 2 ids.

**Example 2:** 19 ids: 4 comes 16 times, 9 comes 2 times and 3 comes once → `1 1`, `2 1`, `16 1`.

**Why this example?** The counts are 1, 2 and 16. The count 16 matters: a Java `HashMap` with 16 buckets puts the key 16 in bucket 0, before the keys 1 and 2. A program that prints the map in its own order prints 16 first. We will look at this closely below.

**Example 3:** ids `1000000 1 1000000 1 500` → `1 1`, `2 2`.

**Why this example?** It has the largest id, 10^6, and the smallest, 1. 2 ids come 2 times and 1 id comes once. Check: 1 · 1 + 2 · 2 = 5 = n.

What did we do by hand in Example 1? First we went over the list and wrote a tally for each id: 7 → 3, 3 → 2, 5 → 2, 8 → 1, 1 → 1. Then we went over **that tally**, not over the books, and grouped the ids by their count: count 3 → {7}, count 2 → {3, 5}, count 1 → {8, 1}. The sizes of the groups are the answers.

Observations:

- Level 1 is a frequency map: id → count.
- Level 2 is a frequency map **of the values of the first map**: count → how many ids. We walk over the ids of the first map, once each, so each id adds exactly 1.
- The order of the output is by count. So at the end we must visit the counts in sorted order. Either the second container keeps its keys sorted, or we sort them.

Why does walking over the first map count ids and not books? The first map has exactly 1 entry per different id. Each entry adds 1 to the line of its count. So the line for count `c` gets 1 for each different id whose count is `c`, which is exactly `m`.

### Brute force

Let's first write something we are sure is correct, with no maps at all. For each position, count its id over the whole list by hand. Then for each `c` from 1 to `n`, collect the ids whose count is `c` in a list without repeats, and print `c` and the size of the list if it is not empty.

```
for i = 1 to n:
    times[i] = number of j with id[j] == id[i]
for c = 1 to n:
    ids = empty list
    for i = 1 to n:
        if times[i] == c and id[i] not in ids:
            add id[i] to ids
    if ids is not empty:
        print c, size of ids
```

This is clearly correct. But the 1st loop alone does `n · n` steps: 10^10 for `n = 10^5`. The 2nd part is also slow. We keep it for small tests, to check the fast solution.

Now a tempting shortcut for level 2. We already have the counts. Why not walk the list of books again, and for each book add 1 to the line of its id's count? Let's try it on Example 1. Book 7 has count 3, so line 3 gets 1. It comes 3 times, so line 3 gets 3 in total. The books 3, 3, 5, 5 have count 2, so line 2 gets 4. The books 8 and 1 give line 1 the value 2. The output is `1 2`, `2 4`, `3 3`. **But this gives the wrong answer!** The right lines are `2 2` and `3 1`. An id with count `c` has `c` books, so walking books adds `c` for each id, and the line shows `c · m` instead of `m`. The free check catches it at once: 1 · 2 + 2 · 4 + 3 · 3 = 19, not 9. Level 2 must walk over the **different ids**, the entries of the first map.

### Optimal

Build the 2 maps, then print the second one in order of its keys.

```
cnt = empty hash map            # id -> count
for each id x:
    cnt[x] += 1
fof = empty map                 # count -> how many ids
for each (x, c) in cnt:         # once per different id
    fof[c] += 1
for each c in fof, in increasing order:
    print c, fof[c]
```

Level 1 is `n` hash map updates, O(1) each on average. Level 2 visits each different id once, so at most `n` updates. Then we sort at most 446 counts, which costs almost nothing. In total about 2 · 10^5 map steps.

**The order of the output.** This is the part that decides pass or fail, so let's be exact about each language.

- **C++:** the first map is an `unordered_map<int, int>`. We walk it to fill level 2, and there the order does not matter: adding 1s gives the same totals in any order. The second map is a `std::map<int, int>`, a balanced search tree that keeps its keys sorted. Walking it with a range `for` visits the counts from small to big. Each insert costs O(log L), and L is at most 446.
- **Java:** the first map is a `HashMap<Integer, Integer>`, filled with `cnt.merge(x, 1, Integer::sum)`. The second map is a `TreeMap<Integer, Integer>`, which keeps its keys sorted, filled with `fof.merge(c, 1, Integer::sum)`. Walking `fof.entrySet()` gives sorted counts.
- **Python:** a `dict` remembers the order in which keys were **inserted**. That is not sorted order. So we print `for c in sorted(fof)`.
- **JavaScript:** a `Map` also keeps insertion order. We take its keys and sort them with `(a, b) => a - b`. The default `sort()` compares as text and would put 10 before 9.

Here is the second tempting wrong turn. Someone uses a `HashMap` for level 2 too, and prints it with a loop over `entrySet()`. On small tests it often looks sorted, so it feels safe. Why does it look sorted? A Java `HashMap` keeps an array of buckets, 16 at the start, and doubles it when it gets 3/4 full. A key goes into bucket `hash & (buckets − 1)`, and for an `Integer` the hash is the number itself. Iteration walks the buckets from 0 upwards. So when all counts are smaller than the number of buckets, each count lands in its own bucket in increasing order, and the output happens to be sorted. In Example 2 the counts are 16, 2 and 1, with 16 buckets. 16 & 15 = 0, so 16 sits in bucket 0 and is printed **first**: `16 1`, `1 1`, `2 1`. Wrong order, wrong answer. On the large tests counts in the thousands land in buckets all over the table.

> **Note:** A hash map's iteration order is not part of its promise. In Java it follows buckets; in C++ `unordered_map` it depends on the library, the bucket count and the insertion history; it can change when the map grows. Use a hash map to count and to look up. When the output must be in order, sort the keys, or use an ordered map (`std::map`, `TreeMap`).

**A third way, with no sorting at all.** A count is always between 1 and `n`. So level 2 can be a plain array `fof[1..n]`. Fill it as before, then walk `c` from 1 to `n` and print the lines where `fof[c] > 0`. That is O(n), and the order is sorted for free. The C reference uses this array. For level 1, C has no hash map, so it sorts the ids; equal ids then sit side by side, and the length of each run is the count of 1 id.

> **Note:** In C++, walking `cnt` with `for (const auto& [id, c] : cnt)` only reads. But inside level 2, `fof[c]++` uses `operator[]`, which creates the key when it is missing. Here that is exactly what we want, because a new count starts at 0 and becomes 1. The rule is the same as always: `[]` for a write you mean, `find` or `count` for a read.

Let's check the plan on Example 3. Level 1: 1000000 → 2, 1 → 2, 500 → 1. Level 2 walks these 3 entries: count 2 gets 1, then 2, and count 1 gets 1. Sorted: `1 1`, `2 2`. The free check: 1 + 4 = 5. Correct.

And on Example 2, the one that broke the `HashMap` order. Level 1: 4 → 16, 9 → 2, 3 → 1. Level 2 walks these 3 entries in whatever order the first map gives them, and each adds 1 to its count: count 16 gets 1, count 2 gets 1, count 1 gets 1. The totals do not depend on that order. Now the printing. A `TreeMap` or `std::map` keeps the keys as 1, 2, 16, no matter in which order they were inserted, so the output is `1 1`, `2 1`, `16 1`. The free check: 1 + 2 + 16 = 19 = n. The only thing that changed between the right program and the wrong one is the container that decides the print order.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Does level 2 walk over the **first map**, not over the list of books?
- Is the output in increasing order of `c`, by an ordered map, a sort, or the array `fof[1..n]`?
- In JavaScript, does the sort compare numbers, `(a, b) => a - b`?
- Is every line `c` then `m`, separated by 1 space?
- Is the output built in 1 string and printed once?

[[code-tabs]]

The C++ and Java code have the same 3 parts: count the ids, count the counts, print in order. In C++ the reader takes the whole input with 1 `fread` and pulls numbers out of the buffer. `cnt.reserve(2 * n + 16)` makes enough buckets for up to `n` different ids, so the map does not rehash many times. The `std::map` for level 2 is small, at most 446 keys. In Java a `DataInputStream` reads the numbers byte by byte, the `HashMap` gets an initial capacity for the same reason as `reserve`, and the `TreeMap` gives the sorted order. A `StringBuilder` collects the output for 1 `print`.

## Testing / Reflection

Let's run the code on Example 1 and watch the 2 levels. We stop each time an id adds 1 to its count's line, and each time a line is printed.

[[visual:fof-dry-run]]

After level 1 the first map is 7 → 3, 3 → 2, 5 → 2, 8 → 1, 1 → 1. Level 2 walks it once per id. The id 7 adds 1 to count 3. The ids 3 and 5 each add 1 to count 2, which becomes 2. The ids 8 and 1 each add 1 to count 1, which becomes 2. Then we print the counts in order: `1 2`, `2 2`, `3 1`. The free check: 1 · 2 + 2 · 2 + 3 · 1 = 9 = n.

**Time complexity:** O(n) on average for the 2 levels of hash map updates, plus O(L log L) to put at most L ≤ 446 counts in order. With the array `fof[1..n]` it is O(n) in total. The C version is O(n log n) because it sorts the ids.

**Space complexity:** O(n) for the first map in the worst case, when every id is different, and O(L) for the second.

Interesting observations:

- **Counting twice is a pattern.** Level 1 groups books by id. Level 2 groups ids by count. The second level walks over the first map, never over the raw list.
- **Hash maps count; ordered maps and sorts give order.** Use each for its own job.
- **Small facts give free checks.** Here the sum of `c · m` is `n`, and the sum of `m` is the number of different ids.

How we tested it:

- The brute force, which counts by hand and keeps lists without repeats, checked every small test.
- Every test with an id that comes 2 or more times catches the program that walks books in level 2.
- Tests with counts of 16 and more next to small counts, like Example 2 and the large tests with a few heavy ids, catch the program that prints a `HashMap` in its own order. We ran it: it fails on those tests, while it happens to pass tests whose counts are all small.
- Tests where every id is the same, every id is different, or id `t` comes `t` times cover the edges. The last gives 446 lines.

Common mistakes:

- Adding 1 per book instead of 1 per different id in level 2.
- Printing a hash map in its own iteration order.
- Sorting the counts as text in JavaScript.
- Printing the ids instead of the counts, or the 2 numbers in the wrong order.
- Printing lines for counts that do not occur, with `m = 0`.

Related problems in this chapter: `vote-tally-winner` (a frequency map and the largest count) and `first-unique-letter` (count first, then read the counts).

Interview follow-ups:

- **What if we also want the ids with each count?** Make level 2 a map from count to a list of ids. Sort each list before printing if the ids must be in order.
- **What if we want how many ids were issued at least `c` times, for many values of `c`?** Build the array `fof[1..n]` and then a suffix sum: `atLeast[c] = fof[c] + atLeast[c + 1]`. Each question is then O(1).
- **What if the books arrive 1 by 1 and we must keep level 2 up to date?** When id `x` goes from count `c` to `c + 1`, do `fof[c] −= 1` (erase it at 0) and `fof[c + 1] += 1`. Each book is O(1) on average, and level 2 is always right.
- **What if we want the most common count, the `c` with the largest `m`?** Walk level 2 once and keep the best pair. If 2 counts tie, the statement must say which one wins, for example the smaller `c`.
- **What if ids are words, not numbers?** Nothing changes except the key type: `unordered_map<string, int>` in C++, `HashMap<String, Integer>` in Java. Level 2 still has integer keys.

**Revision card:** frequency of frequencies = 2 levels of counting: `cnt` id → count (hash map), then walk `cnt` once per id and do `fof[count] += 1`; print `fof` sorted by count (C++ `map`, Java `TreeMap`, a sort, or an array indexed 1..n); O(n) on average. Never walk the books in level 2, never print a hash map in its own order, never sort numbers as text.

**Use a hash map to count, and something ordered to print: a hash map never promises an order.**
