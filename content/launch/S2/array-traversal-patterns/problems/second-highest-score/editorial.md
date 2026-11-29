## Problem

**For each quiz round we get `n` final scores, which can be negative and can repeat. A function `secondHighest(a)` must return the largest score that is strictly smaller than the top score, using one walk with two variables, or a special value that makes the program print `NONE` when every score is the same.**

```text
Input                        Output
1                            87
7
52 87 87 -14 70 91 66
```

The top score is `91`. The largest score strictly below it is `87`. It appears twice, but equal scores count as one value, so the answer is `87`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later. This problem looks like "find the maximum, but one place lower", and that feeling is exactly what makes people rush. Three small details decide whether a solution is right, and we want to find all three before we type anything.

> **Note:** In an interview, ask your questions before you write code. For "second largest" there are always the same three questions: what about repeats, what about negative values, and what if there is no second one?

Let's break the statement into its **key parts**:

- The input has **many test cases**. Each one is a round with its own `n` and its own scores.
- For one round we must **return one value**: the runner-up score.
- The runner-up is the **second highest distinct score**. This is important: if the top score appears twice, the second copy is **not** the answer. For `75 75 60` the answer is `60`, not `75`.
- Scores can be **negative**. A whole round can finish below 0.
- If **every score is the same**, there is **no answer**, and the program prints `NONE`. This also covers a round with a single team.
- We should do it in **one walk** with **two variables**. That is the pattern this chapter teaches, and it is also what a CF-style judge expects as the clean solution.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long secondHighest(const vector<long long>& a) {
    long long first = LLONG_MIN;   // the largest so far
    long long second = LLONG_MIN;  // the largest strictly below first
    // one walk: update first and second
    return second;                 // still LLONG_MIN means "none"
}
```

We don't know the update rules yet. But we know what goes in (one round of scores), what comes out (one number, or `LLONG_MIN` as a signal), and which two things we must remember during the walk.

### Questions about the rounds

- How many rounds? **Up to 10^4.**
- How many scores in total? **Up to 10^5**, over all rounds together.
- Can a round be empty? **No**. At least 1 team.
- Can a round have only 1 team? **Yes**. Then the answer is `NONE`.

### Questions about the scores

- Can a score be negative? **Yes**, down to `-10^9`.
- Can a score be 0? **Yes**.
- Can scores repeat? **Yes**, including the top score.
- Are the scores sorted? **No**.
- Do the values fit in `int`? **Yes**, but we use `long long` / `long`, because we need a "nothing yet" value that is smaller than every real score, and `LLONG_MIN` is the natural choice.

> **Note:** Each "yes" above is a trap that one of our tests checks. Negative scores break a start at 0. Repeats break a `>=`. A single team breaks any code that assumes a second value exists.

### Questions about the output

- One line per round: a number, or the word `NONE` in capital letters.
- Can the answer be negative? **Yes**. For `-5 -9 -5 -7 -20` it is `-7`.
- Can the answer be the smallest allowed score, `-10^9`? **Yes**. For `-1000000000 -999999999` it is `-1000000000`. So our "none" signal must not be a value that a real answer could take. `-10^9` would be a bad signal; `LLONG_MIN` is safe because no score is that small.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
52 87 87 -14 70 91 66   ->  87
```

**Why this example?** It has everything at once: the top score `87` repeats, a value `70` becomes the runner-up for a while, and then a new top `91` arrives late and pushes `87` down. It is long enough to show every case and short enough to keep in our head.

```text
-5 -9 -5 -7 -20         ->  -7
```

**Why this example?** Every score is negative, and the top `-5` repeats. Any start at 0 fails here, and so does any code that counts the second `-5` as the runner-up.

```text
42 42 42                ->  NONE
```

**Why this example?** Every score is equal. There is no runner-up, and the code must notice that rather than print `42` or `0`.

```text
90 50 80 70             ->  80
```

**Why this example?** The top score comes first. The runner-up `80` arrives after it and is above the earlier candidate `50`. Code that only updates `second` when a new top arrives misses `80`.

We will use the first example for the hand run. It is the only one that shows all three update cases in one walk.

Some observations:

- The answer depends on the top score, so we must find the top score too. We cannot know the runner-up without knowing what it runs up to.
- The answer can be anywhere in the array, before or after the top score. So we must look at every box: we cannot do better than `O(n)`.
- Repeats of the top score must be **ignored**, not counted as a second value.
- "No answer" happens exactly when all scores are equal.

### Brute force

The most natural first idea uses two walks. Walk once to find the top score `top`. Walk again and find the largest score that is **strictly below** `top`. If the second walk finds nothing, every score was equal, so the answer is `NONE`.

```python
top = a[0]
for x in a:
    if x > top:
        top = x
best_below = None
for x in a:
    if x < top and (best_below is None or x > best_below):
        best_below = x
```

Let's check it on `52 87 87 -14 70 91 66`. The first walk gives `top = 91`. The second walk skips `91` and keeps the largest of the rest: `52`, then `87`, then `87` again (no change), `-14` (smaller), `70` (smaller than `87`), `66` (smaller). So `best_below = 87`. Correct.

This is a good solution. It is `O(n)` and every step is easy to explain. The `x < top` test handles repeats of the top for free, and `None` handles the "no answer" case. Its only cost is that it reads the array twice, and it needs the whole array stored before the second walk. In a stream of scores that arrive one by one, and are not kept, it would not work at all.

Another idea people reach for is "sort the scores and take the second from the end". That is a wrong turn for two reasons. First, sorting is not needed: it costs `O(n log n)` for an `O(n)` question, and it comes in a later stage of this course. Second, and more important, "the second from the end" is **wrong** with repeats: sorted, `52 87 87 -14 70 91 66` becomes `-14 52 66 70 87 87 91`, and the second from the end is `87` here only by luck. For `75 75 60` sorted as `60 75 75`, the second from the end is `75`, which is wrong. **Lesson: "second largest" means "second largest distinct value" here, and any position-based shortcut must skip repeats.**

So the question becomes: can we keep the brute force's correctness, but do it in **one** walk?

### Optimal

Let's think about what we must remember after looking at some boxes. If we remember the largest so far, `first`, and the largest value strictly below it, `second`, can we always update both when the next value `x` arrives? Let's try every possible `x`:

1. **`x > first`.** `x` is the new top. What happens to the old top? It does not disappear: it is now the largest value strictly below the new top. So `second = first`, then `first = x`. The order matters. If we write `first = x` first, we lose the old value.
2. **`x == first`.** A repeat of the top. Equal scores count as one value, so nothing changes.
3. **`x < first` and `x > second`.** `x` is not the top, but it beats the current runner-up. So `second = x`.
4. **`x <= second`.** Too small to matter. Nothing changes.

Let's recap what we found:

1. A new top **pushes the old top down** into `second`. This is the step people forget.
2. A repeat of the top changes **nothing**. This is why we need strict comparisons.
3. A value between `second` and `first` becomes the new `second`. This is the case that makes the problem more than "track the maximum".

What should `first` and `second` be before the walk? They must lose to any real score, so that the first real score becomes `first`. The scores can be as low as `-10^9`, so 0 is not safe. We use the smallest 64-bit value: `LLONG_MIN` in C++, `Long.MIN_VALUE` in Java. In Python we use a constant like `-(10**18)`, which is smaller than every score.

That start also gives us the "no answer" check for free. If `second` still holds the start value after the walk, no value was ever strictly below the top, which means every score was equal. Then we return the start value itself, and the harness prints `NONE`.

In pseudocode:

```text
first = second = SMALLEST
for each x in a:
    if x > first:            second = first; first = x
    else if x < first and x > second:  second = x
if second == SMALLEST: return "none"
return second
```

In Python:

```python
def second_highest(a):
    first = LOW
    second = LOW
    for i in range(len(a)):
        x = a[i]
        if x > first:
            second = first
            first = x
        elif x < first and x > second:
            second = x
    if second == LOW:
        return None
    return second
```

Let's run it by hand on `52 87 87 -14 70 91 66`, starting from index 0. We write `LOW` for the start value.

- `i = 0`, `x = 52`: `52 > LOW`, so `second = LOW`, `first = 52`.
- `i = 1`, `x = 87`: `87 > 52`, so `second = 52`, `first = 87`. The old top moved down.
- `i = 2`, `x = 87`: `87 > 87`? No. `87 < 87`? No. Nothing changes. The repeat is ignored.
- `i = 3`, `x = -14`: not above `87`, and `-14 > 52`? No. Nothing changes.
- `i = 4`, `x = 70`: not above `87`, but `70 < 87` and `70 > 52`, so `second = 70`.
- `i = 5`, `x = 91`: `91 > 87`, so `second = 87`, `first = 91`. The old top moved down again, and replaced `70`.
- `i = 6`, `x = 66`: not above `91`, and `66 > 87`? No. Nothing changes.

At the end `first = 91` and `second = 87`. `second` is not `LOW`, so we return `87`. Correct.

Now let's look at the wrong turns one at a time, because each of them passes the first sample and fails somewhere else.

**Wrong turn 1: `second` starts at 0.** Someone writes `first = a[0]; second = 0;` and walks from box 1. On `-5 -9 -5 -7 -20`, no score is above 0, so `second` stays `0` and we print `0`, a score nobody had. On `42 42 42` we also print `0` instead of `NONE`, because 0 is a "real-looking" value that hides the fact that nothing was found. **Lesson: a start value must be smaller than every possible input, and must be one you can recognise later.**

**Wrong turn 2: `x >= first` takes the new-top path.** It looks harmless, since "equal to the top is still the top". But on `75 75 60` the second `75` runs `second = first`, so `second` becomes `75`, and we print `75`. **Lesson: on the equal case, do nothing. Strict `>` keeps repeats out of `second`.**

**Wrong turn 3: update `second` only when a new top arrives.** This version has just the first case. On `90 50 80 70`, `90` becomes `first` and nothing after it is above `90`, so `second` never changes after box 0 and we print `NONE`. On `52 87 87 -14 70 91 66` it happens to print `87`, which is why the sample does not catch it. **Lesson: there are three cases, and the middle one, `second < x < first`, is the reason this problem needs two variables.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do `first` and `second` both start at the smallest 64-bit value, not at 0 and not at `a[0]`? Yes.
- In the new-top case, do we set `second = first` **before** `first = x`? Yes.
- Is the new-top test strict, `x > first`? Yes, so repeats of the top fall through.
- Does the middle case test both `x < first` and `x > second`? Yes.
- After the walk, do we return the start value when `second` never moved, so the harness prints `NONE`? Yes.
- Is the function called once per test case, with fresh `first` and `second` each time? Yes, they are local variables.

[[code-tabs]]

Notice how short this part is. The real work was in listing the cases for `x` and choosing the start value.

## Testing / Reflection

Let's watch the code on the first sample, step by step: which box is read, and when `first` and `second` change.

[[visual:second-highest-dry-run]]

### What is the time complexity?

Each round is one walk with at most two comparisons per box, so one round costs `O(n)`. Over all test cases the time complexity is `O(sum of n)`, at most `10^5` steps. The two-walk brute force is also `O(n)`; the gain is one pass instead of two, and no need to keep the array.

### What is the space complexity?

`O(1)` extra: two variables, whatever the size of the round.

### Interesting observations

- The whole solution is a list of cases for one new value `x`. Writing the cases first, and the code second, is what made it easy to get right.
- The start value does two jobs: it loses to every real score, and it marks "nothing found" at the end. That only works because it can never be a real score.
- Strict comparisons are how "distinct" shows up in code. Every `>` here is strict for a reason.
- The same pattern finds the two smallest values (flip every comparison), or the top two students with their names (keep indexes instead of values).
- The brute force and the optimal give the same answer on every input. Keeping a simple, obviously correct version around is a good way to test the clever one, and that is exactly what our `brute.py` does.

### Common mistakes

- Starting `second` at 0, which fails when every score is negative and hides the `NONE` case.
- Using `x >= first`, which counts a repeat of the top as the runner-up.
- Updating `second` only on a new top, which misses a runner-up that comes after the top.
- Writing `first = x; second = first;` in that order, which copies the new value into both.
- Using `-1000000000` as the "none" value. It is a real score, and also a real answer.
- Printing `none` or `None` instead of `NONE`. The checker compares text exactly.

### Edge cases our tests check

A single team, two equal teams, two teams in both orders, all scores negative, all zero, the top repeated many times before the answer, the answer after the top, rising and falling rounds, the largest and smallest scores `10^9` and `-10^9`, an answer of exactly `-10^9`, rounds where every line is `NONE`, `10000` tiny rounds, and one round of `100000` scores.

### Interview follow-ups

- "Find the second lowest distinct price." Flip every comparison and start both at the largest value. Our chapter has this as `second-lowest-price`.
- "Find the sum of the two highest scores, where the two can be equal." Now repeats **do** count, so the middle case becomes `x > second` without the `x < first` part. That is `top-two-sum`.
- "Find the third highest distinct score." Add a third variable and one more case. For a general `k`, a later chapter uses a heap.
- "Also say how many teams have the top score." Keep a counter that resets on a new top and grows on an equal one. That is `max-and-its-count`.

**Reflection links a new idea to an old one: the second highest is the running maximum with one more variable, and the new variable needs only three careful cases.**
