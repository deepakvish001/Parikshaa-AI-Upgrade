## Problem

**We get `n` balance readings and a number `d`. A calm stretch is a block of neighbouring readings where every change is at most `d` in size. We must print the length of the longest calm stretch.**

```text
Input                      Output
8 5                        5
10 12 9 30 33 31 36 35
```

The changes are `2, 3, 21, 3, 2, 5, 1`. Only 21 is bigger than 5, so the readings split into `10 12 9` and `30 33 31 36 35`. The second block has 5 readings.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In a revision set, look for the words that name a pattern. "In a row" and "longest" together mean a counter that grows and starts again: the same idea as the longest block of equal values, with a different test.

Let's break the statement into its **key parts**:

- We get `n` **readings** in time order, and a limit `d`.
- A step from `a[i - 1]` to `a[i]` is **calm** when the **size** of the change is at most `d`: `|a[i] - a[i - 1]| <= d`.
- A **fall** counts like a **rise**. That is why the bars `| |` are there. This is important.
- A calm stretch is made of **neighbours**. One big step breaks it.
- One reading alone is a stretch of **length 1**.

We write the whole program ourselves, so let's write its shape first:

```cpp
int longestCalm(const vector<long long>& a, long long d) {
    // walk once, grow or restart the current stretch, keep the best
    return best;
}

int main() {
    // read n and d, read the readings, print longestCalm(a, d)
    return 0;
}
```

### Questions about the readings

- Can the list have one reading? **Yes**. The answer is then 1.
- Can a reading be negative? **Yes**. The balance can go below zero.
- How big? **From -10^9 to 10^9.** So a change can be `10^9 - (-10^9) = 2·10^9`.

> **Note:** `2·10^9` just fits in a 32-bit `int`, whose limit is about `2.147·10^9`. That is far too close for comfort, and one more step of arithmetic would overflow. Use `long long` in C++ and `long` in Java for the readings and the change.

### Questions about `d`

- Can `d` be 0? **Yes**. Then only equal neighbours are calm.
- Can `d` be bigger than every change? **Yes**. Then the whole list is one stretch.

### Questions about the output

- One number from 1 to `n`.

## Coming Up With The Solution

Let's look at a few examples first.

```text
d = 5:  10 12 9 30 33 31 36 35      ->  5
```

**Why this example?** The longest stretch is at the **very end**, and it has falls (33 to 31, 36 to 35) inside it.

```text
d = 10: 500 490 480 -100 -95 -90    ->  3
```

**Why this example?** The big change is a **fall** of 580, into negative numbers. Code that forgets the size of a fall glues everything into one stretch of 6.

```text
d = 0:  7                           ->  1
```

**Why this example?** One reading. The loop never runs, so the start values must already be the answer.

Some observations:

- Whether step `i` is calm depends only on `a[i - 1]` and `a[i]`.
- Every reading belongs to exactly one stretch, so one walk sees every stretch once.
- The reading that breaks a stretch is the **first** reading of the next one.

### Brute force

Try every reading as a start, and walk forward while each step is calm:

```python
for start in range(n):
    end = start
    while end + 1 < n and abs(a[end + 1] - a[end]) <= d:
        end += 1
    best = max(best, end - start + 1)
```

This is correct. But when the whole list is calm, start 0 walks `n - 1` steps, start 1 walks `n - 2`, and so on: about `n^2 / 2 = 5·10^9` steps for `10^5` readings. Far too slow. The waste is clear: it measures the same stretch again from every reading inside it.

### Optimal

Keep `cur`, the length of the calm stretch that **ends at box `i`**, and `best`. Both start at 1, for box 0. Then for each `i` from 1:

1. `gap = abs(a[i] - a[i - 1])`.
2. If `gap <= d`, the stretch goes on: `cur += 1`. Otherwise a new stretch starts at box `i`: `cur = 1`.
3. `best = max(best, cur)`, at **every** step.

```python
def longest_calm(a, d):
    best = 1
    cur = 1
    for i in range(1, len(a)):
        gap = abs(a[i] - a[i - 1])
        if gap <= d:
            cur += 1
        else:
            cur = 1
        best = max(best, cur)
    return best
```

Let's run it by hand on the first sample, `d = 5`, starting from index 0:

- `i = 0`: `cur = 1`, `best = 1`.
- `i = 1`: gap `2`, calm, `cur = 2`, `best = 2`.
- `i = 2`: gap `3`, calm, `cur = 3`, `best = 3`.
- `i = 3`: gap `21`, not calm, `cur = 1`, `best = 3`.
- `i = 4`: gap `3`, `cur = 2`. `i = 5`: gap `2`, `cur = 3`. `best` stays 3.
- `i = 6`: gap `5`, exactly `d`, calm, `cur = 4`, `best = 4`.
- `i = 7`: gap `1`, `cur = 5`, `best = 5`.

The answer is 5. The best changed at the **last** step, inside the loop.

A wrong turn worth seeing: many people update `best` only when a stretch **breaks**, in the `else` branch. That feels natural, but the last stretch never breaks inside the loop. On our sample, `best` becomes 3 at `i = 3` and never sees the 5 at the end, so the code prints 3. Another slip is writing `a[i] - a[i - 1] <= d` without `abs`: every fall is then "calm", and the second example prints 6. **Lesson: compare at every step, so the last group needs no special case, and measure a change by its size.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do `cur` and `best` start at 1? Yes.
- Does the loop start at `i = 1`, so `a[i - 1]` exists? Yes.
- Is the change measured with `abs`, in 64-bit? Yes.
- Does a new stretch start at 1, not 0? Yes.
- Is `best` updated at every step? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: how `cur` grows, restarts at the big change, and how `best` follows it.

[[visual:calm-stretch-dry-run]]

### What is the time complexity?

One walk with `n - 1` steps and `O(1)` work each, so the time complexity is `O(n)`. The brute force was `O(n^2)`.

### What is the space complexity?

`O(1)` extra: `cur`, `best` and `gap`. The readings themselves take `O(n)`.

### Interesting observations

- With `d = 0` this is exactly the longest block of equal values.
- `cur` means "the stretch ending at `i`". Start at 1, add 1, restart at 1: every rule follows from that sentence.
- Only the size of a change matters, never its direction.

### Common mistakes

- Updating `best` only when a stretch breaks.
- No `abs`, so falls look calm.
- `cur = 0` on a break, which makes later stretches one short.
- A 32-bit change with no room to spare.

### Edge cases our tests check

One reading, `d = 0` with equal and with different readings, changes exactly equal to `d`, rises and falls in turn, the longest stretch at the end, readings of `-10^9` and `10^9` with a change of `2·10^9`, and a whole list that is calm.

### Interview follow-ups

- "Print where the longest stretch starts." When `cur` beats `best`, the stretch started at `i - cur + 1`.
- "Allow one big change inside a stretch." Keep two counters, one with no break used and one with a break used.

**Reflection links a new idea to an old one: this is the longest-block counter from traversal, with "equal" replaced by "close enough".**
