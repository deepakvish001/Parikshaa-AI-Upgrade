## Problem

**We get `n` noon temperatures. We must return the index of the highest one from a function `hottestDay(a)`, and on a tie the first such day wins.**

```text
Input                     Output
7                         4
31 34 29 38 38 33 36
```

The highest reading is `38`, on day 4 and day 5. The first of them is day 4.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Can the values be negative?" and "which one on a tie?" both change this solution.

Let's break the statement into its **key parts**:

- We get `n`, the **number of days**, and then `n` **temperatures**.
- We must **return an index**, not a temperature. This is important: the function returns the box number, and the harness prints that box plus 1.
- On a **tie**, the **first** day wins.
- Temperatures can be **negative**. In Leh a whole season can stay below 0.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int hottestDay(const vector<int>& a) {
    int best = 0;
    // walk the other boxes and move best when a box is hotter
    return best;
}
```

We don't know the loop yet. But we know what goes in (the array `a`), what comes out (one index from `0` to `n - 1`), and that we keep an index, not a value.

### Questions about the days

- Can there be no days? **No**. At least 1.
- How many? **Up to 10^5.**
- Can two days be equal? **Yes**.

### Questions about the temperatures

- Can a reading be negative? **Yes**, down to `-50`.
- Can it be 0? **Yes**.
- Do we need `long long`? **No**. We only compare, we never add.

> **Note:** Questions look small, but each one matters. If we had not asked about negative values, we might start the maximum at 0, and the whole answer would break.

### Questions about the output

- One number from `1` to `n`. There is always an answer, because there is always at least one day.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
31 34 29 38 38 33 36   ->  4
```

**Why this example?** A normal summer week with a tie at the top. It checks both the search for the highest value and the tie rule.

```text
-12 -7 -15 -7 -20      ->  2
```

**Why this example?** Every reading is negative. Any start that is bigger than all of them, like 0, never gets beaten.

```text
-50                    ->  1
```

**Why this example?** One day only. The loop over the other boxes runs zero times, and the answer must still come out right.

We will use the first example for our hand run. Seven days are enough to see the best index move twice and see the tie.

Some observations:

- The answer can be anywhere, so we must look at **every** box. `O(n)` is the best possible.
- If we keep the **index** `best`, we also know the value: it is `a[best]`. Keeping only a value would lose the position.
- Box 0 is a real day. So "the best so far" can start as box 0, before we compare anything.

### Brute force

A direct idea in two walks: first find the highest temperature `top`, then walk again from day 1 and stop at the first day with `top`.

```python
top = a[0]
for x in a:
    if x > top:
        top = x
day = 1
while a[day - 1] != top:
    day += 1
```

This is correct, and the second walk finds the first day by itself, so ties are fine. But it reads the array twice. We can do both jobs in one walk.

### Optimal

We use the **max and its index** pattern from the lesson. Start with `best = 0`. For every `i` from `1` to `n - 1`, if `a[i] > a[best]`, move `best` to `i`.

```python
def hottest_day(a):
    best = 0
    for i in range(1, len(a)):
        if a[i] > a[best]:
            best = i
    return best
```

Let's run it by hand on `31 34 29 38 38 33 36`, starting from index 0:

- Start: `best = 0`, `a[0] = 31`.
- `i = 1`: `34 > 31`, so `best = 1`.
- `i = 2`: `29 > 34`? No.
- `i = 3`: `38 > 34`, so `best = 3`.
- `i = 4`: `38 > 38`? No. This is the tie, and strict `>` keeps day 4.
- `i = 5`: `33 > 38`? No.
- `i = 6`: `36 > 38`? No. The loop ends.

`best = 3`, and the harness prints `3 + 1 = 4`.

A wrong turn worth seeing: we keep a value `bestValue = 0` and compare with it. On the second example, `-12`, `-7`, `-15`, `-7` and `-20` are all smaller than 0, so nothing ever beats it and we print day 1 instead of day 2. **Lesson: start the best from a real box, `a[0]`, never from a made-up value like 0.**

A second wrong turn: writing `>=`. At `i = 4`, `38 >= 38` is true, so `best` moves to 4 and we print day 5. **With `>` the first tie stays; with `>=` the last tie wins.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `best` start at `0`, a real box? Yes.
- Does the loop start at `1` and run while `i < n`? Yes, box 0 is already the starting guess.
- Is the comparison strict `>`? Yes, for the first day on a tie.
- Do we return the index, not the temperature? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in the two small choices: where to start, and `>` versus `>=`.

## Testing / Reflection

Let's watch the code on the first sample, step by step: which day we look at, and where `best` points.

[[visual:hottest-day-dry-run]]

### What is the time complexity?

One walk over the array with one comparison per box, so the time complexity is `O(n)`.

### What is the space complexity?

`O(1)` extra: just `best` and the loop index.

### Interesting observations

- An index carries more than a value. From `best` we get both the day and the temperature `a[best]`.
- The choice between `>` and `>=` is the whole tie rule. One character decides first or last.
- The minimum works the same way with `<`.

### Common mistakes

- Starting the maximum at 0. It fails when every reading is negative, and also when the highest reading is exactly 0 on a later day.
- Using `>=` and printing the last hottest day.
- Returning `a[best]` (a temperature) instead of `best` (an index), or printing `best` without the `+ 1`.

### Edge cases our tests check

One day, two equal days, all readings negative, a top reading of exactly 0, the hottest day first or last, three days sharing the top, and `100000` days all at `-50`.

### Interview follow-ups

- "Return the last hottest day instead." Change `>` to `>=`, or walk from the end with `>`.
- "Return the coldest day." Change `>` to `<`.

**Reflection links a new idea to an old one: finding where the maximum is uses the same walk as finding the maximum, but we remember the box instead of the value.**
