## Problem

**Given `n` register lines, each a date `DD-MM-YYYY` and a code, print the lines from the oldest date to the newest; lines with the same date stay in input order.**

```
Input:
5
12-03-2021 rk
05-11-2019 ab
12-03-2021 dl
28-02-2020 mz
01-01-2021 pq

Output:
05-11-2019 ab
28-02-2020 mz
01-01-2021 pq
12-03-2021 rk
12-03-2021 dl
```

The year decides first: 2019, then 2020, then the 3 files from 2021. Inside 2021, January comes before March. rk and dl were both opened on 12-03-2021, so they keep their register order: rk, then dl.

## Understand The Problem

Let's not jump to code. Dates look like text, and sorting text is 1 library call. But the way we **write** a date in India is not the way time **runs**. Let's read the statement slowly.

Break the statement into parts:

- **A date is written day first.** `12-03-2021` means 12 March 2021: day, then month, then year.
- **Time runs year first.** Any day in 2020 is older than any day in 2021, whatever the day and month are. Only inside 1 year does the month matter, and only inside 1 month does the day matter.
- **Equal dates keep input order.** If 2 files have the same date, the one higher in the register goes first. The code does **not** decide.
- **Lines are printed unchanged.** We only change their order, never their text.

The shape of the solution, before we know it:

```
read the lines -> turn each date into something that sorts like time -> sort, keeping ties in order -> print the lines
```

> **Note:** "Equal items keep their input order" is called a **stable** sort. Whenever a statement says "if 2 items tie, keep the order of the input", it is asking for stability. Write that word down; it changes which library call you may use.

### Questions about the input

- How many files? **From 1 to 3 · 10^4.**
- Which dates? **Real calendar dates from 01-01-1900 to 31-12-2100.** The day always has 2 digits, the month 2, the year 4. So the day is always at characters 0 and 1, the month at 3 and 4, and the year at 6 to 9.
- Can codes repeat? **Yes.** 2 lines can even be exactly the same.

### Questions about the output

- How many lines? **`n`**, the same lines as the input.
- Is the order unique? **Yes.** Different dates are ordered by time; equal dates by their place in the input.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's order a few small registers by hand.

**Example 1:** `12-03-2021 rk`, `05-11-2019 ab`, `12-03-2021 dl`, `28-02-2020 mz`, `01-01-2021 pq` → `ab mz pq rk dl`.

**Why this example?** It has 3 different years, 2 different months inside 2021, and 1 tie: rk and dl on the same day. In the tie the code order (dl before rk) is the opposite of the input order (rk before dl). So a program that breaks ties by code, or that does not keep ties in order, prints the wrong line first.

**Example 2:** `01-12-2024 x`, `31-01-2025 y`, `15-06-2024 z` → `z x y`.

**Why this example?** Read as text, the 3 dates start with 01, 31 and 15, so text order would give x, z, y. But in time, June 2024 comes first, then December 2024, then January 2025. The day is the **least** important part, and text looks at it first.

**Example 3:** `29-02-2024 leap`, `29-02-2000 old`, `01-03-2000 next`, `28-02-2100 far` → `old next leap far`.

**Why this example?** 29-02-2000 is 1 day before 01-03-2000, although 29 is much bigger than 1. It also shows leap days: 2000 and 2024 have a 29 February, 2100 does not. Our code never has to check that, because the input is always a real date, but the tests use such dates.

What did we do by hand each time? We looked at the **year** first. Only if the years were equal, the **month**. Only if both were equal, the **day**. And if all 3 were equal, we kept the register order. That is the order of a dictionary, with "letters" year, month, day: **lexicographic order on (year, month, day)**.

Observations:

- Time order is (year, month, day), compared in that order.
- Text order of `DD-MM-YYYY` is (day, month, year), because the characters are compared from left to right and every part has a fixed width.
- So the text is in the wrong order for sorting. We must take it apart and put the parts back together year first.

### Brute force

The plain way is how you would shelve files by hand: take the files one by one, and slide each new file to the left past every file that is **strictly newer**. Never slide it past a file with the same date.

```
shelf = empty
for each file f in input order:
    k = end of shelf
    while k > 0 and date of shelf[k - 1] is after date of f:
        k = k - 1
    insert f at position k
```

This is **insertion sort**. Comparing dates as (year, month, day) is clearly correct, and because we stop at equal dates, files from the same day keep their input order. It needs up to n · (n − 1) / 2, about 4.5 · 10^8 steps for n = 3 · 10^4. Too slow for the big tests, but a good check for small ones.

The first tempting shortcut is to sort the lines as plain text, because "the dates already look sortable". **But this gives the wrong answer!** Text compares the 1st character, then the 2nd, and so on. For `DD-MM-YYYY` the 1st characters are the day. So Example 2 comes out as `01-12-2024 x`, `15-06-2024 z`, `31-01-2025 y`: December before June. And there is a second bug hiding in the same line: sorting the whole line breaks ties by the code. In Example 1, text order puts `12-03-2021 dl` before `12-03-2021 rk`, but the register says rk first.

The second tempting shortcut is to parse the date, but build the number in reading order: day · 10^6 + month · 10^4 + year. It is a real number, and the sort is a real sort, but the **key order** is still day first. Every file from the 1st of any month lands before every file from the 2nd. It fails Example 2 and Example 3 in the same way as text order. Parsing helps only if the year gets the most weight.

Let's see it fail on Example 3. The day-first keys are 29022024 for leap, 29022000 for old, 1032000 for next and 28022100 for far. Sorted, that is next, far, old, leap. So 01-03-2000 comes first, and the year 2100 lands in 2nd place. The numbers are right; the weights are wrong.

### Optimal

So we build 1 number per date with the year on top:

key = year · 10^4 + month · 100 + day.

For 12-03-2021 that is 2021 · 10^4 + 3 · 100 + 12 = 20210312. Written out, the key is just the date as YYYYMMDD.

Why does comparing keys compare dates in time order? The part month · 100 + day is at most 12 · 100 + 31 = 1231, which is less than 10^4. So if 2 years differ by even 1, the keys differ by at least 10^4 − 1231 in the same direction, and the month and day cannot undo it. In the same way, day is at most 31, less than 100, so inside 1 year the month always wins over the day. And if year, month and day are all equal, the keys are equal. The largest key is 21001231, far inside an `int`.

**Parse once, not in the comparator.** A sort calls the comparator about n · log2(n) times, about 4.5 · 10^5 times for n = 3 · 10^4. If the comparator parses 2 date strings on every call, that is about 9 · 10^5 parses, and in Java each `substring` makes a new object. Parsing each date once, before the sort, costs only n parses. The comparator then compares 2 `int`s. This pattern has a name: **decorate, sort, undecorate**. Attach a key, sort by it, then use the original data.

**C++: `stable_sort` with a lambda.** We keep the keys in `key[i]` and the original lines in `line[i]`, and sort an index array:

```cpp
vector<int> order(n);
iota(order.begin(), order.end(), 0);
stable_sort(order.begin(), order.end(), [&](int i, int j) { return key[i] < key[j]; });
```

The lambda captures `key` by reference, `[&]`, so nothing is copied. It says "file i goes before file j when its key is smaller". That rule is strict: for equal keys both directions are false. So `stable_sort` treats files with equal dates as equal, and its promise is that equal items keep their starting order. `order` starts as 0, 1, 2, …, the input order. So ties come out in input order, exactly as the register wants.

Why not plain `sort`? `std::sort` is fast but **not stable**. With the same lambda it may put dl before rk. To use `sort`, the rule must include the position: `return key[i] != key[j] ? key[i] < key[j] : i < j;`. Then no 2 files are ever equal, and stability does not matter. Both ways are correct; `stable_sort` says the intent more directly. It uses a merge sort with extra memory, and still runs in O(n log n).

> **Note:** On tiny inputs `std::sort` often looks stable, because for about 16 items or fewer it ends with insertion sort, which keeps ties in order. The bug then shows up only on big tests. Never trust a small test to prove a sort is stable.

**Java: `Arrays.sort` on objects is stable.** The positions go in an `Integer[]`, and the comparator reads the keys:

```java
Arrays.sort(order, (i, j) -> Integer.compare(key[i], key[j]));
```

Java's documentation promises that `Arrays.sort` on an array of **objects** is stable; it uses a merge sort called TimSort. So equal keys keep the input order with no extra rule. `Integer.compare` returns a negative number when `key[i]` is smaller, so older files go first. A subtraction `key[i] - key[j]` would also fit here, because keys are below 2.2 · 10^7, but `Integer.compare` is the safe habit. Note: `Arrays.sort` on an `int[]` is **not** stable, but for bare numbers that cannot matter; you cannot tell 2 equal `int`s apart.

You do not have to pack the key into 1 number. A tuple (year, month, day) in Python, or a `tuple<int, int, int>` in C++, compares field by field in exactly the same order. The packed `int` is just smaller and faster to compare, and it is easy to print while debugging: 20210312 reads like the date itself.

**Python, JavaScript and C.** Python's `sort` is always stable, so `rows.sort(key=lambda r: r[0])` with rows (key, date, code) is the whole solution. Modern JavaScript's `sort` is stable too, but the reference compares the position as well, `a.key - b.key || a.i - b.i`, so it does not depend on that. C's `qsort` gives no stability promise, so the reference stores the position in each struct and compares it after the key.

Let's check the plan on Example 2. The keys are 20241201 for x, 20250131 for y and 20240615 for z. Sorted: 20240615, 20241201, 20250131, so the lines are z, x, y. Correct.

## Writing The Solution

If the key is clear, the code is short. Sanity checks first:

- Is the key built **year first**: year · 10^4 + month · 100 + day?
- Are the characters taken from the right places: day at 0, month at 3, year at 6?
- Is each date parsed **once**, before the sort?
- Is the sort stable (`stable_sort`, Java objects, Python), or does the rule include the position?
- Do we print the original line, not a rebuilt one?
- Is the output built in 1 string and printed once?

[[code-tabs]]

The C++ and Java code have the same 3 parts: parse each line into a key and keep the line, sort the positions by key while keeping ties in order, print the lines. The C++ reader takes the whole input with 1 `fread` and splits it into words; a small helper turns a few characters of the date into a number, like `digits(date, 6, 4)` for the year. Java reads each line with `BufferedReader` and uses `Integer.parseInt` on substrings, once per file. A leading zero is no problem: `Integer.parseInt("03")` is 3, and the C++ helper simply starts from 0 and adds digit by digit. C keeps the key, the position and the text in a `struct`, and its `qsort` compare function checks the key, then the position.

> **Note:** If dates were written `YYYY-MM-DD` (the ISO 8601 format), plain text order would already be time order, because the year would come first and every part has a fixed width. That is why computers, file names and databases prefer that format. With `DD-MM-YYYY` you must build the key yourself.

## Testing / Reflection

Let's run the code on Example 1. We watch each date become a key, the stable sort, and the shelf as it is filled.

[[visual:dates-dry-run]]

The keys are 20210312 for rk, 20191105 for ab, 20210312 for dl, 20200228 for mz and 20210101 for pq. Sorted: 20191105, 20200228, 20210101, and then the 2 files with 20210312. They tie, so the stable sort keeps rk (line 1) before dl (line 3). The shelf is ab, mz, pq, rk, dl.

**Time complexity:** O(n) to parse all dates, O(n log n) for the sort, about 4.5 · 10^5 comparisons for n = 3 · 10^4, each comparing 2 `int`s. Printing is O(n).

**Space complexity:** O(n) for the keys, the lines, the positions and the output; `stable_sort` may use O(n) extra memory for merging.

Interesting observations:

- **Text order is not time order** when the most important part is written last. Build a key that puts the most important part on top.
- **A key with gaps can pack several fields into 1 number.** Multiply each field by a number bigger than everything below it: 10^4 is more than 1231, and 100 is more than 31.
- **Ties need a decision.** Either a stable sort, or the position inside the rule. Leaving it to luck works on small tests and fails on big ones.

How we tested it:

- The brute force, an insertion sort that never moves a file past an equal date, checked every small test.
- Dates where the day order is the opposite of the time order catch text sorting and the day-first key.
- Many files on the same few days, with codes in random order, catch an unstable sort and a sort that breaks ties by code.
- Leap days, century ends and the 2 extreme dates check the key at the edges.

Common mistakes:

- Sorting the date strings as text.
- Building the key in reading order, day first.
- Using `std::sort` without the position, and seeing it pass the samples.
- Parsing the date inside the comparator, again and again.
- Printing a rebuilt date that lost a leading zero, like `5-11-2019` instead of `05-11-2019`.

Related problems in this chapter: `stable-roll-call` (keeping the input order of equal keys) and `event-schedule-sort` (sorting events by a time key).

Interview follow-ups:

- **What if the files must go newest first, but files from the same day still keep register order?** Change only the rule: `return key[i] > key[j];` with `stable_sort`. Do **not** sort oldest first and reverse the result, because reversing also reverses every tie.
- **What if files from the same day should go by code instead of register order?** Then the tie is decided by the statement, not by the input. Put the code into the rule as the 2nd level: compare the keys, and if they are equal, compare the codes. The sort no longer needs to be stable, because the rule decides every pair except fully equal lines.
- **What if each line also has a time, `HH:MM`?** Extend the key: key · 10^4 + hours · 100 + minutes. It is now up to about 2.1 · 10^11, so it needs a `long long` in C++ and a `long` in Java.
- **What if the month is written as a word, like `12-Mar-2021`?** Map the 3 letters to 1 to 12 with a small table, then build the same key.
- **What if the dates can be invalid, like 31-04-2023?** Check each date while parsing: the month must be 1 to 12, and the day at most the length of that month, with February 29 only in leap years (divisible by 4, except years divisible by 100 that are not divisible by 400).
- **What if you need the number of days between 2 dates?** The key YYYYMMDD orders dates but its differences are not days. Convert each date to a day count from a fixed start (sum the days of the years and months before it), then subtract.

**Revision card:** parse once into key = YYYY · 10^4 + MM · 100 + DD; `stable_sort` the positions with `[&](int i, int j) { return key[i] < key[j]; }` in C++, `Arrays.sort` on an `Integer[]` in Java (stable for objects); O(n log n); never sort the text, never put the day first, never trust `std::sort` with ties.

**Sort by what the data means, not by how it is written: build the key with the most important part on top.**
