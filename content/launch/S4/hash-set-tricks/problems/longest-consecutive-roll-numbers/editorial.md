## Problem

**Given `n` roll numbers in any order, some of them repeated, find the length of the longest run of consecutive integers `r, r + 1, ..., r + L - 1` that all appear among them.**

```
Input:
9
12 5 13 7 11 6 12 20 8

Output:
4
```

The different roll numbers are 5, 6, 7, 8, 11, 12, 13 and 20. The numbers 5, 6, 7 and 8 form a run of 4. The numbers 11, 12 and 13 form a run of 3. The number 20 stands alone, a run of 1. The longest run has length 4, so we print 4. The second copy of 12 changes nothing.

## Understand The Problem

Let's not jump to code. A clear picture of the task saves us from the easy mistakes.

A **run** is a block of integers with no hole in it: `r, r + 1, r + 2, ..., r + L - 1`. Every number of the block must be in the pile at least once. Its **length** is `L`, the count of numbers in the block. We want the **largest `L`**.

3 details decide the answer:

- **The order of the input does not matter.** The copies lie in the pile in any order. 5 can come after 8, and the run 5 to 8 still counts. So we are not looking for a stretch of neighbouring positions in the list; we are looking for a block of **values**.
- **Repeats do not help.** Two copies of 12 are still the single roll number 12. A run of 3 numbers stays a run of 3, however many copies each number has.
- **A single number is a run of length 1.** Since `n ≥ 1`, the answer is always at least 1.

Let's write the shape of the program before we know the method:

```
read the n roll numbers -> find the longest block r, r+1, ..., r+L-1 of values that are all present -> print L
```

We do not know the method yet, but we know the input, the output and the job in between.

> **Note:** In an interview, ask "Are the numbers sorted? Can they repeat?" before you start. Here the answers are "no" and "yes", and each answer rules out a tempting shortcut: you cannot walk neighbouring positions, and you cannot assume every value is new.

### Questions about the input

- How many roll numbers? **From 1 to 10^5.**
- Are they sorted? **No.** Any order.
- Can they repeat? **Yes.** A roll number can appear many times.
- How big is a roll number? **From 1 to 10^9.** So we cannot make an array with one box per possible roll number: 10^9 boxes is far too much memory.
- Does `x + 1` overflow? **No.** The largest is 10^9 + 1, and a 32-bit `int` holds up to about 2.1 · 10^9.

### Questions about the output

- What do we print? **One integer, the length `L`.** Not the run itself, not its first number.
- Is there always an answer? **Yes.** Any single roll number is a run of length 1.
- Can the answer be 0? **No.** It is between 1 and the number of different roll numbers.

The questions are short, but they shape the code. "Values up to 10^9" kills the idea of a big boolean array. "Repeats allowed" warns us that a list of `n` items may hold far fewer different numbers.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `12 5 13 7 11 6 12 20 8` → `4`.

**Why this example?** It has 3 runs of different lengths (4, 3 and 1), the numbers are shuffled, and 12 appears twice. It is small enough to hold in your head and still shows every feature of the task.

**Example 2:** `7 7 7 7 7` → `1`.

**Why this example?** Every copy is the same roll number. There is only 1 different number, so the longest run is 1. A program that counts copies instead of different numbers prints 5 here.

**Example 3:** `1000000000 3 999999999 1 2 999999998 999999996` → `3`.

**Why this example?** The values are huge and far apart, so no array indexed by roll number can hold them. The run 999999998, 999999999, 1000000000 ends at the largest number in the input, and 999999996 is cut off from it by the missing 999999997.

Let's start from index 0 on Example 1 and think the way a person does with a pile of copies. Take the first copy, 12. Is 11 there? Yes. Is 10 there? No. So the run that holds 12 starts at 11. Is 13 there? Yes. Is 14? No. So that run is 11, 12, 13, length 3. Next copy, 5. Is 4 there? No, so 5 starts a run. 6, 7, 8 are there, 9 is not: length 4. And so on.

Observations:

- **Every number belongs to exactly 1 run.** The runs split the different numbers into blocks with no overlap.
- **A run is fixed by its first number.** If `x` is in the pile and `x - 1` is not, then `x` is the start of a run. From there we only walk up.
- **The only question we ever ask is "is this number in the pile?"** We ask it for `x - 1` and for `x + 1, x + 2, ...`. That is exactly the question a hash set answers in O(1) on average.
- **Repeats must be ignored.** If we work on the list with its repeats, the same run can be walked many times.

### Brute force

The plain way: for every roll number `x` in the list, count how many of `x, x + 1, x + 2, ...` are in the list, and keep the largest count. To answer "is `x + k` in the list?" without any data structure, we scan the whole list.

```
best = 0
for each x in the list:
    length = 0
    while (x + length) appears somewhere in the list:   // a scan of n items
        length = length + 1
    best = max(best, length)
print best
```

It is clearly correct: the run that contains the answer has a first number `r`, and when the loop reaches `r` it walks up the whole run and finds `L`.

How slow is it? The outer loop runs `n` times. The inner `while` runs up to `L + 1` times, and each check scans `n` items. In the worst case all `n` numbers form 1 run, so the work is about `n · n · n / 2`. For `n = 10^5` that is **5 · 10^14 steps**, hopeless. This is our `brute.py`, and it only checks the small tests.

A better first try sorts the numbers. After sorting, a run sits side by side: `5 6 7 8 11 12 12 13 20`. One pass compares each number with the one before it. That is O(n log n), and it is a fine answer (our C program does exactly this). But this chapter is about sets, and the set version is shorter, needs no sort, and shows a trick we will use again. Let's build it.

### Optimal

Step 1: put every roll number into a **hash set**, `have`. Now "is `v` in the pile?" is `have.count(v)` in C++ or `have.contains(v)` in Java, O(1) on average. The set also removes repeats for free.

Step 2: the tempting idea is "for every `x` in the set, walk up while `x + 1, x + 2, ...` are present". **But this is too slow!** Picture the input `1 2 3 ... 100000`, 1 run of length 10^5. From 1 we walk 10^5 steps. From 2 we walk `10^5 - 1` steps. From 3, `10^5 - 2`. The total is about `10^5 · 10^5 / 2 = 5 · 10^9` set lookups. Each run of length `L` costs `L · L / 2`. The lesson: walking from every number repeats the same work for every number inside a run.

Step 3: walk **only from the start of a run**. `x` is a start exactly when `x - 1` is not in the set. If `x - 1` is present, then the run through `x` started lower down, and it will be counted from its real start. So:

```
for each x in have:
    if (x - 1) is not in have:          // x starts a run
        y = x
        while (y + 1) is in have: y = y + 1
        best = max(best, y - x + 1)
```

Why is this fast? Each run is walked **once**, from its start. A run of length `L` costs `L` lookups for its walk. All runs together have as many numbers as the set, at most `n`. So the walks cost at most `n` lookups in total, plus 1 lookup of `x - 1` for each `x`. The whole loop is O(n), even though it has a `while` inside a `for`. The `while` steps add up across the whole run of the program; they do not multiply.

Let's walk Example 1. The set is `{5, 6, 7, 8, 11, 12, 13, 20}`; the second 12 has vanished.

- `x = 5`: is 4 there? No, so 5 starts a run. 6 is there, 7 is there, 8 is there, 9 is not. The run is 5 to 8, length 4. `best = 4`.
- `x = 6`: 5 is there, so 6 is not a start. Skip it, no walk.
- `x = 7`, `x = 8`: the same, skipped.
- `x = 11`: 10 is missing, so 11 starts a run. 12 and 13 are there, 14 is not. Length 3. `best` stays 4.
- `x = 12`, `x = 13`: skipped.
- `x = 20`: 19 is missing, so 20 starts a run. 21 is missing. Length 1.

We print 4. Count the work: 8 checks of `x - 1`, and the walks took 3 + 2 + 0 = 5 extra steps. That is 13 lookups for 8 numbers.

**Why is it correct?** Every run has exactly 1 start, the number whose `x - 1` is missing. The loop meets every number of the set, so it meets every start, and from that start the `while` walks exactly to the end of the run. So every run's length is computed once, and `best` is the largest of them.

Now the other wrong turns.

The first is a repeat inside the sorted version. A learner sorts and writes "if `a[i] == a[i - 1] + 1` then `cur++`, else `cur = 1`". On `5 5 6 6 7 7 9` the sorted list is `5 5 6 6 7 7 9`. At the second 5 the test fails, so `cur` drops to 1. The program prints 2, but 5, 6, 7 is a run of 3. **A repeat is not a gap.** The fix is to skip `a[i] == a[i - 1]` before the other tests.

The second is forgetting the last run in the sorted version. If `best` is updated only when a run breaks, the run that holds the largest number never breaks, so it is never compared. On `1 2 3 10 11 12 13 14` that prints 3 instead of 5. Update `best` at every step, or once more after the loop.

The third looks right and is the subtle one: walk only from starts, but loop over the **list** instead of the set. If the first number of a long run appears 50000 times in the list, the program walks that run 50000 times. With a run of 50000, that is 2.5 · 10^9 lookups. Looping over the set, each start appears once.

> **Note:** A `while` inside a `for` is not automatically O(n^2). Ask "how many times can the inner step run over the whole program?" Here each number is stepped over at most once, so the total is O(n). This is the same counting you will use for two pointers and for many graph walks.

**C++: `unordered_set<int>`, walk from starts.**

```cpp
unordered_set<int> have;
have.reserve(2 * n);
for (int v : a) have.insert(v);
int best = 0;
for (int x : have) {
    if (!have.count(x - 1)) {
        int y = x;
        while (have.count(y + 1)) y++;
        best = max(best, y - x + 1);
    }
}
cout << best << "\n";
```

`reserve(2 * n)` sets the bucket count once, so the set does not rehash again and again while we insert. `count` returns 0 or 1 for a set, so `!have.count(x - 1)` reads as "`x - 1` is missing".

**Java: `HashSet<Integer>`, the same idea.**

```java
HashSet<Integer> have = new HashSet<>(2 * n);
for (int i = 0; i < n; i++) have.add(in.nextInt());
int best = 0;
for (int x : have) {
    if (!have.contains(x - 1)) {
        int y = x;
        while (have.contains(y + 1)) y++;
        best = Math.max(best, y - x + 1);
    }
}
System.out.println(best);
```

Java stores `Integer` objects in the set, so each lookup boxes an `int`. With `n ≤ 10^5` that is fine. The initial capacity `2 * n` plays the same role as `reserve` in C++.

## Writing The Solution

If the start rule is clear, the code is short. Sanity checks first:

- Does the loop go over the **set**, not the list, so repeats do not repeat the work?
- Is the start test `x - 1` **missing**, not `x + 1` missing? (Walking down from run ends also works, but then the walk must go down. Mixing the two is a bug.)
- Is the length `y - x + 1`, counting both ends?
- Does `best` start at 0 and get updated for **every** run, including the last one?
- In C, where there is no hash set, are repeats skipped after sorting?

[[code-tabs]]

The Python, C++, Java and JavaScript programs build a hash set and walk from every start. The C program sorts with `qsort` and makes 1 pass: a repeat is skipped, the next number grows the run, anything else starts a new run, and `best` is checked at every step. Java reads with the `In` reader, because `Scanner` is slow on 10^5 numbers.

## Testing / Reflection

Let's run the code on Example 1 and watch the walks happen only from run starts.

[[visual:roll-run-dry-run]]

The set holds 8 different numbers. 3 of them start a run: 5, 11 and 20. Only these 3 walk, with 3, 2 and 0 steps. The best is 4.

**Time complexity:** O(n) on average. Building the set is `n` inserts. The loop does 1 lookup of `x - 1` for each different number, and the walks together step over each different number at most once. The sorting version is O(n log n), which is also fast enough here.

**Space complexity:** O(n) for the set.

Interesting observations:

- **A run is named by its start.** "`x - 1` is missing" picks exactly 1 number per run.
- **Nested loops can still be linear.** Count the inner steps over the whole program, not per outer step.
- **A set removes repeats for free,** and that matters here: repeats are what make the list-based loop slow and the sorted loop wrong.
- **Sorting is the other road.** O(n log n), no hashing, and in C it is the natural choice. A set wins only on the log factor, and on how short the code is.
- **Values, not positions.** The run is a block of numbers, and where they sit in the list does not matter.

How we tested it:

- The brute force checked every small test.
- Tests where the longest run has many repeats inside catch the sorted loop that treats a repeat as a gap.
- Tests where the longest run ends at the largest number catch the loop that forgets the last run.
- 1 run of 10^5 different numbers makes "walk from every number" do 5 · 10^9 lookups.
- A run of 50000 whose first number is repeated 50000 times makes "loop over the list" do 2.5 · 10^9 lookups.
- Tests with values near 10^9, a single number, and all copies equal cover the edges.

Common mistakes:

- Walking up from every number instead of only from starts.
- Looping over the list with its repeats instead of over the set.
- Treating a repeat as a break in the sorted version.
- Updating the best only when a run breaks, so the last run is lost.
- Printing `y - x` instead of `y - x + 1`.
- Trying a boolean array of size 10^9.

Related problems in this chapter: `run-after-one-new-card` (the same runs, but you may add 1 number to join 2 of them), `next-number-present-count` (the same "is `x + 1` there?" question, asked for every copy), and `distinct-cells-on-walk` (a set of pairs instead of a set of numbers).

Interview follow-ups:

- **What if you must print the run itself?** Keep the start `x` together with `best`, and print `x, x + 1, ..., x + best - 1`.
- **What if numbers arrive one by one and you must report the longest run after each one?** Keep, for each run, its 2 ends in a map; a new number may join the run ending at `v - 1` and the run starting at `v + 1`. Each arrival is O(1) on average.
- **What if the values are small, say up to 10^6?** A boolean array of size 10^6 + 2 is simpler and faster than a hash set. Then 1 pass over the array finds the longest block of `true`.
- **What if the numbers do not fit in memory?** Sort them on disk in chunks and merge; the sorted version needs only the previous number and the current run.
- **What if the step is 2 instead of 1, like roll numbers 2, 4, 6, 8?** The same idea works with `x - 2` for the start test and `y + 2` for the walk.

**Revision card:** put the numbers in a hash set; `x` starts a run when `x - 1` is missing; walk `y` up while `y + 1` is present; length `y - x + 1`; loop over the set, not the list; O(n) on average.

**When a nested loop looks quadratic, count each inner step across the whole program: start every walk only where it truly begins, and each element is visited once.**
