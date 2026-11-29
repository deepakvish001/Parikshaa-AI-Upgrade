## Problem

**There are `t` vans, and each van has a list of parcels with PIN codes from 1 to 10^6. For each van, print how many different PIN codes its list has. All the vans together carry at most 2 · 10^5 parcels.**

```
Input:
3
3
5 2 5
2
5 7
4
1 1 1 1

Output:
2
2
1
```

Van 1 goes to PIN codes 5 and 2, so it makes 2 stops. Van 2 goes to 5 and 7, so it also makes 2 stops. It does not matter that van 1 also went to 5: each van is counted on its own. Van 3 has 4 parcels, all for PIN code 1, so it makes just 1 stop.

## Understand The Problem

Let's not jump to a solution. The task for one van is easy. The real problem is hidden in the limits, so let's read them carefully.

> **Note:** In an interview, when a problem has many test cases, ask: "Is there a limit on the total size over all tests?" Here there is: the sum of n is at most 2 · 10^5. That one sentence changes how you must count your work.

Break the statement into parts:

- **Many vans.** Each van is a separate small problem. Its answer must not depend on the other vans.
- **Different PIN codes.** If 3 parcels go to the same PIN code, that is still 1 stop.
- **PIN codes from 1 to 10^6.** They are small enough to be indexes in an array of size 10^6 + 1.
- **The sum of n is at most 2 · 10^5.** This is the key limit. A single van can be big, or there can be many tiny vans, but the total number of parcels is small.

What does the sum limit allow? Many shapes of input fit under it. There can be 1 van with 2 · 10^5 parcels, or 1000 vans with 200 parcels each, or 10^5 vans with 2 parcels each. All of these have the same total, 2 · 10^5. A good solution must be fast for **every** shape, so its cost should depend on the total, not on how the parcels are split into vans.

The shape of the solution, before we know it:

```
stops(vals) -> number of different values in vals
called once per van
```

### Questions about the input

- How many vans? **From 1 to 10^5.**
- How many parcels in one van? **At least 1.** One van can have all 2 · 10^5 parcels, if it is the only van.
- How big is a PIN code? **From 1 to 10^6.** An array of 10^6 + 1 small numbers is only a few MB.
- How many numbers in all? At most 10^5 counts n plus 2 · 10^5 PIN codes. Reading them is cheap if the reading is fast.

### Questions about the output

- How many lines? **Exactly t**, one per van, in input order.
- What is the smallest answer? **1**, because every van has at least 1 parcel.
- What is the largest? The number of parcels in the van, when all of them are different.

## Coming Up With The Solution

Let's try a few vans by hand.

**Example 1:** vans `5 2 5`, `5 7`, `1 1 1 1` → 2, 2, 1.

**Why this example?** It is the sample. The PIN code 5 appears in 2 different vans. If anything about van 1 is left over when we start van 2, the answer for van 2 will be wrong.

**Example 2:** vans `4 4`, `4 4`, `4 4` → 1, 1, 1.

**Why this example?** Every van is the same. A method that forgets to clean up between vans prints 1, 0, 0: from van 2 on, the code 4 already looks seen.

**Example 3:** 10^5 vans with 1 parcel each → 10^5 lines of 1.

**Why this example?** It is the case with the most vans. Each van is tiny, so any work that does not depend on the size of the van, like clearing a big table, is multiplied by 10^5.

**Example 4:** 1 van with 2 · 10^5 parcels.

**Why this example?** It is the case with the biggest van. Any work that grows faster than the van's size, like comparing every pair, would show up here.

Observations:

- For one van, the natural tool is a **marker table**: an array `seen` of size 10^6 + 1, where `seen[v]` says whether we have already met PIN code v in this van.
- The table must look **empty** when a new van starts.
- So the whole question is: **how do we make the table empty again, cheaply?**

### Brute force

Here is the marker idea for one van:

```
count = 0
for each v in the van's list:
    if seen[v] is 0:
        seen[v] = 1
        count = count + 1
answer = count
```

Each PIN code is marked the first time it appears, and counted then. A repeat finds the mark and is skipped. On `5 2 5`, the 5 is marked and counted, the 2 is marked and counted, the second 5 finds its mark, and the answer is 2.

Now the next van. The simplest way to start clean is to clear the whole table before each van:

```
for each van:
    set all 10^6 + 1 slots of seen to 0
    count as above
```

This is correct. Now count the steps, as this chapter teaches. Clearing costs 10^6 + 1 steps, **per van**. Counting costs n steps for a van with n parcels. Over all vans that is:

```
clearing: t * (10^6 + 1)    up to 10^5 * 10^6 = 10^11
counting: sum of n          up to 2 * 10^5
```

Let's put the 3 shapes from above into this count:

```
shape                      t        clearing        counting
1 van, 200000 parcels      1        10^6            2 * 10^5
1000 vans, 200 each        1000     10^9            2 * 10^5
100000 vans, 2 each        100000   10^11           2 * 10^5
```

The same total of parcels, but the clearing cost grows with t. The first shape is fast, the second is already at the edge of 1 second, and the third is hopeless.

The clearing dominates completely, and it does not care how small the vans are. In Example 3, every van holds 1 parcel, yet each one pays for 10^6 slots. In C++ with `memset` on an `int` table, that is 4 MB of memory per van, about 4 · 10^11 bytes in all. `memset` is very fast, but not that fast: on our machine this version took about 19 seconds on that test. The time limit is 1 second.

> **Note:** "The sum of n is at most X" means the setter allows work proportional to X over the whole input. Any step that costs something **per test case**, independent of n, is multiplied by t. With t = 10^5, even 10^4 steps per test is 10^9.

In Python the same mistake often looks innocent: `seen = [0] * 1000001` inside the loop over vans. It builds a fresh list of 10^6 + 1 zeros for each van. That is the same 10^11 steps in disguise, and far slower than in C++.

So the brute force is correct but too slow. It is still useful: it shows us the real cost is in the cleaning, not in the counting.

### Optimal

Look at what one van really does to the table. It sets `seen[v] = 1` only for the PIN codes **in its own list**. Every other slot is still 0. So to make the table empty again, we only need to undo those few marks. And we know exactly which slots they are: the van's own list tells us.

```
make seen once, all 0
for each van with list vals:
    count = 0
    for each v in vals:
        if seen[v] is 0:
            seen[v] = 1
            count = count + 1
    for each v in vals:
        seen[v] = 0
    print count
```

The second loop walks the same list again and sets each used slot back to 0. A PIN code that appeared several times is set to 0 several times, which is harmless. After the loop, every slot the van touched is 0 again, and every other slot was never touched. So the table is completely empty, exactly as at the start.

Let's run it on Example 1:

```
van 1, list 5 2 5:  mark 5 (count 1), mark 2 (count 2), 5 is marked: skip
                    unmark 5, unmark 2, unmark 5        -> answer 2
van 2, list 5 7:    5 is unmarked again: mark 5 (count 1), mark 7 (count 2)
                    unmark 5, unmark 7                  -> answer 2
van 3, list 1 1 1 1: mark 1 (count 1), 3 skips
                    unmark 1 four times                 -> answer 1
```

Now count the steps. Each van with n parcels costs n steps to count and n steps to clean. Over all vans that is 2 · (sum of n) ≤ 4 · 10^5 steps. The table is made **once**, which costs 10^6 steps one time, not once per van. So the total is about 1.4 · 10^6 steps, whatever t is. The 10^11 is gone.

**Why does the reset matter at all?** Let's see the tempting shortcut: make the table once and **never** clean it, since "a parcel is a parcel". **But this gives the wrong answer!** On Example 1, van 2 finds 5 already marked from van 1. It counts only 7 and prints 1 instead of 2. On Example 2, it prints 1, 0, 0. The table has to be empty at the start of each van, and our second loop is what makes it so, cheaply.

Does the order of the cleanup matter? No. Each step of the second loop only writes a 0, and writing a 0 into a slot that is already 0 changes nothing. So we could also clean in reverse order, or clean during the next van's reading. Walking the same list in the same order is just the simplest.

Sometimes the input does not give you the list of touched cells for free. For example, a search on a grid may visit cells in an order that is not stored anywhere. Then keep your own list: each time you mark a cell, also push its index onto a vector `touched`. At the end of the test, walk `touched`, clear those cells, and empty the vector. The cost is again proportional to what the test really did.

> **Note:** "Undo what you changed" is a general trick. Whenever a test case touches only a few cells of a big structure, clean those cells, not the whole structure. Keep a list of what you touched if the input does not already give you one.

**A second cheap way: stamps.** Instead of 0 and 1, store in `seen[v]` the number of the van that last marked it. Van k counts v as new when `seen[v] != k`, and then sets `seen[v] = k`. A mark from an older van has a smaller number, so it simply does not count, and nothing ever needs cleaning. This uses an `int` table instead of a `bool` table, but saves the second loop. Both ways cost O(sum of n).

**What about a hash set per van?** In Python, `len(set(vals))` is correct and fast here, because building a set costs about n steps. A new empty set costs almost nothing, unlike a new list of 10^6 + 1 zeros. In C++, an `unordered_set` per van also works, and so does sorting each list and counting where the value changes, in O(n log n) per van. They all pass. The marker table is shown because it is the fastest, and because it teaches the cost of cleaning, which you will meet again with bigger structures.

**Memory:** the table has 10^6 + 1 slots. As `bool` in C++ or `boolean` in Java that is about 1 MB. As `int` it would be 4 MB. Both are far below 256 MB. Python's list of small numbers takes about 8 MB, which is still fine.

## Writing The Solution

Sanity checks before the code:

- Is the table made **once**, outside the loop over vans?
- After each van, are **only the van's own PIN codes** set back to 0?
- Is the table of size **10^6 + 1**, so that index 10^6 is valid?
- Is the input read fast? There can be 3 · 10^5 numbers and 10^5 output lines. In C++ turn off sync; in Java avoid `Scanner`; build the output in one string and print once.

[[code-tabs]]

The C++ and Java code is the same line by line: one `bool` / `boolean` table, one loop to mark and count, one loop to unmark. In Python the table is a module-level list, made once. In JavaScript it is a `Uint8Array` of size 10^6 + 1, also made once.

> **Note:** If your solution passes the samples but gets TLE on a test with many tiny cases, look for anything you do **per test** that does not depend on n: clearing arrays, building big tables, even printing with `endl`. That is the cost that t multiplies.

## Testing / Reflection

Let's run the code on 2 vans, `5 2 5` and `5 7`, and watch the marks being set and cleaned.

[[visual:vans-dry-run]]

In van 1, the 5 and the 2 are new, so the count goes to 2. The second 5 is already marked and is skipped. Then the cleanup loop sets the slots of 5, 2 and 5 back to 0. In van 2, the 5 is new again, because its mark was removed, and so is the 7. The count is 2. Without the cleanup, the 5 would still be marked from van 1, and van 2 would get 1.

On the test with 10^5 vans of 1 parcel each, this code runs in a few tens of milliseconds in C++. The version that clears the whole table took about 19 seconds on the same test. The 2 programs differ in 1 loop, and the answers they print are the same. Only the cleaning cost differs, by a factor of more than 1000.

**Time complexity:** O(sum of n) for the vans, plus O(10^6) once for making the table: about 1.4 · 10^6 steps in all. Clearing the whole table per van was O(t · 10^6), up to 10^11.

**Space complexity:** O(10^6) for the table, made once.

Interesting observations:

- **The sum limit sets the budget.** The work allowed is proportional to the total size of all tests, not to t times the largest test.
- **Per-test overhead is the hidden cost.** Clearing 10^6 slots looks cheap once and is deadly 10^5 times.
- **A van knows its own footprint.** The list of PIN codes is exactly the list of slots to clean.

How we tested it:

- The brute force, a fresh Python `set` for every van, checked every small case.
- 10^5 vans with 1 parcel each catch clearing the whole table per van, in C++ and in Python.
- Many vans that share the same few PIN codes catch a missing reset.
- 1 van with all 2 · 10^5 parcels tests the biggest single list.

Common mistakes:

- Clearing or rebuilding the whole table for every test case.
- Not cleaning at all between test cases.
- A table of size 10^6, so that PIN code 10^6 is out of range.
- Slow input or output with 10^5 test cases.

Related problems in this chapter: `test-case-budget` (counting the total work of an input with many test cases) and `count-inversions-small` (where the limit allows O(n^2) for 1 input, a different kind of budget).

Interview follow-ups:

- **What if each van asks for the most common PIN code?** Use a count table instead of marks: `cnt[v]` += 1, and track the best as you go. Clean up the same way, by walking the list and setting each `cnt[v]` back to 0.
- **What if each van asks how many PIN codes appear exactly once?** Use a count table. First walk the list and add 1 to `cnt[v]` for each parcel. Then walk it again and count the parcels whose `cnt[v]` is 1. Such a PIN code has only 1 parcel, so it is counted exactly once. A third walk sets every `cnt[v]` back to 0. Still O(n) per van.
- **What if PIN codes could be up to 10^18?** A table is impossible. Use a hash set per van, or sort the van's list. Both cost about n or n log n per van, so the total is still fine.
- **What if t is 10^5 but the sum of n has no limit?** Then one input can be huge, and no method can avoid reading it. The sum limit exists so that reading the input itself is cheap.
- **How does a stamp table compare?** It saves the cleaning loop, but if the number of test cases were very large, the stamps would need a big enough type. With t ≤ 10^5, an `int` stamp is plenty.

**Revision card:** sum of n ≤ 2 · 10^5 → total work O(sum of n). One marker table of size 10^6 + 1, made once. Per test: mark and count, then unmark only that test's values. Clearing 10^6 slots per test is 10^11 for 10^5 tests; no reset makes later tests count too few.

**Count the work over the whole input. A small cost paid once per test case is not small when there are 10^5 test cases.**
