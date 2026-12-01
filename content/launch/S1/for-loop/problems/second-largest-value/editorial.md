## Problem

**Tsering's weather station in Leh gives `n` readings (1 ≤ n ≤ 10^5), each a whole number from −10^9 to 10^9. Print the second largest different value, or `NONE` if all the readings are the same. Use one loop and 2 variables.**

```text
Input:  5
        -4 7 2 7 5
Output: 5
```

Finding the largest value with a loop is a pattern you know: keep a "best so far" and update it. Here we keep 2 of them, the top and the runner-up. The hard part is the order of the updates and what to do with a copy of the top value.

## Understand The Problem

**Input.** The first line has `n`, and the starter has already read it. The second line has the `n` readings. You read them yourself, one by one, inside the loop.

- Can `n` be 1? **Yes.** Then there is only one value, no second one, and the answer is `NONE`.
- Can the same value come many times? **Yes.** In `-4 7 2 7 5` the 7 comes twice. "Different" means we count the value 7 once. So the second largest is 5, not 7.
- Can every reading be negative? **Yes.** The answer can be negative too, like −5.
- Do sums or products appear? No. We only compare numbers, and every value fits in an `int`.

**Output.** One line: the second largest different value, or the word `NONE`.

> **Note:** `NONE` is printed only when there is no second different value. That happens when `n = 1` or when all the readings are equal.

## Coming Up With The Solution

Keep 2 boxes: `first` (the largest so far) and `second` (the largest value smaller than `first`). For each reading `x`, there are 3 cases:

1. `x > first`: `x` is the new top. The old top drops to runner-up: `second = first`, then `first = x`.
2. `x < first` and `x > second`: `x` is a new runner-up: `second = x`.
3. Otherwise (`x == first`, or `x ≤ second`): nothing changes.

Before the loop, both boxes need a start value smaller than any reading. The readings are at least −10^9, so we use `LOW = −1000000001`. If `second` is still `LOW` after the loop, no second value was ever found.

**Example 1:** `-4 7 2 7 5` → `5`

Why this example? It is the first sample, and it has a copy of the top value. −4 becomes `first`. 7 is bigger, so `second = −4` and `first = 7`. 2 is between them, so `second = 2`. The second 7 equals `first`, so nothing happens. 5 is between 2 and 7, so `second = 5`.

**Example 2:** `-8 -8 -8` → `NONE`

Why this example? It is the second sample. The first −8 becomes `first`, and `second` stays `LOW`. The next 2 readings equal `first`, so nothing changes. After the loop `second` is still `LOW`, so we print `NONE`.

**Example 3:** `9 9 4` → `4`

Why this example? The top value comes twice in a row. If the code uses `x >= first` instead of `x > first`, the second 9 pushes the first 9 down into `second`, and the code prints 9. With `>` the second 9 is ignored, and 4 later becomes `second`.

**Example 4:** `-5 -3` → `-5`

Why this example? All the values are negative. If you start `first` and `second` at 0, no reading is ever bigger than 0, so the boxes never change, and the code gives a wrong answer. Starting at `LOW` makes −5 the top, then −3 the top and −5 the runner-up.

| Reading x | Case | first | second |
|---|---|---|---|
| −4 | new top | −4 | LOW |
| 7 | new top | 7 | −4 |
| 2 | new runner-up | 7 | 2 |
| 7 | equal to top | 7 | 2 |
| 5 | new runner-up | 7 | 5 |

**Observations.**

- In case 1 the order matters: copy `first` into `second` **before** you change `first`. The other order loses the old top.
- The check `x < first` in case 2 is what keeps copies of the top out of `second`.
- The start value must be smaller than every possible reading. 0 is not, because readings can be negative.

### Brute force

Put all the readings in a set to remove copies, sort the set from big to small, and take the 2nd item if there is one.

```text
READ n and the n readings
values ← the different readings, sorted from big to small
IF values has 2 or more items THEN PRINT values[2nd] ELSE PRINT "NONE"
```

It is easy to trust, and with Python's set and sort it is short. But it needs a list of all the readings and a sort, which are later chapters. The loop with 2 boxes needs no list at all.

### Optimal

```text
READ n
first ← LOW, second ← LOW
FOR i FROM 1 TO n:
    READ x
    IF x > first THEN
        second ← first
        first ← x
    ELSE IF x < first AND x > second THEN
        second ← x
IF second = LOW THEN PRINT "NONE" ELSE PRINT second
```

**A wrong turn: `x >= first`.** It looks harmless, but a copy of the top then counts as a new top, and the old top drops into `second`. For `9 9 4` the code prints 9. The problem asks for a different value, so a copy must change nothing.

**Another wrong turn: starting at 0.** For `-5 -3` nothing is ever bigger than 0, so `second` stays 0, and the code prints `NONE` or 0 instead of −5. A start value must lose to every real reading.

> **Note:** A sentinel like `LOW` is a value that can never be a real reading. It works only because the problem gives a lower limit (−10^9). Always pick it from the constraints, not from the samples.

## Writing The Solution

Check these before you submit:

- Do you read each reading inside the loop, `n` times in all?
- Do `first` and `second` start at a value below −10^9?
- In case 1, is `second = first` written before `first = x`?
- Is the new-top test `x > first`, with a strict `>`?
- Does the runner-up test check both `x < first` and `x > second`?
- Does `-8 -8 -8` print `NONE`, and `9 9 4` print 4?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `-4 7 2 7 5`.

[[visual:second-largest-dry-run]]

| Step | x | first | second |
|---|---|---|---|
| start | – | LOW | LOW |
| round 1 | −4 | −4 | LOW |
| round 2 | 7 | 7 | −4 |
| round 3 | 2 | 7 | 2 |
| round 4 | 7 | 7 | 2 |
| round 5 | 5 | 7 | 5 |

After the loop `second` is 5, not `LOW`, so 5 is printed.

**What is the time complexity?** O(n): one loop, and each round does at most 2 comparisons. The brute force is O(n log n) because of the sort.

**What is the space complexity?** O(1) for the loop: just `first`, `second` and `x`. The brute force keeps all the readings, O(n).

**Interesting observations.**

- The same idea works for the 2 smallest values: flip every `>` to `<` and start at a value above 10^9.
- If the problem said "second largest, copies allowed", then `9 9 4` would give 9, and `>=` would be right. Read the word "different" carefully.

**Common mistakes.**

- `>=` in the new-top test, so a copy of the top becomes `second`.
- Forgetting `x < first` in the runner-up test, with the same effect.
- Changing `first` before copying it into `second`.
- Starting at 0, which breaks for negative readings.
- Printing `LOW` instead of `NONE` when there is no second value.

> **Note:** Test 3 shapes every time: the top value twice, all values equal, and all values negative. Each one breaks a different wrong version.

**Related problems.** `perfect-number-check` also keeps a running value across a loop and decides at the end. `best-single-trade` keeps "the lowest price so far" in the same way, while it looks for the best profit.

**Interview follow-up.** How would you find the 3rd largest different value? Add a third box. A new top pushes `first` to `second` and `second` to `third`. A new runner-up pushes `second` to `third`. A value between `third` and `second` replaces `third`. Copies of any of the 3 change nothing.

**Keep `first` and `second`, start both below every reading, push `first` down only on a strictly bigger `x`, accept a runner-up only when `second < x < first`, and print `NONE` if `second` never moved.**
