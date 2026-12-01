## Problem

**A book of numbers changes line by line: `add x` writes a value, `remove x` strikes off 1 copy of a value that is in the book, and `median` asks for the lower median of the book right now, or `EMPTY`. Answer every `median` line.**

```
Input:
12
add 40
add -10
add 25
median
add 25
median
remove 25
median
remove 40
median
remove -10
median

Output:
25
25
25
-10
25
```

After the first 3 lines the book holds -10, 25 and 40. In sorted order the middle one is 25. The next `add 25` writes a 2nd copy of 25, so the book is `-10 25 25 40`. It has 4 entries, an even number, so we take the lower of the 2 middle entries: 25. Then `remove 25` strikes off only 1 of the 2 copies, and the book is `-10 25 40` again, with 25 in the middle. After `remove 40` the book is `-10 25`, and the lower of the 2 middle entries is -10. After `remove -10` only 25 is left.

## Understand The Problem

Let's not jump to code. First let's be sure what is asked.

Break the statement into parts:

- **The book is a bag of numbers with copies.** The same value can be written many times, and every copy counts. In C++ words it is a `multiset`, not a `set`.
- **`add x` writes 1 more copy of `x`.**
- **`remove x` strikes off exactly 1 copy of `x`.** The statement promises that `x` is in the book at that moment, so we never have to handle a missing value.
- **`median` asks for the lower median.** Sort the `k` entries from smallest to largest and number them from 1. We want the one at position `(k + 1) / 2`, rounded down. With indices from 0, that is index `(k - 1) / 2`. For an odd `k` it is the true middle. For an even `k` it is the lower of the 2 middle entries.
- **An empty book prints `EMPTY`.**

Let's check the formula on small sizes. With `k = 1`, index 0: the only entry. With `k = 2`, index 0: the smaller one. With `k = 3`, index 1: the middle one. With `k = 4`, index 1: the 2nd smallest. Good.

The shape of the solution, before we know it:

```
read q lines -> keep the book in a structure that stays sorted -> at each median, read the entry at index (k - 1) / 2 -> print all answers at once
```

> **Note:** The answer is always 1 real entry of the book. We never add 2 entries and divide by 2. This matters later: the values go up to 2 · 10^9 in size, and the sum of 2 such values does not fit in a 32-bit `int`.

### Questions about the input

- How many lines? **From 1 to 10^5.** Adds, removes and medians can come in any mix. In the worst case the book holds about 10^5 entries, and there are about 10^5 questions.
- How big are the values? **From -2 · 10^9 to 2 · 10^9.** A 32-bit `int` holds up to 2147483647, which is a bit more than 2 · 10^9. So each value fits in an `int`, in C++ and in Java. A sum or a difference of 2 values does not always fit.
- Can values repeat? **Yes.** This is the heart of the problem. 3 entries of 25 are 3 values, and `remove 25` takes away only 1 of them.
- Can values be negative or 0? **Yes.** A loss is written as a negative number.
- Can the book be empty at a `median`? **Yes**, at the very start, or after every entry was removed. Then we print `EMPTY`.

### Questions about the output

- How many lines? **1 for every `median` line**, in order. `add` and `remove` print nothing.
- Is the answer unique? **Yes.** The sorted book is fixed at each moment, so the entry at index `(k - 1) / 2` is fixed too.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at small cases by hand and see what happens.

**Example 1:** the sample above, with the answers `25 25 25 -10 25`.

**Why this example?** It has 2 copies of the same value, 25, and then removes 1 of them. A solution that keeps the book in 1 `multiset` and removes every copy of 25 would leave the book as `-10 40` and print -10 instead of 25 for the 3rd median. It also has an even size 2 times, so it checks that we take the **lower** middle entry, not the upper one.

**Example 2:**

```
median
add 7
median
remove 7
median
add -7
median
```

The answers are `EMPTY`, `7`, `EMPTY`, `-7`.

**Why this example?** The book is empty 2 times: at the very start and after the only entry is removed. A solution that reads "the top of the low half" without checking for empty would crash here. It also has a negative value, which some hand-written parsers forget.

**Example 3:**

```
add 2000000000
add -2000000000
add 1999999999
add -1999999999
median
remove -2000000000
median
```

The answers are `-1999999999` and `1999999999`.

**Why this example?** The values sit at the very edge of what the problem allows. The removal takes away the smallest value, and the median jumps from the lower part of the book to the upper part. As we will see, this is the case where a solution must move a value from one half to the other **after a remove**, not only after an add.

What do we notice?

- After each line, only 1 entry changes. The book before and after a line are almost the same. Sorting from scratch for every question throws that away.
- The lower median splits the sorted book into 2 parts: the entries up to the median, and the entries after it. If `k` is odd, the first part has 1 more entry. If `k` is even, both parts have the same size.
- The median is the **largest** entry of the first part. So if we can keep the first part in a structure that tells us its largest value quickly, we are done.

But first let's build a slow solution that we fully trust.

### Brute force

Keep every entry in a plain list. For `add`, append. For `remove`, find 1 copy and delete it. For `median`, sort a copy of the list and read index `(k - 1) / 2`.

```
book = empty list
for each line:
    if line is "add x":    append x to book
    if line is "remove x": delete 1 copy of x from book
    if line is "median":
        if book is empty: print EMPTY
        else: s = sorted copy of book; print s[(len(s) - 1) / 2]
```

Why is it correct? The sorted copy is exactly the sorted book, and we read the entry at the index the statement asks for. `remove` deletes 1 copy and leaves the others, as it must.

How fast is it? Think of 5 · 10^4 adds and then 5 · 10^4 medians. Each median sorts 5 · 10^4 values, which is about 5 · 10^4 · 16 = 8 · 10^5 steps. Times 5 · 10^4 medians, that is about 4 · 10^10 steps. Far too slow, even in C++. We keep this method only as a checker for small tests.

A smarter brute force keeps the list **sorted** all the time: insert each new value at its place, and the median is a direct index. Then a median is O(1), but each insert or delete shifts up to `k` values in memory. With 10^5 lines that can be about 10^10 moves in the worst case. Memory moves are fast, but this is still risky, and it does not teach us the tool this chapter is about.

### Optimal

Let's use the observation: the median is the largest entry of the lower part. So let's keep the book split into 2 halves, **all the time**:

- `low`: the smaller half of the book.
- `high`: the larger half of the book.

We keep 2 rules true after every line. We call such rules an **invariant**:

1. **Order rule:** every value in `low` is at most every value in `high`. So `max(low) ≤ min(high)`.
2. **Size rule:** `low` has the same number of entries as `high`, or exactly 1 more.

Why do these 2 rules give the answer? Sort the whole book. By the order rule, all of `low` comes first and all of `high` comes after it. By the size rule, `low` holds the first `(k + 1) / 2` entries, rounded down. Check: if `k = 5`, `low` has 3 and `high` has 2. If `k = 4`, `low` has 2 and `high` has 2. So the last entry of `low` in sorted order sits at position `(k + 1) / 2` from 1, which is index `(k - 1) / 2` from 0. That is exactly the lower median. So **the answer is `max(low)`**, and an empty book means an empty `low`.

Each half must stay sorted and keep copies, and we need its largest or smallest value fast. That is the job of a sorted container: `multiset` in C++. Each insert, erase, smallest and largest costs O(log n).

Now let's see how each line keeps the rules.

**`add x`.** Where should `x` go? If `low` is empty, or `x ≤ max(low)`, put `x` in `low`. Otherwise `x > max(low)`, so put it in `high`. Does the order rule survive?

- If `x` goes into `low`, then `x ≤ max(low) ≤ min(high)`, so `x` is not above anything in `high`.
- If `x` goes into `high`, then `x > max(low)`, so `x` is above everything in `low`.

Either way the order rule holds. If `low` was empty, then `high` was empty too (the size rule), so there is nothing to compare.

**`remove x`.** Which half holds a copy of `x`? Look at `max(low)`.

- If `x < max(low)`, then `x` is smaller than something in `low`. Every value in `high` is at least `max(low)`, so `x` cannot be in `high`. It must be in `low`.
- If `x = max(low)`, then `x` is in `low`, because `max(low)` is a value of `low`.
- If `x > max(low)`, then `x` is not in `low`, so it is in `high`.

So the test is simple: **if `x ≤ max(low)`, remove 1 copy from `low`; otherwise, remove 1 copy from `high`.** Removing a value never breaks the order rule, because the remaining values were already in order.

What about equal values on both sides? Say `low` is `3 3` and `high` is `3 3`. Then `max(low) = 3`, `remove 3` takes 1 copy from `low`, and we are left with `low = 3` and `high = 3 3`. The book is `3 3 3`, which is right. Which copy we take does not matter for the values. It only matters for the sizes, and the next step fixes the sizes.

Is `low` ever empty when we remove? No. The book holds `x`, so it is not empty, and by the size rule `low` has at least as many entries as `high`. So `low` has at least 1 entry and `max(low)` exists.

**Fixing the sizes.** An add or a remove changes 1 size by 1. Before the line, `size(low) - size(high)` was 0 or 1. After it, it is between -1 and 2. So there are only 2 bad cases:

- `size(low) = size(high) + 2`: move `max(low)` into `high`.
- `size(high) = size(low) + 1`: move `min(high)` into `low`.

1 move fixes each case. Does the move keep the order rule? Moving `max(low)` into `high` puts the largest value of `low` into a half where every value is at least that large, and the new `max(low)` is even smaller. The other move is the mirror image. So both rules hold again.

Let's run the sample line by line. We write `low | high`, each in sorted order.

- `add 40`: `low` is empty, so 40 goes into `low`. `40 | -`. Sizes 1 and 0: fine.
- `add -10`: `-10 ≤ 40`, so into `low`. `-10 40 | -`. Sizes 2 and 0: too many in `low`. Move 40 to `high`. `-10 | 40`.
- `add 25`: `25 > -10`, so into `high`. `-10 | 25 40`. Sizes 1 and 2: too many in `high`. Move 25 to `low`. `-10 25 | 40`.
- `median`: `max(low) = 25`. Print 25.
- `add 25`: `25 ≤ 25`, so into `low`. `-10 25 25 | 40`. Sizes 3 and 1. Move 25 to `high`. `-10 25 | 25 40`.
- `median`: print 25.
- `remove 25`: `25 ≤ max(low) = 25`, so take 1 copy from `low`. `-10 | 25 40`. Sizes 1 and 2. Move 25 to `low`. `-10 25 | 40`.
- `median`: print 25.
- `remove 40`: `40 > 25`, so take it from `high`. `-10 25 | -`. Sizes 2 and 0. Move 25 to `high`. `-10 | 25`.
- `median`: print -10.
- `remove -10`: `-10 ≤ -10`, so from `low`. `- | 25`. Sizes 0 and 1. Move 25 to `low`. `25 | -`.
- `median`: print 25.

The answers are `25 25 25 -10 25`. Correct.

**Why is it correct?** We showed 3 things. Each `add` keeps the order rule. Each `remove` finds a real copy of `x` and keeps the order rule. The size fix restores the size rule with 1 move and keeps the order rule. So after every line both rules hold, and then `max(low)` is the lower median. By induction over the lines, every printed answer is right.

**How fast is it?** Every line does at most 1 insert or erase in a half, then at most 1 move, which is 1 erase and 1 insert. Each of these is O(log q) in a balanced tree. So the whole run is O(q log q), about 10^5 · 17 · 4 ≈ 7 · 10^6 tree steps in the worst case. That is a few milliseconds in C++.

**C++: `multiset`, `rbegin` and `erase(find(x))`.**

```cpp
multiset<int> low, high;
if (low.empty() || x <= *low.rbegin()) low.insert(x);
else high.insert(x);
// remove 1 copy:
if (x <= *low.rbegin()) low.erase(low.find(x));
else high.erase(high.find(x));
// move the largest of low:
auto it = prev(low.end());
high.insert(*it);
low.erase(it);
```

`*low.rbegin()` is the largest value of `low`: `rbegin` walks the set from the back. `prev(low.end())` is an iterator to the same value, and `low.erase(it)` erases exactly that 1 element. `*high.begin()` is the smallest value of `high`.

The most important line is `low.erase(low.find(x))`. On a `multiset`, `erase(x)` with a **value** erases **every** copy of `x` and returns how many it erased. `erase(it)` with an **iterator** erases exactly 1 element. `find(x)` gives an iterator to 1 copy. So `erase(find(x))` removes 1 copy, as we want. It is safe here because the half surely holds `x`. If it might not, check `find(x) != end()` first, because erasing `end()` is undefined behaviour.

> **Note:** `multiset::erase(value)` removes all copies; `multiset::erase(iterator)` removes 1. The 2 calls look almost the same in code. Every time you erase from a `multiset`, ask yourself which of the 2 you mean.

**Java: no multiset, so a `TreeMap` of counts.**

Java's `TreeSet` keeps each value only once. A 2nd `add(25)` does nothing. So we use `TreeMap<Integer, Integer>`, a map from value to its number of copies, for each half. Because the map does not know how many copies it holds in total, we keep 2 counters, `nlow` and `nhigh`.

```java
TreeMap<Integer, Integer> low = new TreeMap<>(), high = new TreeMap<>();
low.merge(x, 1, Integer::sum);          // add 1 copy
int c = low.get(x);                     // remove 1 copy
if (c == 1) low.remove(x); else low.put(x, c - 1);
int med = low.lastKey();                // the largest value of low
int y = high.firstKey();                // the smallest value of high
```

`lastKey()` and `firstKey()` give the largest and the smallest key. They throw an exception on an empty map, so we check `nlow == 0` before we ask for the median. A key must leave the map when its count reaches 0. If it stayed with count 0, `lastKey()` could return a value that is no longer in the book.

One more Java trap: the map stores `Integer` objects. Comparing 2 `Integer` objects with `==` compares references, not values, and it fails for values outside -128 to 127. We copy values into `int` variables before comparing, so the comparison is always on numbers.

**Python: 2 heaps with lazy deletion.** Python has no sorted multiset in the standard library. The `heapq` module gives a min-heap. We keep `low` as a max-heap by storing negated values, and `high` as a min-heap. A heap can only remove its top quickly, so `remove x` does not touch the heap: it counts `x` in a dict, `gone_low` or `gone_high`, and lowers the live size. When a struck-off value later reaches the top of its heap, we pop it then. Each half has its own dict, so a copy struck off from `low` is never popped from `high` by mistake. Each line pushes at most 2 values, and each pushed value is popped at most once, so the cost is still O(q log q).

**C and JavaScript: read everything first.** Neither has a sorted multiset. Since we can read all lines before answering, we sort the different values once and count copies per value in a Fenwick tree. The lower median is then the entry with rank `(k + 1) / 2` from 1, found by a walk down the tree. This is also O(q log q).

> **Note:** All 5 programs answer with 1 real entry of the book and never add 2 values. The order rule is checked with `x <= max(low)`, a plain comparison, so nothing can overflow even at 2 · 10^9.

### The tempting wrong turns

**Wrong turn 1: remove with `erase(x)`.** It is the shortest way to write "remove x" in C++:

```cpp
if (x <= *low.rbegin()) low.erase(x);   // erases every copy of x
else high.erase(x);
```

**But this gives the wrong answer!** Take `add 1, add 5, add 5, add 5, add 9, remove 5, median`. The real book after the remove is `1 5 5 9`, and the lower median is 5. Before the remove, the halves are `1 5 5 | 5 9`. `low.erase(5)` erases both copies in `low`, so `low` is `1` and the book now looks like `1 | 5 9`. The size fix moves 5 back, giving `1 5 | 9`, and the program prints 5. Lucky! But the next line, `remove 5, median`, should leave `1 5 9` with median 5. The wrong program now erases its last 5 from `low`, ends with `1 | 9`, and prints 1. With the whole book in 1 `multiset`, the same bug hits Example 1: `erase(25)` wipes out both copies of 25, the book becomes `-10 40`, and the 3rd median prints -10 instead of 25.

**Wrong turn 2: balance only after an add.** It is easy to think "a remove makes the book smaller, so it cannot make a half too big". But it can make the **other** half too big. Take `add 10, 20, 30, 40, 50`. The halves are `10 20 30 | 40 50`. Now `remove 50` and `remove 40`. Without a size fix, the halves are `10 20 30 | -`, and `max(low) = 30`. But the book is `10 20 30`, whose median is 20. The size rule is broken: `low` has 3 and `high` has 0. In Example 3 the same mistake prints -1999999999 instead of 1999999999, and a remove from `low` can even leave `low` empty while `high` is not, so the program reads from an empty set and crashes.

**Wrong turn 3: a `TreeSet` in Java.** A `TreeSet<Integer>` looks like a sorted set with `last()` and `first()`, so it is tempting to use it for each half. But it keeps 1 copy per value. In Example 1, the 2nd `add 25` changes nothing in the set, while the size counter grows. From then on the counters and the sets disagree, and the answers or even the program break. Use a `TreeMap` of counts.

**Wrong turn 4: sort for every median.** This is the brute force. It is correct, but a test with 5 · 10^4 adds followed by 5 · 10^4 medians makes it sort 5 · 10^4 values 5 · 10^4 times. Our C++ version of it runs for more than 10 seconds on that test. The 2 halves answer each median in O(1) and each change in O(log q).

**Wrong turn 5: decide the half by the median instead of `max(low)`.** Some people compare `x` with "the current median" and keep a separate variable for it. If that variable is not updated after every move, the remove goes into the wrong half, and then `find(x)` returns `end()`. Always compare with `max(low)` read fresh from the container.

## Writing The Solution

The plan is clear, so the code is short. Sanity checks first:

- Does `add` compare `x` with `max(low)`, and handle an empty `low`?
- Does `remove` pick `low` when `x ≤ max(low)`, else `high`?
- Is exactly 1 copy removed: `erase(find(x))` in C++, a count that goes down by 1 in Java?
- Is the size fix done after **every** add and every remove?
- Does `median` check for an empty book before reading `max(low)`?
- Are all answers collected in 1 string and printed once?

[[code-tabs]]

The C++ and Java code match line by line: read a line, handle `median` first, then `add` or `remove`, then the 1 move that fixes the sizes. C++ uses 2 `multiset<int>` and reads `max(low)` with `*low.rbegin()`. Java uses 2 `TreeMap<Integer, Integer>` with the counters `nlow` and `nhigh`, and reads with `lastKey()` and `firstKey()`. Java reads lines with a `BufferedReader` and a `StringTokenizer`, which handles negative numbers without any extra code. Python uses 2 heaps with lazy deletion. C and JavaScript read everything first and use a Fenwick tree over the sorted values.

> **Note:** In C++, `*low.rbegin()` on an empty `multiset` is undefined behaviour: it may print garbage or crash. Check `low.empty()` first. In Java, `lastKey()` on an empty `TreeMap` throws `NoSuchElementException`. The check is the same idea in both languages.

## Testing / Reflection

Let's run the Python reference on a short book: a median on the empty book, then `add 40`, `add -10`, `add 25`, a median, `remove 40` and a last median. Watch the 2 sizes and the values that move across.

[[visual:median-dry-run]]

The 1st median prints `EMPTY`. Then 40 enters `low`. -10 also enters `low`, so `low` is too big and 40 moves to `high`. 25 is bigger than -10, so it enters `high`, which is now too big, and 25 moves to `low`. The median is the top of `low`, 25. Then 40 is struck off from `high`, `low` is too big again, and 25 moves back to `high`. The last median is -10.

**Time complexity:** O(q log q). Each line does at most 1 insert or erase plus 1 move, and each of these costs O(log q) in a balanced tree (or a heap in Python, or a Fenwick tree in C and JavaScript). A median is O(1) in C++ and Java once the halves are right. For 10^5 lines that is a few million steps. The brute force needs about 4 · 10^10 on the worst tests.

**Space complexity:** O(q). Each entry lives in exactly 1 half. The Python heaps can hold struck-off copies until they reach the top, but there are never more than the number of adds.

Interesting observations:

- **A median is a split, not a sort.** We never need the whole book in order. We only need to know which entries are below the middle and which are above, and the largest of the lower ones.
- **Invariants make the code short.** The 2 rules tell us exactly where to add, where to remove, and when to move 1 value. There are no special cases beyond the empty book.
- **Copies change everything.** With distinct values a `set` would do. With copies we need a `multiset` in C++ and a count map in Java, and the "remove 1 copy" call must be the right one.
- **Removes need the same care as adds.** A remove can unbalance the halves just as an add can, and from either side.

How we tested it:

- The brute force, which sorts a copy for every median, checked every small test.
- Edge tests have many copies of the median value, copies on both sides of the split, and removes that empty one half. They catch `erase(x)` and the missing size fix after a remove.
- Tests with only a few different values (as few as 2) make many equal copies, which breaks a Java `TreeSet`.
- Tests that fill the book and then remove almost everything walk the median all the way down to `EMPTY`.
- Increasing and decreasing streams of adds make every value land in the same half first, so a move happens after almost every add.
- Tests with values near -2 · 10^9 and 2 · 10^9 check that nothing overflows.
- Tests with 5 · 10^4 adds and then 5 · 10^4 medians make the sort-per-median method run out of time.

Common mistakes:

- Removing every copy with `multiset::erase(x)`.
- Fixing the sizes only after an add.
- Using a `TreeSet` in Java, which loses copies.
- Leaving a key with count 0 in a Java `TreeMap`, so `lastKey()` returns a value that is gone.
- Reading `*low.rbegin()` or `lastKey()` on an empty half.
- Printing the upper middle entry for an even size.
- Averaging the 2 middle entries in `int` when a problem asks for the true median: 2 · 10^9 + 2 · 10^9 does not fit.

Related problems in this chapter: `window-max-multiset` (a sorted bag of the values in a sliding window, with 1 copy leaving and 1 joining at each step) and `ticket-multiset-ops` (a count map as a multiset, with `remove 1 copy` done right).

Interview follow-ups:

- **What if the problem asks for the true median, the average of the 2 middle entries for an even size?** Read `max(low)` and `min(high)`, and add them in a 64-bit type: `long long` in C++, `long` in Java, as in `(a + b) / 2.0` after `long a = ...`. With `int`, 2 · 10^9 + 2 · 10^9 overflows to a negative number.
- **What if you need the entry at 75 percent instead of the middle?** Keep the same 2 halves, but change the size rule: `low` should hold the first `(3k + 3) / 4` entries, rounded down, or a similar exact count. The order rule and the moves stay the same.
- **What if the questions ask for the median of the last `w` values only?** That is a sliding window median. Each step is 1 add and 1 remove, so this same structure solves it in O(log w) per step.
- **What if all values are small, say from 0 to 1000?** Then a count array of size 1001 and a walk over it, or a Fenwick tree over the values, is simpler than 2 halves.
- **What if you also need to remove the median itself, again and again?** Read `max(low)`, remove 1 copy of it from `low`, and fix the sizes. It is the same 2 steps.

**Revision card:** 2 sorted halves with copies; every `low` value ≤ every `high` value; `size(low)` is `size(high)` or 1 more; the answer is `max(low)`; add to `low` if `x ≤ max(low)`, else to `high`; remove from `low` if `x ≤ max(low)`, else from `high`; then move 1 value across; C++ `erase(find(x))`, Java `TreeMap` counts; O(log q) per line.

**Split the book at the middle, keep both halves sorted, and after every change move at most 1 value across: the lower median is always the top of the low half.**
