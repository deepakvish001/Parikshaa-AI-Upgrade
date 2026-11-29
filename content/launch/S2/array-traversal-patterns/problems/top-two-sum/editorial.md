## Problem

**We get the final scores of the players. We must return the sum of the two biggest scores, from two different players, in one walk, inside a function `topTwoSum(a)`.**

```text
Input                Output
6                    164
45 82 67 82 30 71
```

Two players scored `82`, the top score. They are two different players, so both go to the final, and `82 + 82 = 164`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Second largest" has two meanings, and the question tells you which one.

Let's break the statement into its **key parts**:

- We get `n` and then `n` **scores**.
- We want the **two biggest values from two different boxes**. A repeat of the top score counts as the second one. This is important.
- We **return their sum**. The harness prints it.
- One walk: we keep the top two while we go.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long topTwoSum(const vector<long long>& a) {
    long long first = ..., second = ...;
    // walk the rest and keep the two biggest
    return first + second;
}
```

We don't know how to start `first` and `second` yet. The questions below decide it.

### Questions about the list

- How many players at least? **2**, so `a[0]` and `a[1]` always exist.
- How many at most? **10^5.**
- Can scores repeat? **Yes**. And a repeat is a real second player.

### Questions about the scores

- Can a score be negative? **Yes**. Wrong answers take points away.
- Can every score be negative? **Yes**. Then the answer is negative too.
- How big? **From -10^9 to 10^9.** The sum is between `-2000000000` and `2000000000`. That just fits in an `int`, but we keep it in 64 bits so we never have to check.

> **Note:** "Two biggest" in the lesson's worked example meant two **distinct** values. Here it means two **players**. Same words, a different rule. Read which one the statement wants before you reuse code.

### Questions about the output

- Is there always an answer? **Yes**, at least two players.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
45 82 67 82 30 71   ->  164
```

**Why this example?** The top score appears twice, and a smaller score, `71`, could be mistaken for the second. Only `82 + 82` is right.

```text
-15 -40 -8 -22      ->  -23
```

**Why this example?** Every score is negative. The best two are `-8` and `-15`, and any start value like `0` would beat them all.

```text
5 5                 ->  10
```

**Why this example?** The smallest input, and both players have the same score. The answer uses both boxes.

We will use the first example for our hand run. It has a repeated top score and values on both sides of the second place.

Some observations:

- This is the two-variable walk from the lesson: `first` is the biggest so far, `second` is the next one.
- When a new value beats `first`, the old `first` **moves down** to `second`. We must not lose it.
- When a value does not beat `first` but beats `second`, it becomes `second`. A value **equal** to `first` lands here too, and that is what we want.
- We start from **real boxes**: the bigger of `a[0]` and `a[1]` is `first`, the other is `second`.

### Brute force

The most direct idea: try every pair of two different players and keep the biggest sum.

```python
best = None
for i in range(n):
    for j in range(i + 1, n):
        s = scores[i] + scores[j]
        if best is None or s > best:
            best = s
```

This is correct, and `j` starts at `i + 1`, so it never pairs a player with himself. But it checks about `n * n / 2` pairs. For `10^5` players that is about `5·10^9` sums, far too slow.

### Optimal

We set `first` and `second` from boxes 0 and 1, then walk from `i = 2`:

- if `a[i] > first`: `second = first`, then `first = a[i]`;
- else if `a[i] > second`: `second = a[i]`.

```python
def top_two_sum(a):
    if a[1] > a[0]:
        first, second = a[1], a[0]
    else:
        first, second = a[0], a[1]
    for i in range(2, len(a)):
        if a[i] > first:
            second = first
            first = a[i]
        elif a[i] > second:
            second = a[i]
    return first + second
```

Let's run it by hand on `45 82 67 82 30 71`, starting from index 0:

- `i = 0` and `i = 1`: `82 > 45`, so `first = 82`, `second = 45`.
- `i = 2`: `67 > 82`? No. `67 > 45`? Yes: `second = 67`.
- `i = 3`: `82 > 82`? No. `82 > 67`? Yes: `second = 82`. The second top player.
- `i = 4`: `30` beats neither.
- `i = 5`: `71 > 82`? No. `71 > 82`? No.

The answer is `82 + 82 = 164`, the same as the expected output.

A wrong turn worth seeing: the lesson's second-largest walk uses `a[i] < first && a[i] > second`, to skip repeats of the top. Here that skips the second `82`, `second` ends at `71`, and we print `153`. On `5 5 5`, `second` is never set at all. Another slip is starting both at `0`: on `-15 -40 -8 -22` nothing beats `0`, and we print `0`. **Lesson: before you reuse a pattern, check what it does on ties. And start from real boxes, not from a guess.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do `first` and `second` start from boxes 0 and 1, in the right order? Yes.
- Does the loop start at `i = 2`, so no box is used twice? Yes.
- Does a new top push the old `first` down into `second` **before** we overwrite it? Yes.
- Is the second test plain `a[i] > second`, so a repeat of the top is kept? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each score, and when `first` or `second` changes.

[[visual:top-two-sum-dry-run]]

### What is the time complexity?

One walk with at most two comparisons per score, so the time complexity is `O(n)`. The brute force was `O(n^2)`.

### What is the space complexity?

`O(1)` extra: `first` and `second`.

### Interesting observations

- The order of the two lines `second = first; first = a[i];` matters. Swap them and both become `a[i]`.
- The only difference between "two biggest players" and "two biggest distinct values" is one condition, `a[i] < first`.
- Starting from `a[0]` and `a[1]` makes the code right for any values, negatives included.

### Common mistakes

- Skipping a value equal to `first`, as in the distinct version.
- Starting `first` and `second` at `0`, which fails when the scores are negative.
- Writing `first = a[i]` before `second = first`, which loses the old top.

### Edge cases our tests check

Two players, two equal players, every score equal, every score negative, the top score shared by several players, rising scores, falling scores, the extremes `-1000000000` and `1000000000`, and long lists of `75000` players.

### Interview follow-ups

- "Print the two scores, not the sum." Return both variables.
- "Now the top two must be **different** scores." Add `a[i] < first` to the second test, and decide what to print when every score is equal.

**Reflection links a new idea to an old one: this is the lesson's two-variable walk, and one small condition decides whether a tie at the top counts.**
