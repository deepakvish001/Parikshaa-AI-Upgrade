Start with a small job: add up the n numbers in an array. To count the work, go **line by line**. For each line, ask 2 questions: how much does it cost once, and how many times does it run?

```
sum = 0
i = 0
while i < n:
    sum = sum + a[i]
    i = i + 1
```

| Line | Cost once | Runs | Total |
|---|---|---|---|
| `sum = 0` | 1 | 1 time | 1 |
| `i = 0` | 1 | 1 time | 1 |
| check `i < n` | 1 | n + 1 times | n + 1 |
| `sum = sum + a[i]` | 1 | n times | n |
| `i = i + 1` | 1 | n times | n |

Add the last column: **3n + 3 operations**. Notice the check runs n + 1 times, not n: the last check is the one that fails and stops the loop.

Now look at what we assumed. We said an addition costs 1 and a comparison costs 1. A real CPU may do 2 of them at once, or the compiler may remove one. Someone else could count `sum = sum + a[i]` as 3 operations (read, add, write) and get 5n + 3. So the **exact** number is not very meaningful.

What does not change, however you count, is the **shape**: double n and the work doubles. The count grows like n. This is the one fact we keep, and Big-O is the way to write it down.

> **Note:** "1 operation" means any step whose cost does not depend on n: an assignment, an addition, a comparison, reading `a[i]`, calling a function that does a fixed amount of work. A line that calls something which itself loops over n is **not** 1 operation. The "C++ and Java" section below lists the common traps.

**Worked example 1 (C++ and Java).** The program below does exactly this loop, with a counter `ops` that goes up by 1 for every operation in the table. For n = 10, 100, 1000 and 10^6 it prints the count next to the formula 3n + 3. They match every time.
