## Problem

**We get the morning temperatures of `n` days. We must count the days that are strictly warmer than the day just before them, inside a function `countRisingDays(a)`.**

```text
Input                Output
7                    3
-2 1 1 4 3 5 -1
```

Day 2 (`1` after `-2`), day 4 (`4` after `1`) and day 6 (`5` after `3`) are warmer. Day 3 equals day 2, so it does not count.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- We get `n`, the **number of days**, and then `n` **temperatures**, from day 1 to day `n`.
- Each day is compared with **the day just before it**, not with day 1 and not with the warmest day.
- **Strictly** warmer. An equal day is **not** counted. This is important.
- Day 1 has no day before it, so it is **never** counted.
- We **return one number**, the count. The harness prints it.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int countRisingDays(const vector<int>& a) {
    int n = a.size();
    int count = 0;
    // look at every day that has a day before it
    return count;
}
```

We don't know the loop yet. But we know what goes in (the array `a`), what comes out (one count), and that the count starts at `0`.

### Questions about the days

- Can there be zero days? **No**. There is at least 1 day.
- Can there be just 1 day? **Yes**. Then nothing can be compared and the answer is `0`.
- How many days at most? **Up to 10^5.**

### Questions about the temperatures

- Can they be negative? **Yes**. Shimla gets below zero.
- Can two days in a row be equal? **Yes**. That day is not counted.
- How big? **From -50 to 50.** We never add temperatures, we only compare them, so an `int` is plenty.

> **Note:** "What happens on a tie?" is the question that decides the comparison sign here. The statement says strictly warmer, so we need `>`, not `>=`.

### Questions about the output

- One number. Its smallest value is `0`, and it is at most `n - 1`, because only days 2 to `n` can count.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
-2 1 1 4 3 5 -1   ->  3
```

**Why this example?** It has rises, an equal pair, drops and negative values. Every kind of step shows up at least once.

```text
7 7 7 7           ->  0
```

**Why this example?** Every day is equal. The answer is `0`, and a `>=` check would wrongly say `3`.

```text
5 1 2             ->  1
```

**Why this example?** Day 1 is warmer than the **last** day. A loop that starts at `i = 0` looks at a box "before" day 1. In Python that box is `a[-1]`, the last day, so day 1 gets counted by mistake.

We will use the first example for our hand run. Seven days with three rises keep it short but full of cases.

Some observations:

- Each check needs **two neighbouring boxes**: `a[i]` and `a[i - 1]`.
- Box `i - 1` exists only when `i ≥ 1`. So the loop starts at `i = 1`, not `0`.
- We never need to remember anything except the count.

### Brute force

A direct idea: first write down every day-to-day change in a list of its own, then count the positive changes.

```python
changes = []
for day in range(2, n + 1):
    changes.append(temps[day - 1] - temps[day - 2])
rising = 0
for c in changes:
    if c > 0:
        rising += 1
```

This is correct. A change bigger than `0` means warmer, a change of `0` means equal. But it walks the days twice and stores `n - 1` numbers that it reads only once. It also uses story numbers (`day - 1`, `day - 2`), which is easy to get wrong.

### Optimal

We compare and count in the same step. The loop starts at `i = 1`, so `a[i - 1]` always exists:

```python
def count_rising_days(a):
    n = len(a)
    count = 0
    for i in range(1, n):
        if a[i] > a[i - 1]:
            count += 1
    return count
```

In C++ and Java the loop is `for (int i = 1; i < n; i++)`. Let's run it by hand on `-2 1 1 4 3 5 -1`, where `n = 7`. Index `0` is day 1 and has nothing before it, so the first check is at `i = 1`:

- `i = 1`: `1 > -2`? Yes. `count = 1`.
- `i = 2`: `1 > 1`? No, they are equal. `count = 1`.
- `i = 3`: `4 > 1`? Yes. `count = 2`.
- `i = 4`: `3 > 4`? No. `count = 2`.
- `i = 5`: `5 > 3`? Yes. `count = 3`.
- `i = 6`: `-1 > 5`? No. `count = 3`. Now `i` becomes `7` and the loop stops.

The answer is `3`, the expected output.

A wrong turn worth seeing: "Every loop starts at `0`, so let's write `for i in range(n)`." On `5 1 2`, the first step checks `a[0] > a[-1]`, which is `5 > 2` in Python. That is true, so day 1 is counted and the answer becomes `2` instead of `1`. In Java the same loop reads `a[-1]` and throws `ArrayIndexOutOfBoundsException`. **Lesson: when a step reads `a[i - 1]`, start the loop at `1`. Pick the start of a loop from the boxes it reads.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the loop start at `i = 1`? Yes, so `a[i - 1]` is always a real box.
- Is the comparison `>`, not `>=`? Yes, equal days stay out.
- Does `count` start at `0`, not `1`? Yes, day 1 is never a rising day.
- Does the loop reach `i = n - 1`, the last day? Yes, it runs while `i < n`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: which two days are compared and when the count grows.

[[visual:rising-days-dry-run]]

### What is the time complexity?

The loop makes `n - 1` comparisons, each `O(1)`, so the time complexity is `O(n)`. Reading the input is also `O(n)`.

### What is the space complexity?

`O(1)` extra: only `count` and `i`. The array itself is the input.

### Interesting observations

- A comparison with "the one before" always skips the first box. The loop range comes from the boxes a step reads.
- The tie rule decides between `>` and `>=`. Read it from the statement, never guess it.
- Python's negative indexes are a feature, but here they hide a bug that Java would catch at once.

### Common mistakes

- Using `>=`, so equal days are counted.
- Starting at `i = 0`, which reads `a[-1]`: the last day in Python, an exception in Java.
- Starting the count at `1`, as if day 1 were a rising day.
- Comparing with day 1 (`a[0]`) instead of the day before.

### Edge cases our tests check

A single day, two days, every day equal, temperatures that only fall, temperatures that only rise, day 1 warmer than the last day, ups and downs around zero, a ramp from `-50` to `50` with `100` rises, and long inputs of `100000` days.

### Interview follow-ups

- "Count the days colder than the day before." Flip the sign to `<`; the loop stays the same.
- "Find the longest run of rising days in a row." Keep a current run that grows on a rise and goes back to `0` otherwise, and remember the best run.

**Reflection links a new idea to an old one: the normal loop over an array can start anywhere, and comparing with the previous box simply means starting one box later.**
