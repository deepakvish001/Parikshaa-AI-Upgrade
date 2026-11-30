## Problem

**A day is a record day when its points are strictly more than every earlier day's points; day 1 always counts. Write a function `recordDays(s)` that returns a new list of the record days, numbered from 1.**

```text
Input                 Output
8                     4
3 5 5 2 9 1 9 10      1 2 5 8
```

Day 1 always counts. Day 2 (`5`) beats `3`. Day 3 only equals `5`. Day 5 (`9`) beats `5`, day 7 only equals `9`, and day 8 (`10`) beats `9`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Two questions decide this problem: "Does a tie count?" and "Can the scores be negative?"

Let's break the statement into its **key parts**:

- We get the points of `n` days, in order.
- A record day beats **every earlier day**, not just the day before.
- **Strictly more.** A day that equals the best so far is not a record.
- **Day 1 always counts**, whatever its points.
- We return the **day numbers**, counted from 1, not the points.

Here is the shape of the function before any logic:

```cpp
vector<int> recordDays(const vector<long long>& s) {
    vector<int> days;
    // add each record day, numbered from 1
    return days;
}
```

We don't know the body yet, but we know what goes in (all the points) and what comes out (a new list, as long as the number of records).

### Questions about the points

- Can points be negative? **Yes.** A bad day can be `-6`.
- Can points be zero? **Yes.**
- Can two days have equal points? **Yes**, and a tie is **not** a record.
- How big? **Between -10^9 and 10^9.** We store them in `long long` / `long`.

### Questions about the answer

- Is it ever empty? **No.** Day 1 is always in it.
- How long can it be? **Up to `n`**, when every day beats the one before. We cannot know the size in advance, so it is a dynamic list.

> **Note:** "Return the days, not the points" is a key part to underline. Box `i` is day `i + 1`, so we add `i + 1`.

## Coming Up With The Solution

Let's look at a few examples first.

```text
3 5 5 2 9 1 9 10   ->   1 2 5 8
```

**Why this example?** It has two ties with the record (days 3 and 7) and two dips, so it tests the strict `>` and shows that a dip does not reset anything.

```text
-4 -6 -2 -2 -1   ->   1 3 5
```

**Why this example?** Every score is negative. Day 1 must still count, and later records like `-2` and `-1` must still be found.

```text
9 1 9 1 10   ->   1 5
```

**Why this example?** Day 3 beats yesterday (`9 > 1`) but does not beat day 1. It separates "better than yesterday" from "better than every earlier day".

We will use the first example for our hand run.

Some observations:

- To know if day `i` beats every earlier day, we only need **one number**: the biggest score so far. Call it `best`.
- `best` only changes on a record day.
- So the record days are exactly the days where `best` grows.

### Brute force

The direct idea: for each day, look at every earlier day.

```python
days = []
for i in range(n):
    beats_all = True
    for j in range(i):
        if s[j] >= s[i]:
            beats_all = False
            break
    if beats_all:
        days.append(i + 1)
```

It is correct, and for day 1 the inner loop is empty, so day 1 counts by itself. But on a rising row of 50,000 days it makes over a billion comparisons.

### Optimal

Let's keep `best` as we walk. It starts at a **real score**, `s[0]`, and the list starts with day 1. Hand run on `3 5 5 2 9 1 9 10`, from index 0:

- `i = 0`: `best = 3`, days = `1`.
- `i = 1`: `5 > 3`. Record. `best = 5`, days = `1 2`.
- `i = 2`: `5 > 5`? No, a tie. `i = 3`: `2 > 5`? No.
- `i = 4`: `9 > 5`. Record. `best = 9`, days = `1 2 5`.
- `i = 5`: `1 > 9`? No. `i = 6`: `9 > 9`? No.
- `i = 7`: `10 > 9`. Record. days = `1 2 5 8`.

```python
def record_days(s):
    best = s[0]
    days = [1]
    for i in range(1, len(s)):
        if s[i] <= best:
            continue
        best = s[i]
        days.append(i + 1)
    return days
```

A wrong turn worth seeing: start with `best = 0` and loop from day 1. It works on the first sample, because the scores there are positive. On `-4 -6 -2 -2 -1`, no score is above 0, so the list comes back **empty**. **Lesson: start a running maximum at a real value from the data, never at 0.**

> **Note:** The other slip is `>=`. Then day 3 of the first sample (`5` again) and day 7 (`9` again) are listed. Read the word "strictly" in the statement and turn it into `>` in the code.

In Java, `s.get(i) <= best` compares a `Long` with a `long`, so Java unboxes it and compares the numbers. Comparing two `Long` objects with `==` would compare references instead; keep `best` as a plain `long`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks:

- Does `best` start at `s[0]`, and the list at day 1? Yes.
- Is the test strict, `s[i] > best`? Yes (we skip when `s[i] <= best`).
- Do we add `i + 1`, the day number, and update `best`? Yes, both.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: `best`, each day's test, and the list of record days.

[[visual:record-days-dry-run]]

### What is the time complexity?

One comparison per day, so the time complexity is `O(n)`.

### What is the space complexity?

`O(n)` for the answer in the worst case (every day a record), and `O(1)` besides.

### Interesting observations

- The values of `best` on the record days always go up: the record list is a rising staircase.
- A dip (like day 4) changes nothing. Only a new maximum matters.
- This is the running maximum from earlier chapters, with one more line: write down where it grew.

### Common mistakes

- `>=` instead of `>`.
- `best = 0` at the start.
- Comparing with the day before instead of with `best`.
- Adding `i` instead of `i + 1`.

### Edge cases our tests check

One day, all equal days, falling and rising rows, all negative scores, zero after negatives, ties with the record, the extreme values ±10^9, and 50,000 days.

### Interview follow-ups

- "Can you also print the record score of each record day?" Push `best` into a second list at the same time.
- "What about record lows?" Keep a running minimum and test `s[i] < low`.

**Reflection links a new idea to an old one: a list of record days is a running maximum that writes down every time it changes.**
