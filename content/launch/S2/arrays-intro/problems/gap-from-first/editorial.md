## Problem

**We get the train delays of `n` days. For every day we must return its delay minus the delay of day 1, in a new array built by a function `gapFromFirst(a)`.**

```text
Input                    Output
7                        0 3 -3 18 0 -15 8
12 15 9 30 12 -3 20
```

Day 1 was `12` minutes late, so every day subtracts `12`: `15 - 12 = 3`, `9 - 12 = -3`, and so on.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- We get `n`, the **number of days**, and then `n` **delays**, from day 1 to day `n`.
- Every day is compared with **the same day: day 1**. Not with yesterday. This is important.
- The answer for day `i` is `a[i] - a[0]` in box numbers, because day 1 sits in box `0`.
- We must **return a new array** of size `n`. The harness prints it.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<int> gapFromFirst(const vector<int>& a) {
    int n = a.size();
    vector<int> b(n);
    // fill b: box i gets the gap of day i + 1 from day 1
    return b;
}
```

We don't know the loop yet. But we know what goes in (the array `a`), what comes out (a new array `b` of size `n`), and which value every box is measured against.

### Questions about the days

- Can there be zero days? **No**. There is at least 1 day.
- How many days at most? **Up to 10^5.**
- Can two days have the same delay? **Yes**. Their answers are then equal too.

### Questions about the delays

- Can a delay be negative? **Yes**. The train can come early.
- Can it be zero? **Yes**. That is an on-time day.
- How big? **From -10^4 to 10^4.** The biggest gap is `10000 - (-10000) = 20000`, so a 32-bit `int` is enough.

> **Note:** "Can a value be negative?" is the most useful question here. With negative delays, `a[i] - a[0]` can subtract a negative number, and subtracting `-5` is the same as adding `5`.

### Questions about the output

- One line, `n` numbers, single spaces. The first number is **always `0`**, because day 1 minus day 1 is nothing.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
12 15 9 30 12 -3 20   ->  0 3 -3 18 0 -15 8
```

**Why this example?** It has late days, a day better than day 1, a day equal to day 1 and an early day. Every kind of answer shows up once.

```text
7                     ->  0
```

**Why this example?** One day only. The answer is a single `0`. Any loop that touches box `1` here reads a box that does not exist.

```text
-5 -5 10000 -10000    ->  0 0 10005 -9995
```

**Why this example?** Day 1 is early, so `a[0]` is negative. It checks that we handle "minus a negative number" and the biggest values.

We will use the first example for our hand run. It has seven days, enough to see the pattern, and small enough to keep in our head.

Some observations:

- Every answer uses **the same second number**, `a[0]`. Only the first number changes.
- The answer for box `0` is always `0`.
- Each answer needs only two boxes of `a`, so one step per day is enough.

### Brute force

A direct idea: the gap from day 1 is the sum of all the day-to-day changes between them. For day `i`, walk back to day 1 and add up `a[k] - a[k - 1]` for each step.

```python
for day in range(n):
    total = 0
    k = day
    while k > 0:
        total += a[k] - a[k - 1]
        k -= 1
    gaps.append(str(total))
```

This is correct, because the middle days cancel out. But day `n` walks `n - 1` steps, so the work grows like `n^2`. For `10^5` days that is about `5·10^9` steps. We only need the two ends of that walk: `a[i]` and `a[0]`.

### Optimal

Since the changes cancel, the sum is just `a[i] - a[0]`. We use the **normal loop** from the lesson: `i` goes from `0` to `n - 1`, and each step fills one box of a **new array** `b`.

```python
def gap_from_first(a):
    n = len(a)
    b = [0] * n
    for i in range(n):
        b[i] = a[i] - a[0]
    return b
```

In C++ and Java the loop is `for (int i = 0; i < n; i++)`. Let's run it by hand on `12 15 9 30 12 -3 20`, starting from index `0`. Here `a[0] = 12` the whole time:

- `i = 0`: `b[0] = 12 - 12 = 0`.
- `i = 1`: `b[1] = 15 - 12 = 3`.
- `i = 2`: `b[2] = 9 - 12 = -3`.
- `i = 3`: `b[3] = 30 - 12 = 18`.
- `i = 4`: `b[4] = 12 - 12 = 0`.
- `i = 5`: `b[5] = -3 - 12 = -15`.
- `i = 6`: `b[6] = 20 - 12 = 8`. Now `i` becomes `7`, `i < n` is false, and the loop stops.

The answer is `0 3 -3 18 0 -15 8`, the expected output.

A wrong turn worth seeing: "Why make a new array? Let's save memory and write `a[i] = a[i] - a[0]`." Run it on our example. At `i = 0`, `a[0]` becomes `12 - 12 = 0`. From then on every step subtracts `0`, so the output is `0 15 9 30 12 -3 20`: the delays, unchanged. **Lesson: if a value is needed again later, do not overwrite it. Keep it in a variable, or write the answers into a new array.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does every step subtract `a[0]`, not `a[i - 1]`? Yes.
- Is it `a[i] - a[0]`, not `a[0] - a[i]`? Yes: a later day must give a positive gap.
- Do we write into `b`, so `a[0]` stays `12`? Yes.
- Does the loop run while `i < n`, so the last day is filled? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: which box of `a` is read and which box of `b` is filled.

[[visual:gap-from-first-dry-run]]

### What is the time complexity?

The loop runs once per day and each step is one subtraction, so the time complexity is `O(n)`. Reading and printing are also `O(n)`.

### What is the space complexity?

`O(n)` extra for the new array `b`. With a saved copy `first = a[0]`, we could even write into `a` safely.

### Interesting observations

- A **fixed reference** box, read again and again, must never be overwritten while we still need it.
- The brute force added up day-to-day changes, and all the middle days cancelled. Seeing the cancel turned `O(n^2)` into `O(n)`.
- Subtracting a negative number adds. Day 1 at `-5` makes every gap 5 bigger than the delay.

### Common mistakes

- Subtracting the day before, `a[i] - a[i - 1]`. That answers "how much worse than yesterday", a different question.
- Writing `a[0] - a[i]`, which flips every sign.
- Writing the answers into `a` itself, so `a[0]` turns into `0` after the first step.

### Edge cases our tests check

A single day, every day equal, day 1 exactly on time, every day early, day 1 the worst day, delays that grow by 1 a day, the biggest gap `20000`, the smallest gap `-20000`, and long inputs of `100000` days.

### Interview follow-ups

- "Can you do it with no extra array?" Save `first = a[0]` before the loop, then write `a[i] = a[i] - first`.
- "Now compare each day with the best day so far." The reference box then moves, and you update it inside the loop.

**Reflection links a new idea to an old one: storing values in an array lets us read one box many times, so we must keep that box safe.**
