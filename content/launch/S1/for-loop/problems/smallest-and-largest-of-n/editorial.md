## Problem

**Read `n` whole numbers (1 ≤ n ≤ 10^5, each from −10^9 to 10^9) and print the smallest and the largest of them on one line, separated by a space.**

```text
Input:  5
        12 -7 30 0 -7
Output: -7 30
```

This is the "best so far" idea from the decisions chapter, now inside a loop. We keep 2 best values at the same time: one for the smallest and one for the largest. The only hard part is where they start.

## Understand The Problem

**Input.** Line 1 has `n`. Line 2 has the `n` daily results. The starter reads `n` only, and your code reads the results.

- Can `n` be 1? **Yes.** Then the one value is both the smallest and the largest, like `-5 -5`.
- Can every value be positive? **Yes.** Then 0 is smaller than all of them, but 0 is not in the list, so it must never be printed.
- Can every value be negative? **Yes.** Then 0 is larger than all of them, and again it must never be printed.
- Do the values fit in an `int`? **Yes.** 10^9 is below 2147483647, and we never add them.

**Output.** One line: the smallest value, a single space, the largest value.

**Process.** Take the first value as both "smallest so far" and "largest so far". For each next value, replace the smallest if the new one is smaller, and the largest if the new one is larger.

> **Note:** A "so far" value must start as one of the real values. Day 1 is always there, because `n ≥ 1`, so it is the safe start for both.

## Coming Up With The Solution

Let us follow a few lists by hand.

**Example 1:** `12 -7 30 0 -7` → `-7 30`

Why this example? It is the first sample, a normal mix. Start with small = big = 12. Then −7 is smaller, so small = −7. Then 30 is bigger, so big = 30. Then 0 changes nothing. Then −7 again changes nothing, since it is not strictly smaller. The answer is `-7 30`. Repeated values are no problem.

**Example 2:** `15 8 23 42` → `8 42`

Why this example? It is the second sample, and every value is positive. If small starts at 0, then no value is ever below 0, and you print `0 42`. But 0 is not in the list. This one sample catches the most common start bug.

**Example 3:** `-3 -9 -1` → `-9 -1`

Why this example? Every day is a loss. If big starts at 0, no value ever beats it, and you print `-9 0`. The fix is the same as before: start from day 1, which is −3.

**Example 4:** `5000000 2000000 9000000` → `2000000 9000000`

Why this example? Some code starts small at a "big number" like 1000000, and big at −1000000. That looks safe, but the values here are bigger than that guess. Small stays at 1000000, which is not in the list. A guessed start must be beyond every possible value, so it is simpler not to guess.

**Observations.**

- Each new value needs 2 separate checks, one for small and one for big. They are 2 plain `if` blocks.
- After day 1, the loop runs for days 2 to `n`, which is `n − 1` rounds. With `n = 1` it runs 0 rounds, and day 1 is the answer.
- Using `<` or `<=` does not change the printed values here, because we print values, not positions.

### Brute force

Put all the values in order from smallest to largest, then print the first and the last.

```text
values ← all n numbers
sort values from small to big
PRINT values[first], values[last]
```

It is correct, but it keeps the whole list and sorts it, about n × log n steps. It also needs lists and sorting from later chapters. We use it only as an independent check.

### Optimal

One pass, 2 "so far" values:

```text
READ n
READ x1
small ← x1, big ← x1
FOR i FROM 2 TO n:
    READ x
    IF x < small THEN small ← x
    IF x > big   THEN big ← x
PRINT small, big
```

At most 10^5 rounds, 2 compares each, and nothing is stored.

**A wrong turn: starting both at 0.** It is a habit from sums. With `small = 0`, a list of only positive values prints 0 as the smallest. With `big = 0`, a list of only negative values prints 0 as the largest. Both answers are not even in the list.

**Another wrong turn: a guessed big start.** `small = 1000000` works for small tests and fails as soon as every value is above 1000000. If you must use a sentinel, it has to be beyond the limits, like `small = 10^9 + 1`. Day 1 needs no thinking.

**A third wrong turn: `else if` between the 2 checks.** With the day 1 start, `else if (x > big)` happens to be correct, since a new smallest can never be a new largest. But if you start in some other way, the `else` can skip an update. 2 plain `if` blocks are always safe.

> **Note:** Before a "so far" loop, ask: is my start value one of the real values, or beyond all of them? If it is neither, some test will print a value that was never in the input.

## Writing The Solution

Check these before you submit:

- Do both small and big start at the first value?
- Does the loop run from day 2 to day `n`, reading one value each round?
- Are there 2 separate checks, `x < small` and `x > big`?
- Do you print small first, then a space, then big?
- Does `15 8 23 42` print `8 42`, and `-3 -9 -1` print `-9 -1`?
- Does `n = 1` print the same value twice?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:small-large-dry-run]]

| Day | x | small | big |
|---|---|---|---|
| 1 | 12 | 12 | 12 |
| 2 | -7 | -7 | 12 |
| 3 | 30 | -7 | 30 |
| 4 | 0 | -7 | 30 |
| 5 | -7 | -7 | 30 |

After day 5 the loop ends, and `-7 30` is printed.

**What is the time complexity?** O(n): one round per value, with 2 compares each. The brute force is O(n log n).

**What is the space complexity?** O(1) in C, C++ and Java, which read one value at a time. The brute force keeps all `n` values.

**Interesting observations.**

- The same loop can track more at once: the total, the count of losses, the first day of the best. Each needs its own variable with its own correct start.
- Small and big are always values from the input, so they always fit in the same type as the input.

**Common mistakes.**

- Starting small or big at 0.
- Starting with a guessed number that is not beyond the limits.
- Reading day 1 for the start and then reading it again inside the loop, which shifts every value by one.
- Printing big before small, or with a comma.
- A loop that starts at 1 after day 1 was already read, so it reads one value too many.

> **Note:** Always test 3 kinds of lists for min and max: all positive, all negative, and a single value. Together they catch almost every start bug.

**Related problems.** `average-of-marks` reads `n` values with the same kind of loop and keeps a total. `count-multiples-range` uses a loop with an `if` to count.

**Interview follow-up.** What if you also need the second smallest value? Keep 2 values, `first` and `second`. When a new value is below `first`, the old `first` moves down to `second`. When it is between them, it becomes the new `second`. The start rule is the same: begin from real values, not from 0.

**Start both the smallest and the largest at the first value, update each with its own `if` for days 2 to `n`, and print smallest then largest.**
