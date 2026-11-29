## Problem

**We get `n` stamp numbers, each from `1` to `1000`. Among the numbers that appear, we must return the one with the smallest count (the smallest number on a tie), inside a function `leastCommon(a)`.**

```text
Input              Output
7                  5
7 3 12 7 5 3 7
```

The number `7` appears 3 times, `3` appears 2 times, and `12` and `5` appear once each. The smallest count is `1`, shared by `5` and `12`, so the smaller number, `5`, is the answer.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Do values that never appear count?" sounds silly, but here it is the whole trap.

Let's break the statement into its **key parts**:

- We get `n` **stamp numbers**, from `1` to `1000`. They can repeat.
- We want the number with the **smallest count**, the opposite of the most common value from the lesson.
- **Only numbers that appear** take part. A stamp that nobody owns has count `0`, but it is not the answer.
- On a **tie**, the **smallest number** wins.
- We return the **number**, not its count.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int leastCommon(const vector<int>& a) {
    // count every stamp number in 1001 boxes
    // walk the boxes and keep the smallest count that is not 0
    return best;
}
```

We don't know the body yet. But we know what goes in (the array), what comes out (one stamp number), and that the counts drive everything.

### Questions about the array

- Can it be empty? **No**. There is at least 1 number, so there is always an answer.
- How long can it be? **Up to 10^5 numbers.**
- Can numbers repeat? **Yes**, a lot.

### Questions about the values

- Smallest and biggest value? **1 and 1000.** So `1001` boxes, `0` to `1000`, are enough. Box `0` is never used.
- Will every number from `1` to `1000` appear? **No**. Most boxes may stay `0`.

> **Note:** "Will every box be filled?" is the question to ask whenever you look for a minimum over a count array. Empty boxes hold `0`, the smallest count of all, so they win unless you skip them.

### Questions about the output

- One number. It always exists, because at least one stamp is in the list.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
7 3 12 7 5 3 7   ->  5
```

**Why this example?** It has a tie for the smallest count (`5` and `12`), with the bigger number `12` coming first in the list. And the numbers `1`, `2`, `4` and many others never appear, so their boxes are `0`.

```text
1000 1 1000 1 1000 1   ->  1
```

**Why this example?** Both numbers appear 3 times, so it is a tie, and the two numbers are the two ends of the range. The smaller one, `1`, must win.

```text
8 8 8 2   ->  2
```

**Why this example?** A simple case: the rare number comes last in the list, and its count, `1`, is not the first count we see.

We will use the first example for our hand run. It has a tie, zeros to skip, and four different numbers.

Some observations:

- This is the "most common value" walk, turned around: we keep the **smallest** count instead of the biggest.
- A box with `0` means "nobody owns it". We must **skip** it, not compare it.
- Walking the boxes from `1` up to `1000` and replacing the best only on a **strictly** smaller count keeps the smallest number on a tie.

### Brute force

The most direct idea: for each number in the list, count it over the whole list, and keep the best one.

```python
best = a[0]
for x in a:
    if a.count(x) < a.count(best) or (a.count(x) == a.count(best) and x < best):
        best = x
```

This is correct, and it never looks at numbers that are not in the list, so it has no zero trap. But each `a.count` walks all `n` numbers. For `10^5` numbers that is about `10^10` steps.

### Optimal

We count once, then walk the boxes.

1. Make `1001` boxes, all `0`, and do `cnt[x] += 1` for every `x`.
2. Start `best_count` **above any real count**, for example `n + 1`. Then the first number that appears always becomes the best.
3. Walk `v` from `1` to `1000`. If `cnt[v] > 0` and `cnt[v] < best_count`, take `v` as the new best.

```python
for v in range(1, MAXV + 1):
    if cnt[v] > 0:
        c = cnt[v]
        if c < best_count:
            best = v
            best_count = c
```

Let's run it by hand on `7 3 12 7 5 3 7`, where `n = 7`. After counting: `cnt[3] = 2`, `cnt[5] = 1`, `cnt[7] = 3`, `cnt[12] = 1`, and every other box is `0`. We start with `best_count = 8`. Now the walk, from `v = 1`:

- `v = 1`, `v = 2`: count `0`. Skip.
- `v = 3`: count `2`. Is `2 < 8`? Yes. `best = 3`, `best_count = 2`.
- `v = 4`: `0`. Skip.
- `v = 5`: count `1`. Is `1 < 2`? Yes. `best = 5`, `best_count = 1`.
- `v = 6`: `0`. Skip.
- `v = 7`: count `3`. Is `3 < 1`? No.
- `v = 8` to `v = 11`: `0`. Skip.
- `v = 12`: count `1`. Is `1 < 1`? No. So `5` stays.
- `v = 13` to `v = 1000`: `0`. Skip.

The answer is `5`.

A wrong turn worth seeing: a first try often forgets the `cnt[v] > 0` test. Then at `v = 1`, the count `0` is smaller than everything, and the code returns `1`, a stamp nobody owns. Another slip is `<=` instead of `<`: at `v = 12`, `1 <= 1` is true, so `12` replaces `5`, and a tie gives the **largest** number. **Lesson: in a minimum over counts, skip the empty boxes, and use strict `<` while walking up to keep the smallest value on a tie.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are there `1001` boxes, so box `1000` exists? Yes, `MAXV + 1`.
- Do we skip every box with `0`? Yes, `cnt[v] > 0` comes first.
- Does `best_count` start above every real count? Yes, `n + 1`.
- Is the comparison strict, `<`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the walk on the first sample: every full box we look at, and the moments the best number changes.

[[visual:least-common-value-dry-run]]

### What is the time complexity?

Counting is `O(n)` and the walk is `O(1000)`, so the time complexity is `O(n + 1000)`, which is `O(n)`.

### What is the space complexity?

`O(1000)` extra for the count array: a fixed size, whatever `n` is.

### Interesting observations

- The most common and the least common value use the same walk; only the comparison and the starting value change.
- The starting value matters: `0` would never be beaten by a real count, so we start at `n + 1`.
- Boxes with `0` are harmless for a maximum but dangerous for a minimum. Always ask which kind of search you are doing.

### Common mistakes

- Comparing boxes with count `0`, which returns a number not in the list.
- Using `<=`, which keeps the largest number on a tie.
- Starting `best_count` at `0`, so no real count is ever smaller and the answer stays `0`.
- Making `1000` boxes, so the stamp `1000` has no box.

### Edge cases our tests check

One stamp, the stamps `1` and `1000`, ties of two and three numbers, every number from `1` to `1000` present (no zero boxes), only big numbers present (many zero boxes below them), one number repeated `100000` times, and long random lists.

### Interview follow-ups

- "Return all numbers with the smallest count." Walk once to find the smallest count, then walk again and print every `v` with that count.
- "Numbers go up to `10^9`." Use a hash map; it holds only the numbers that appear, so the zero trap disappears.

**Reflection links a new idea to an old one: the minimum over a count array is the maximum walk turned around, with one extra rule, skip the empty boxes.**
