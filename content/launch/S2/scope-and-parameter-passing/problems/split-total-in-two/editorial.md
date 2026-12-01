## Problem

**Split a row of `n` profits into a first part of `k` shops and a second part with the rest, each part non-empty, so that the two sums are as close as possible. Print `k` and the difference; on a tie, the smallest `k`. One function returns both answers.**

```text
Input              Output
6                  5 2
4 -2 7 1 -3 5
```

With `k = 5`, Raghav gets `4 - 2 + 7 + 1 - 3 = 7` and Sohan gets `5`. The difference is `|7 - 5| = 2`, and no other split does better.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. This problem hides three small rules (the range of `k`, ties, negative profits), and each one is a question you can ask in ten seconds.

Let's break the statement into its **key parts**:

- We get **one list** `a` of `n` profits, in the order of the lane.
- A split is a number `k`. Raghav gets **the first `k` shops**, `a[0]` to `a[k - 1]`. Sohan gets **the rest**, `a[k]` to `a[n - 1]`. The parts are **next to each other**: nobody picks shops from the middle.
- **Each brother gets at least one shop.** So `k` goes from `1` to `n - 1`. This is important: `k = 0` and `k = n` are not splits.
- The **difference** of a split is `|left sum - right sum|`. We want the **smallest** difference.
- We print **two numbers**: the best `k` and its difference. If two splits tie, the **smaller `k`** wins.
- One function returns **both** answers.

Before any logic, let's write the shape of the code:

```cpp
void bestSplit(const vector<long long>& a, int& bestK, long long& bestDiff) {
    // try the splits, keep the best k and its difference
}
```

Every part of this signature says something:

- `const vector<long long>& a`: no copy of the list (fast) and no change to it (safe).
- `int& bestK` and `long long& bestDiff`: two **reference parameters**. They are other names for variables in `main`, so the function can write two answers even though it returns `void`.

In Java there are no reference parameters for numbers. The Java version returns a small array, `return new long[] {bestK, bestDiff};`, and `main` reads `r[0]` and `r[1]`. In Python the function returns a pair.

We don't know the body yet. But we know the input (one list), the output (two numbers) and how they travel back.

### Questions about the shops

- How many shops at least? **2.** So there is always at least one split, `k = 1`.
- Can a profit be negative? **Yes**. A shop that lost money has a negative profit.
- Can a profit be zero? **Yes**.
- How big can a profit be? **Between -10^9 and 10^9.**
- How big can a sum be? **Up to `5·10^4 × 10^9 = 5·10^13`** in size. That is far beyond 2^31 − 1, so every sum needs `long long` (C++) or `long` (Java).

> **Note:** These questions look small, but each answer changes the code. "Negative?" means a longer prefix is not always a bigger prefix. "How big?" means `int` is not enough. "At least 2?" means we never have to print "no answer".

### Questions about `k`

- Smallest `k`? **1**, Raghav takes only the first shop.
- Largest `k`? **`n - 1`**, Sohan takes only the last shop.
- Can two splits give the same difference? **Yes**, and then we print the **smaller** `k`.
- Can the difference be `0`? **Yes**, when both parts add up to the same value.

### Questions about the output

- One line: `k`, a space, the difference.
- The difference is never negative, because it is an absolute value.
- There is always an answer.

Now we have a basic understanding. Let's move to the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
3 3              ->  1 0
```

**Why this example?** It is the smallest lane: two shops, one split. It is a good start because there is nothing to choose; we only check that the difference is computed right.

```text
1 1 1 1 10       ->  4 6
```

**Why this example?** The big shop is at the end, so the best split is the last one, `k = 4`: `4` against `10`. A loop that stops one step early, or that only looks at the middle, misses it.

```text
-5 2 3 0 0       ->  3 0
```

**Why this example?** It has a negative profit, two splits that tie (`k = 3` and `k = 4` both give `0`), and a whole lane that adds up to `0`. That last fact is a trap: `k = 0` would give `|0 - 0| = 0` too, but `k = 0` is not allowed.

```text
4 -2 7 1 -3 5    ->  5 2
```

**Why this example?** It mixes positive and negative profits, it is long enough to show a pattern but small enough to keep in our head, and the best split is not the first one. We use it for the hand run.

Some observations:

- There are only `n - 1` possible splits. So whatever we do, the answer is one of `n - 1` candidates.
- Because profits can be negative, the left sum does **not** always grow when `k` grows. In the last example it goes `4, 2, 9, 10, 7`. So we cannot stop early when the difference starts to grow; we must try every `k`.
- The two sums together always make the **total** of the lane. That total does not depend on `k`.

### Brute force

Let's start from the most direct idea: try every `k`, and for each one add up both parts.

Let's run it on `4 -2 7 1 -3 5`, starting from `k = 1`:

- `k = 1`: left `4`, right `-2 + 7 + 1 - 3 + 5 = 8`, difference `4`.
- `k = 2`: left `4 - 2 = 2`, right `7 + 1 - 3 + 5 = 10`, difference `8`.
- `k = 3`: left `9`, right `3`, difference `6`.
- `k = 4`: left `10`, right `2`, difference `8`.
- `k = 5`: left `7`, right `5`, difference `2`.

The smallest difference is `2`, at `k = 5`. That matches the expected output.

```python
best_k, best_diff = 1, None
for k in range(1, n):
    left = sum(a[:k])
    right = sum(a[k:])
    diff = abs(left - right)
    if best_diff is None or diff < best_diff:
        best_k, best_diff = k, diff
```

This is correct. But look at how much work it does. For **every** `k` it reads **all** `n` shops again: `k` of them for the left part and `n - k` for the right. That is `n` additions per split and `n - 1` splits, so about `n × n` additions. For `n = 5·10^4` that is about `2.5·10^9` additions. A computer does roughly `10^8` simple steps per second, and Python many fewer, so this takes many seconds. **Time limit exceeded.**

So the brute force is `O(n²)`. Can we do better? Let's think about which boxes are faster:

- `O(n log n)` usually means sorting. But sorting would mix up the shops, and the split depends on their **order** on the lane. Sorting is out.
- `O(n)` means one pass, with `O(1)` work for each `k`. Is there a way to get each difference in `O(1)`?

> **Note:** Don't decide yet which observation will help. Put them all on the table first, then try each one.

### Optimal

Look at the brute force again and ask: **what work is repeated?**

When we go from `k = 2` to `k = 3`, the left part grows by **one** shop, `a[2]`. The left sum for `k = 3` is the left sum for `k = 2` plus `a[2]`: `2 + 7 = 9`. We don't need to add `4` and `-2` again; we already know they make `2`.

So the left sum can be a **running sum**:

```text
left(k) = left(k - 1) + a[k - 1]
```

And the right part? Here the third observation helps. Both parts together are the whole lane, so:

```text
right(k) = total - left(k)
```

We add up the **total once**, before the loop. After that, each split needs **one addition** and **one subtraction**. That is `O(1)` per `k`, and `O(n)` overall.

Let's recap what we found:

1. The total of the lane does not depend on `k`, so we compute it once.
2. The left sum grows by one shop at each step, so we keep a running sum.
3. The right sum is `total - left`, so we never add it up.

There are a few rules left to handle:

- **#1 The range of `k`.** The loop runs `k = 1, 2, ..., n - 1`. Not `0`, not `n`.
- **#2 Ties.** We replace the best only when the new difference is **strictly smaller**. Then an equal difference later in the lane does not replace the earlier `k`, and the smallest `k` stays.
- **#3 The starting value of the best.** We must not start `best_diff` at `0`, because then nothing is ever "strictly smaller" and the answer stays `k = 1` with difference `0`. We start from the first real split: at `k = 1`, whatever the difference is, it becomes the best so far.
- **#4 Overflow.** `total`, `left`, `right` and the difference are all 64-bit.

Here is the pseudocode:

```text
total = sum of all a[i]
left = 0
for k = 1 to n - 1:
    left = left + a[k - 1]
    right = total - left
    gap = |left - right|
    if k == 1 or gap < best_diff:
        best_k = k
        best_diff = gap
return best_k, best_diff
```

Let's run it by hand on `4 -2 7 1 -3 5`. First the total: `4 - 2 + 7 + 1 - 3 + 5 = 12`. Now the loop, starting from `k = 1`:

- `k = 1`: `left = 0 + 4 = 4`, `right = 12 - 4 = 8`, `gap = 4`. First split, so `best_k = 1`, `best_diff = 4`.
- `k = 2`: `left = 4 - 2 = 2`, `right = 10`, `gap = 8`. `8 < 4`? No.
- `k = 3`: `left = 2 + 7 = 9`, `right = 3`, `gap = 6`. No.
- `k = 4`: `left = 10`, `right = 2`, `gap = 8`. No.
- `k = 5`: `left = 10 - 3 = 7`, `right = 5`, `gap = 2`. `2 < 4`? Yes: `best_k = 5`, `best_diff = 2`.

The function gives back `5` and `2`. Same as the brute force, with five small steps instead of five full sums.

Now the second example, `-5 2 3 0 0`, to check the tie rule. The total is `0`.

- `k = 1`: `left = -5`, `right = 5`, `gap = 10`. Best: `k = 1`.
- `k = 2`: `left = -3`, `right = 3`, `gap = 6`. Better: `k = 2`.
- `k = 3`: `left = 0`, `right = 0`, `gap = 0`. Better: `k = 3`.
- `k = 4`: `left = 0`, `right = 0`, `gap = 0`. `0 < 0`? **No**, so `k = 3` stays.

We print `3 0`, as expected.

A wrong turn worth seeing: once we write the running sum, it is tempting to make the loop "complete" and run it from `k = 0` to `k = n`, starting with `best_diff = |total|` for `k = 0`. On `-5 2 3 0 0` the total is `0`, so `k = 0` gets the difference `0` at once and can never be beaten. The code prints `0 0`: Raghav gets nothing, Sohan gets everything, and the "fair" split is not a split at all. **Lesson: when a problem says "each part non-empty", write that range into the loop itself, and test a case where the empty split would look perfect.**

> **Note:** A small rewrite shows the same thing in one formula: `left - right = left - (total - left) = 2·left - total`. So the difference is `|2·left - total|`. We want the prefix sum `left` that is closest to half the total. Writing it as an equation is a good habit: it often shows what really matters.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Is the total computed **once**, before the loop? Yes.
- Does the loop run from `k = 1` to `k = n - 1`? Yes: `for (int k = 1; k < n; k++)`.
- Does `left` add `a[k - 1]`, the last shop of Raghav's part? Yes. For `k = 1` that is `a[0]`.
- Is the comparison strict, `gap < bestDiff`? Yes, so ties keep the smaller `k`.
- Does the best start from the first real split, `k == 1`? Yes.
- Are `total`, `left`, `right`, `gap` and `bestDiff` 64-bit? Yes.
- In C++, do `bestK` and `bestDiff` have `&`, so `main` sees them? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

> **Note:** Keep the brute force after you write the fast version. Run both on many small random lanes (five or six shops, profits between `-5` and `5`) and compare the outputs. Small lanes with tiny values tie very often, so this quickly catches a `<=` that should be `<`, or a loop that starts at `0`. Comparing a slow, obviously correct program with a fast one is called **stress testing**, and it finds bugs that hand-made examples miss.

## Testing / Reflection

Let's watch the code on the first sample: the running sum, the right part from the total, and the moments when the best changes.

[[visual:split-total-dry-run]]

### What is the time complexity?

One pass for the total and one pass over the `n - 1` splits, each step `O(1)`. So the time complexity is `O(n)`. For `5·10^4` shops that is about `10^5` simple steps instead of `2.5·10^9`.

### What is the space complexity?

`O(1)` extra: a handful of variables. The list is passed by `const` reference, so it is not copied.

### Interesting observations

- The brute force repeated the same additions again and again. Asking **"what work is repeated?"** turned `O(n²)` into `O(n)`. The running sum is the first step towards **prefix sums**, a tool you will use in many later problems.
- "Each part non-empty" became the loop range `1..n-1`. Rules in the statement often turn into the **bounds** of a loop.
- The tie rule became one character: `<` instead of `<=`. Small symbols carry big rules.
- Two answers left the function at once. The C++ references and the Java array do the same job: the function computes both, and `main` gets both.
- Negative profits killed the idea of "stop when the difference starts to grow". With only positive values the difference first falls and then rises, and we could stop early; with negatives it can go up and down many times.

### Common mistakes

- Recomputing both sums for every `k`. Correct, but `O(n²)` and too slow.
- Letting `k` be `0` or `n`. One brother gets no shop.
- Using `<=`. On a tie the **last** best `k` wins.
- Starting `best_diff` at `0`. Nothing is ever strictly smaller, so the answer is wrong whenever the true best difference is above `0`.
- Keeping the sums in `int`. Three shops of `10^9` already overflow.
- Adding `a[k]` instead of `a[k - 1]`. Then Raghav's part has one shop too many.

### Edge cases our tests check

Two shops, all-loss lanes, lanes that add up to `0` (where `k = 0` would look perfect), every split tying (all zeros, or one big shop at each end with zeros between), the best split first, the best split last, mirrored lanes where the middle is perfect, sums far above 2^31 − 1, and long lanes of `5·10^4` shops.

### Related problems

- `sum-and-count-even`: the same "one function, two answers" pattern, in one pass.
- `min-and-max-together`: two answers again, with the "start the best from a real value" rule.
- `before-and-after-change`: a function that changes the caller's array, then a second function that returns two answers.

### Interview follow-ups

- "Split into a prefix and a suffix where the left sum is at most the right sum, as big as possible." Same loop, a different test inside it.
- "Answer many lanes, or many queries on one lane." Store the running sums in an array, `prefix[k]`, so any part sum is one subtraction. That is the prefix-sum array.
- "What if the brothers can take any shops, not only a prefix?" Then it is a different, much harder problem (subset sums). Recognising that the "next to each other" rule makes it easy is part of the answer.

**Reflection links a new idea to an old one: the running sum is the same "keep a running total" loop you already know, and the right part is just the total minus what you have already seen.**
