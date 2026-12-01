## Problem

**We get the profit or loss of every day. We must return the biggest value and how many times it appears, in one walk, inside a function `maxAndItsCount(a)`.**

```text
Input                        Output
8                            900 3
550 720 610 720 900 480 900 900
```

The best day made `900`, and three days made exactly `900`. The value `720` appeared twice, but it is not the best.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. One answer can change how you start a variable, and that is the whole bug in this problem.

Let's break the statement into its **key parts**:

- We get `n` and then `n` **results**, one per day.
- We need the **biggest value** and its **count**: how many boxes hold exactly that value.
- We must do it in **one walk**. So while we walk, the best can still change, and the count must follow it.
- We **return two numbers**. The harness prints them.

Before any logic, let's write the shape of the code we will fill in:

```cpp
struct MaxCount {
    int value;
    int count;
};

MaxCount maxAndItsCount(const vector<int>& a) {
    // walk once, keep the best so far and its count
    return {best, count};
}
```

A small record with two fields is a clean way to return two numbers. We don't know the loop yet, but we know what comes out.

### Questions about the list

- Can the list be empty? **No**. There is at least 1 day.
- How long can it be? **Up to 10^5 days.**
- Can values repeat? **Yes**. That is the point of the count.

### Questions about the values

- Can a value be negative? **Yes**. A loss.
- Can every value be negative? **Yes**. A week of rain.
- How big? **From -10^9 to 10^9.** An `int` holds that, and the count is at most `10^5`.

> **Note:** "Can every value be negative?" is the most important question here. If the answer is yes, any start value like `0` is a lie: `0` may not be in the list at all.

### Questions about the output

- What is the smallest count? **1**: the biggest value is in the list at least once.
- What is the biggest count? **n**, when every day is equal.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
550 720 610 720 900 480 900 900   ->  900 3
```

**Why this example?** The best changes twice on the way (`550`, then `720`, then `900`), and `720` repeats before `900` arrives. A count that does not start again would be wrong here.

```text
-700 -300 -900 -300 -1200         ->  -300 2
```

**Why this example?** Every day is a loss. The answer is a negative number, and it appears twice.

```text
5 5 5                             ->  5 3
```

**Why this example?** Every value is equal, so the count is `n`. The best never changes after box 0.

We will use the first example for our hand run. It has eight values, two changes of the best and three repeats: every case in one list.

Some observations:

- This is the max pattern from the lesson with **one more variable**: `count` travels with `best`.
- When we find a **new** best, the old count is about the old best. It no longer means anything, so it starts again at `1`.
- When we find a value **equal** to the best, the count grows by `1`.
- A smaller value changes nothing.

### Brute force

The most direct idea is two walks: first find the biggest value, then walk again and count it.

```python
biggest = max(days)
times = 0
for x in days:
    if x == biggest:
        times += 1
```

This is correct and still `O(n)`. But the statement asks for one walk, and the two-variable walk is the pattern we want to practise: it also works when the numbers arrive one at a time and cannot be read twice.

### Optimal

We start from box 0: `best = a[0]` and `count = 1`, because we have seen that value once. Then for each `i` from `1`:

- if `a[i] > best`: `best = a[i]` and `count = 1`;
- else if `a[i] == best`: `count += 1`.

```python
def max_and_its_count(a):
    best = a[0]
    count = 1
    for i in range(1, len(a)):
        if a[i] > best:
            best = a[i]
            count = 1
        elif a[i] == best:
            count += 1
    return best, count
```

Let's run it by hand on `550 720 610 720 900 480 900 900`, starting from index 0:

- `i = 0`: `best = 550`, `count = 1`.
- `i = 1`: `720 > 550`, a new best. `best = 720`, `count = 1`.
- `i = 2`: `610` is smaller. No change.
- `i = 3`: `720 == 720`. `count = 2`.
- `i = 4`: `900 > 720`, a new best. `best = 900`, `count = 1`.
- `i = 5`: `480` is smaller. No change.
- `i = 6`: `900 == 900`. `count = 2`.
- `i = 7`: `900 == 900`. `count = 3`.

The answer is `900 3`, the same as the expected output.

A wrong turn worth seeing: if we forget `count = 1` on a new best, the count of `720` carries over into `900`. Written as two separate `if`s, that code prints `900 6`, because it counts every time the best grew or was matched. Another slip is starting with `best = 0` and `count = 0`. On `-700 -300 -900 -300 -1200` nothing is bigger than `0` or equal to it, so the code prints `0 0`, and `0` is not even in the list. **Lesson: a count belongs to one value. When the value changes, the count starts again. And start the best from a real box, not from a guess.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `best` start at `a[0]` and `count` at `1`? Yes.
- Does the loop start at `i = 1`, so box 0 is not counted twice? Yes.
- Does a new best set `count = 1`? Yes.
- Is it `else if`, so a new best is not also counted as equal? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: when a new best arrives and when an equal value adds to the count.

[[visual:max-and-its-count-dry-run]]

### What is the time complexity?

One walk, one or two comparisons per box, so the time complexity is `O(n)`.

### What is the space complexity?

`O(1)` extra: `best` and `count`.

### Interesting observations

- Two variables can move together in one walk. The rule is to decide, for each, what happens on "bigger", "equal" and "smaller".
- The order of the tests matters: check `>` first, then `==`. With `else if`, each box takes exactly one branch.
- Starting from `a[0]` works for any values. Starting from `0` works only if you know a value `>= 0` exists.

### Common mistakes

- Not resetting the count to `1` on a new best.
- Starting `best` at `0`, which fails when every value is negative.
- Starting the loop at `0` after `count = 1`, which counts box 0 twice.

### Edge cases our tests check

One day, every day equal, every day a loss, a best that changes many times, a best that appears only once at the very end, values `-1000000000` and `1000000000`, and long lists of `75000` days.

### Interview follow-ups

- "Also return the first day the best appeared." Save `i` together with `best` when a new best arrives.
- "Do the same for the smallest value." Flip `>` to `<`; the count logic stays the same.

**Reflection links a new idea to an old one: the count is the counting pattern, but it is tied to the max pattern, so it starts again whenever the max changes.**
