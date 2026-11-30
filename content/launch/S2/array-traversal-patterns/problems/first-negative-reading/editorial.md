## Problem

**For each of `t` days we get the temperature readings in time order. We must return the 1-based position of the first reading below 0, or `0` if there is none, using a function `firstNegative(a)`.**

```text
Input              Output
3                  4
5                  0
4 0 7 -2 -9        1
3
3 0 8
2
-5 1
```

On day 1 the first reading below zero is `-2` at position `4`; the `0` before it does not count. Day 2 never goes below zero, so we print `0`. Day 3 starts below zero, so we print `1`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Is zero negative?" sounds silly, but here it decides the whole test.

Let's break the statement into its **key parts**:

- We get `t` **days**. Each day is its own small problem with its own array.
- We want the **first** reading that is **below 0**, the earliest one in time.
- The answer is a **position counted from 1**.
- If no reading is below 0, the answer is **`0`**. Since positions start at 1, `0` can never be a real position.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int firstNegative(const vector<int>& a) {
    // walk from the first reading
    // stop at the first one below 0 and return its position
    // no such reading: return 0
}
```

We don't know the loop yet. But we know what goes in (one day's readings), what comes out (one number), and that the harness calls us once per day.

### Questions about the readings

- Is `0` negative? **No**. Only readings below 0 count.
- Can a day have many negative readings? **Yes**. We want the first.
- Can a day have no negative reading? **Yes**. Then we return `0`.
- How big are the readings? **From -10^4 to 10^4.** An `int` is plenty.

### Questions about the size

- How many days? **Up to 10^4.**
- How many readings in all? **At most 10^5**, over all days together. So one walk per day is fast.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
4 0 7 -2 -9    ->  4
```

**Why this example?** It has a `0` before the first negative reading, and a second negative reading after it. It catches both "zero is negative" and "keep walking to the last one".

```text
0 0 0          ->  0
```

**Why this example?** Only zeros. Nothing is below 0, so the answer is `0`. A test with `<=` would answer `1`.

```text
-1 -2 -3       ->  1
```

**Why this example?** The very first reading is negative. The answer is position `1`; returning the box number would print `0`, which means "none". That is a wrong answer that looks like a real one.

We will use the first sample for our hand run.

Some observations:

- This is the lesson's **linear search**, but the test is `a[i] < 0` instead of `a[i] == x`.
- The first match is the answer, so we **stop** at it.
- The "not found" value goes **after** the loop.

### Brute force

The most direct idea: collect the positions of all negative readings, and print the smallest, or `0` if there are none.

```python
places = [k + 1 for k in range(n) if a[k] < 0]
print(min(places) if places else 0)
```

This is correct. But it walks the whole day even when the first reading is already negative, and it stores positions we never use.

### Optimal

Walk from box `0`. The moment `a[i] < 0`, return `i + 1`. If the loop ends, nothing was below 0, so return `0`.

```python
def first_negative(a):
    for i in range(len(a)):
        if a[i] < 0:
            return i + 1
    return 0
```

Let's run it by hand on the three days of the first sample, starting from index 0.

Day 1, `4 0 7 -2 -9`:

- `i = 0`: `4`, not below 0.
- `i = 1`: `0`, not below 0. Zero is not negative.
- `i = 2`: `7`, not below 0.
- `i = 3`: `-2`, below 0. Return `3 + 1 = 4`. We never look at `-9`.

Day 2, `3 0 8`: all three are checked, none is below 0, so we return `0`.

Day 3, `-5 1`: `i = 0` holds `-5`, below 0. Return `1`.

The answers are `4`, `0` and `1`, the expected output.

A wrong turn worth seeing: many people write the test as `a[i] <= 0`, thinking "zero or less is cold". On day 1 that stops at `i = 1` and prints `2`, and on day 2 it prints `2` instead of `0`. Another slip is to write `answer = i + 1` and keep walking: on day 1 that ends at `-9` and prints `5`. **Lesson: read the test word by word ("below 0" is `< 0`), and stop at the first match when the problem asks for the first.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the test `< 0`, not `<= 0`? Yes.
- Do we return inside the loop, at the first match? Yes.
- Do we return `i + 1`, not `i`? Yes.
- Is `return 0` after the loop? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each reading the walk checks, and where it stops on each day.

[[visual:first-negative-dry-run]]

### What is the time complexity?

Each day is one walk that checks at most `n` readings, so the time complexity is `O(n)` per day. Over all days that is `O(total readings)`, at most `10^5` checks.

### What is the space complexity?

`O(1)` extra inside the function: just the index. The harness stores one day's readings at a time.

### Interesting observations

- Stopping early is not only faster, it is what makes the answer the **first** one.
- `0` works as "none" here only because positions start at 1. With 0-based answers we would need `-1`.
- The same function shape answers "first even", "first above 100" or "first equal to `x`": only the test changes.

### Common mistakes

- Testing `<= 0`, which treats a reading of exactly 0 as negative.
- Not stopping, which gives the last negative reading.
- Returning `i` instead of `i + 1`, which prints `0` ("none") when the first reading is negative.

### Edge cases our tests check

A single negative reading, a single `0`, zeros before the first negative reading, several negative readings, the negative reading at the very end, days with only zeros, `10^4` short days, and one day of `10^5` readings.

### Interview follow-ups

- "Return the position of the last negative reading too." Walk from the back, or keep walking and remember the latest position, as in last-time-seen.
- "How long did the freeze last the first time?" Find the first negative reading, then keep walking while the readings stay below 0 and count them.

**Reflection: the test is the whole problem here, so turn the words of the statement into the exact comparison before writing the loop.**
