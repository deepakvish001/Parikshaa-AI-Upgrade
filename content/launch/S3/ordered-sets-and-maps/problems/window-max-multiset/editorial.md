## Problem

**Given `n` values and a window size `k`, print the largest value minus the smallest value for every window of `k` consecutive values.**

```
Input:
7 3
4 -2 4 7 4 1 1

Output:
6 9 3 6 3
```

There are 5 windows of 3 days. The 1st window is 4, −2, 4: the largest is 4 and the smallest is −2, so the spread is 6. Then −2, 4, 7 gives 9, then 4, 7, 4 gives 3, then 7, 4, 1 gives 6, and the last window 4, 1, 1 gives 3.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **A window is `k` values in a row.** The 1st window starts at day 1, the 2nd at day 2, and the last one ends at day `n`. So there are `n − k + 1` windows.
- **The spread of a window is its maximum minus its minimum.** It is never negative. It is 0 when every value in the window is the same, and always 0 when `k = 1`.
- **Values can repeat, also inside 1 window.** The window 4, 7, 4 holds the value 4 two times. When the 1st of those 4s leaves, the other one is still inside.
- **Values can be negative.** A loss is a negative number, and the spread of a window with a profit and a loss adds the 2 sizes.

The shape of the solution, before we know it:

```
read the values -> keep the window in some sorted container -> move it 1 step at a time -> print max - min
```

> **Note:** Each value fits in a 32-bit `int`: it is between −2 · 10^9 and 2 · 10^9, and an `int` holds −2147483648 to 2147483647. But the spread `max − min` can be `2 · 10^9 − (−2 · 10^9) = 4 · 10^9`. That does not fit. Compute and store every spread as a 64-bit number: `long long` in C++, `long` in Java.

### Questions about the input

- How many values? **From 1 to 10^5.**
- How big is `k`? **From 1 to `n`.** The window can be 1 day or all of them.
- How big is a value? **From −2 · 10^9 to 2 · 10^9.** Each fits in an `int`; their difference may not.

### Questions about the output

- How many numbers? **`n − k + 1`**, on 1 line, separated by single spaces.
- How big can a number be? **From 0 to 4 · 10^9.**

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** `n = 7`, `k = 3`, values `4 −2 4 7 4 1 1` → `6 9 3 6 3`.

**Why this example?** The value 4 appears 3 times, and the window 4, 7, 4 holds 2 copies of it. When the window moves from 4, 7, 4 to 7, 4, 1, one 4 leaves but another 4 stays. And the last window 4, 1, 1 has 2 copies of its minimum. Any idea that forgets copies breaks here.

**Example 2:** `n = 4`, `k = 2`, values `2000000000 −2000000000 2000000000 −1999999999` → `4000000000 4000000000 3999999999`.

**Why this example?** Every spread is about 4 · 10^9. In a 32-bit `int`, `2000000000 − (−2000000000)` wraps around to −294967296. So a program that keeps the spread in `int` prints negative numbers here.

**Example 3:** `n = 5`, `k = 5`, values `−7 0 −7 12 0` → `19`.

**Why this example?** Here `k = n`, so there is only 1 window and only 1 number to print. The minimum −7 and the maximum 12 are far apart in the list, and the minimum appears 2 times.

What did we do by hand in Example 1? For the 1st window we looked at all 3 values. For the 2nd window we did not start again. We said: "the 4 at day 1 leaves, the 7 at day 4 joins". Then we asked: what are the largest and the smallest values now?

Observations:

- Moving the window 1 step right is 2 events: the value at the left end leaves, and 1 new value joins at the right end.
- If we keep the values of the window in a **sorted** container, the maximum is the last element and the minimum is the first. Both are 1 step away.
- The container must keep **copies**. When 1 copy of 4 leaves, the window still has the other copy, and the container must still show it.
- So we need a sorted bag that supports "insert 1 value", "remove 1 copy of a value", "smallest" and "largest". That is exactly a `multiset` in C++, or a count map in Java.

### Brute force

Let's first write something we are sure is correct. For each window, walk over its `k` values and find the maximum and the minimum.

```
for start = 0 to n - k:
    hi = max of a[start .. start + k - 1]
    lo = min of a[start .. start + k - 1]
    print hi - lo
```

This is clearly correct. But there are `n − k + 1` windows and each one walks `k` values, twice. That is about `2 · (n − k + 1) · k` steps. The worst case is `k` near `n / 2`: with `n = 10^5` and `k = 5 · 10^4`, it is about `2 · 5 · 10^4 · 5 · 10^4 = 5 · 10^9` steps. We ran exactly this code in C++, with `max_element` and `min_element`, and it took more than 3 seconds against a limit of 1 second. We keep it to check the fast solution on small tests.

Now the tempting wrong turn. We decide to slide a C++ `multiset<int>`: insert the new value, erase the old one, and read `*begin()` and `*rbegin()`. For the erase we write `w.erase(a[i - k])`. Run Example 1. The 1st window gives {−2, 4, 4} and the spread 6. Now the 4 at day 1 leaves. `w.erase(4)` removes **both** 4s, because `erase(value)` on a multiset removes every copy. Then 7 joins: {−2, 7}, spread 9. That happens to be right, because the 4 at day 3 was not the max or the min. But follow it on. The window becomes 4, 7, 4 → {4, 7} after the erase of −2 and the insert of 4: spread 3, right again. Then 7, 4, 1: erase(4) removes the only 4 left, insert 1 → {1, 7}: spread 6, right. Then 4, 1, 1: erase(7), insert 1 → {1, 1}. The spread is 0. **But this gives the wrong answer!** The window is 4, 1, 1, and the right spread is 3. The 4 at day 5 was thrown away 1 step after it joined, when the 4 at day 3 left. The bug hid for 4 windows and only showed up at the end, which is why tests with many copies matter.

> **Note:** On a C++ `multiset`, `erase(value)` removes all copies and `erase(iterator)` removes 1. To remove exactly 1 copy of `y`, write `w.erase(w.find(y))`. Here `y` is surely in the window, because it joined `k` steps earlier and has not left yet, so `find` never returns `end()`. If you are not sure the value is there, check `find(y) != end()` first.

### Optimal

Slide a sorted bag over the values. For each index `i` from left to right:

```
w = empty sorted bag
for i = 0 to n - 1:
    if i >= k: remove 1 copy of a[i - k] from w      # the value that leaves
    insert a[i] into w                               # the value that joins
    if i >= k - 1: print largest(w) - smallest(w)    # as a 64-bit number
```

The index `i` is the right end of the window. When `i ≥ k`, the window would be 1 too long, so the value at `i − k` leaves first. When `i = k − 1` the window is full for the 1st time, so from then on we print. Let's check with `k = 3`: at `i = 3`, the value at index 0 leaves, and the window is indexes 1, 2, 3. Right.

Why is it correct? After every step, `w` holds exactly the values of the current window, each copy once. At the start both are empty. Each step removes 1 copy of the value that left and adds 1 copy of the value that joined, which is exactly how the window changes. So the first element of `w` is the window's minimum and the last element is its maximum.

How fast is it? Each step is 1 erase and 1 insert in a balanced tree, both O(log k), and reading the 2 ends is O(1). So the total is O(n log k): about 10^5 · 17 steps.

Now let's look closely at each language, because this chapter is about using the library well.

**C++: `multiset<int>`.** `w.insert(a[i])` adds 1 copy. `w.erase(w.find(a[i - k]))` removes 1 copy. `*w.begin()` is the smallest value and `*w.rbegin()` the largest; both are safe because the window is never empty when we read them. The spread is `(long long)*w.rbegin() - *w.begin()`. The cast is on the 1st operand, so the subtraction runs in 64 bits. Writing `(long long)(*w.rbegin() - *w.begin())` would subtract in `int` first and only then widen a value that is already broken.

**Java: `TreeMap<Integer, Integer>` as a count map.** Java has no multiset. A `TreeMap` from value to the number of copies in the window does the same job. `w.merge(a[i], 1, Integer::sum)` adds 1 copy. To remove 1 copy of `y`, read `c = w.get(y)`; if `c == 1`, `w.remove(y)`, else `w.put(y, c - 1)`. A key leaves only with its last copy, so the keys are exactly the different values in the window. `w.firstKey()` is the smallest and `w.lastKey()` the largest. The spread is `(long) w.lastKey() - w.firstKey()`.

> **Note:** A Java `TreeSet<Integer>` is not a multiset. Adding 4 a 2nd time does nothing, and removing 4 once removes it completely, exactly like C++ `erase(value)`. When values can repeat, use a `TreeMap` from value to count, and remove the key only when its count reaches 0.

What if someone keeps the spread in `int`? Run Example 2 in Java with `int spread = w.lastKey() - w.firstKey();`. The 1st window has 2000000000 and −2000000000. The true spread is 4000000000. In `int` it wraps to `4000000000 − 4294967296 = −294967296`, and the program prints a negative spread, which can never be right. The 2 values fit in `int`; their difference does not.

**Python: a count dict and 2 heaps.** Python has no multiset. The reference keeps `cnt`, a dict from value to copies in the window, plus a min-heap `low` and a max-heap `high` (values stored negated). A value is pushed onto both heaps when its count goes from 0 to 1. When a value leaves, only `cnt` changes. Before reading the ends, the code pops heap tops that are no longer in `cnt`: they left the window earlier. This is called lazy deletion. Each value is pushed and popped a bounded number of times, so the total is O(n log n).

**JavaScript and C: monotonic deques.** Neither language has a sorted bag, so these 2 references use a different tool: 2 double-ended queues of indexes, one whose values fall from front to back (its front is the maximum) and one whose values rise (its front is the minimum). Each index is pushed once and popped at most once, so this is O(n). This "monotonic deque" is a topic of a later chapter of the course, and you do not need it here. We mention it as an aside: the multiset way is O(n log k) and easier to get right, and it is the tool of this chapter.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is the leaving value `a[i − k]`, and does it leave only when `i ≥ k`?
- Do we remove exactly 1 copy: `erase(find(y))` in C++, count minus 1 in Java?
- Do we start printing at `i = k − 1`, so there are exactly `n − k + 1` numbers?
- Is the spread a 64-bit number, with the cast before the subtraction?
- Is the output built in 1 string and printed once, on 1 line?

[[code-tabs]]

The C++ and Java code have the same 3 parts: read, slide, print. In C++ the reader takes the whole input with 1 `fread` and handles the minus sign by hand. The answers go into 1 `string` that is written with 1 `fwrite`. In Java a `DataInputStream` reads bytes and builds each number, again with care for the minus sign, and a `StringBuilder` collects the output for 1 `print`. In both, the removal of the leaving value comes before the insert of the new value, so the bag never holds more than `k` values.

## Testing / Reflection

Let's run the code on Example 1 and watch the window's count map.

[[visual:spread-dry-run]]

At `i = 2` the 1st window is full: the counts are {−2: 1, 4: 2}, so the smallest is −2, the largest is 4, and the spread is 6. At `i = 3` the 4 at day 1 leaves, so 4 keeps 1 copy; 7 joins, and the spread is 7 − (−2) = 9. At `i = 4` −2 leaves for good and another 4 joins: {4: 2, 7: 1}, spread 3. At `i = 5` 1 copy of 4 leaves and 1 joins: {1: 1, 4: 1, 7: 1}, spread 6. At `i = 6`, 7 leaves and a 2nd 1 joins: {1: 2, 4: 1}, spread 3. The output is 6 9 3 6 3.

**Time complexity:** O(n log k). Each of the `n` steps does at most 1 erase and 1 insert in a balanced tree with at most `k` values, and reads the 2 ends. Reading and printing are O(n). (The Python version is O(n log n) because of the heaps, and the JavaScript and C versions are O(n).)

**Space complexity:** O(k) for the bag, plus O(n) for the values and the output.

Interesting observations:

- **A sorted bag gives both ends of a window at once.** `begin()` and `rbegin()` in C++, `firstKey()` and `lastKey()` in Java.
- **Sliding means 1 out and 1 in.** Neighbouring windows share `k − 1` values, so updating beats rebuilding.
- **Copies matter even when you only want the extremes.** The bug from `erase(value)` can stay hidden for many windows and appear much later.

How we tested it:

- The brute force, which takes max and min of every window, checked every small test, with values from −5 to 5 so that copies are common.
- Tests with only 4 different values make the window hold many copies of its max and min, which catches `erase(value)`.
- Tests with values near −2 · 10^9 and 2 · 10^9 make every spread pass 2^31, which catches `int` spreads.
- Tests with `n = 10^5` and `k = 5 · 10^4` catch the recomputation of every window.
- Tests with `k = 1`, `k = n` and a rising-then-falling list cover the edges.

Common mistakes:

- `erase(value)` on a multiset, which removes every copy.
- A Java `TreeSet`, which keeps 1 copy of each value.
- `int` for the spread, or a cast after the subtraction.
- Rebuilding the window for every position.
- Printing `n − k` or `n − k + 2` numbers because the loop starts at the wrong index.

Related problems in this chapter: `ticket-multiset-ops` (a sorted bag with single-copy removal and counts) and `running-median-sets` (2 sorted bags that keep the middle of a growing list).

Interview follow-ups:

- **What if we only need the largest spread over all windows?** Run the same loop and keep the maximum of the spreads instead of printing each.
- **What if we want the window's median instead of the spread?** A single multiset can still do it, by keeping an iterator to the middle and moving it 1 step on each insert and erase; 2 multisets, a lower half and an upper half, are easier to get right.
- **What if the window must have spread at most `d`, and we want the longest such window?** Grow the right end; while the spread is more than `d`, remove values from the left end. The same multiset gives the spread after every change.
- **What if the values arrive 1 by 1 and the list never fits in memory?** Keep the last `k` values in a queue next to the multiset. When the queue holds more than `k`, pop the oldest and remove 1 copy of it from the multiset.
- **Can we do better than O(n log k)?** Yes: the monotonic deque of the JavaScript and C references is O(n). It is taught later in the course; for this chapter the multiset is the clear and safe tool.

**Revision card:** max − min of every window of `k`: slide a sorted bag (C++ `multiset`, Java `TreeMap` value → count). Before inserting `a[i]`, remove 1 copy of `a[i − k]` with `erase(find(y))` or count minus 1; read `*begin()` / `*rbegin()` or `firstKey()` / `lastKey()`. Keep the spread in 64 bits. O(n log k). Traps: `erase(value)` and `TreeSet` lose copies, `int` spreads wrap, recomputing every window is O(n · k).

**When a window slides, take out exactly the copy that left, put in the value that joined, and read the 2 ends of the sorted bag.**
