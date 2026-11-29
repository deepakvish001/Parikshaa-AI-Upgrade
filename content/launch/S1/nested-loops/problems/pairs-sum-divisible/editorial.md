## Problem

**Box `i` holds `i` murukkus, for `i` from 1 to `n` (n ≤ 3000). Count the ways to pick 2 different boxes `i < j` whose total `i + j` can be shared equally by `k` children, that is, `(i + j) % k == 0`.**

```text
Input:  5 3
Output: 4
```

The last problem printed every pair `i < j`. This one walks the same triangle of pairs, but only counts the pairs that pass a test. It also brings back an old trap from the lesson: where the counter is reset.

## Understand The Problem

**Input.** 2 whole numbers `n` and `k`, already read for you.

- Can a box be paired with itself? **No.** For `k = 3`, boxes 3 and 3 would make 6, but you cannot give the same box 2 times.
- Is `2, 4` different from `4, 2`? **No.** It is one choice, counted once.
- What if `k = 1`? Every total is divisible by 1, so every pair counts: `n × (n − 1) / 2`.
- What if `k` is huge? The biggest total is `(n − 1) + n = 2n − 1`. If `k` is bigger than that, nothing works and the answer is 0.
- How big can the answer get? At most `3000 × 2999 / 2 = 4498500`, which fits in an `int`.

**Output.** One number: the count.

> **Note:** Write the test as `(i + j) % k == 0`, with brackets. `%` is done before `+`, so `i + j % k` means `i + (j % k)`, which is a different number.

## Coming Up With The Solution

The pairs of 2 different boxes are exactly the triangle from the lesson: `i` from 1 to `n`, and for each `i`, `j` from `i + 1` to `n`. For each pair we ask one question and add 1 to a counter if the answer is yes.

**Example 1:** `5 3` → `4`

Why this example? It is the first sample. Of the 10 pairs, 4 have a total divisible by 3: `1 2`, `1 5`, `2 4` and `4 5`. Boxes 3 and 3 would also make 6, but they are not a pair.

**Example 2:** `4 1` → `6`

Why this example? It is the second sample. With `k = 1` every pair works, so the answer is just the number of pairs, `4 × 3 / 2`. It checks that the triangle loop visits each pair exactly once.

**Example 3:** `9 5` → `8`

Why this example? `1 + 4 = 5`, but neither 1 nor 4 is a multiple of 5. A test like `i % k + j % k == 0` misses this pair, because the remainders 1 and 4 add up to 5, not 0.

**Example 4:** `3000 5999` → `1`

Why this example? `k = 2n − 1`, so only the biggest pair, `2999 3000`, works. The loops must go all the way to `n`, with `<=`.

| n k | Good pairs | Count |
|---|---|---|
| 5 3 | 1 2, 1 5, 2 4, 4 5 | 4 |
| 4 1 | all 6 pairs | 6 |
| 9 5 | 1 4, 1 9, 2 3, 2 8, 3 7, 4 6, 6 9, 7 8 | 8 |
| 3000 5999 | 2999 3000 | 1 |

**Observations.**

- The inner loop's start, `i + 1`, is what keeps a box from pairing with itself and stops double counts.
- The counter must live outside both loops. It collects the answer from every row of the triangle.
- The work is at most about 4.5 × 10^6 checks. That is fine even in Python.

### Brute force

A first try often walks the whole square: `j` from 1 to `n` as well. Then each pair is seen 2 times, `(i, j)` and `(j, i)`, and the diagonal `(i, i)` sneaks in. We can fix that: skip `i = j`, count, and halve the total at the end.

```text
READ n, k
ordered ← 0
FOR i FROM 1 TO n:
    FOR j FROM 1 TO n:
        IF i ≠ j AND (i + j) MOD k = 0 THEN ordered ← ordered + 1
PRINT ordered / 2
```

It is correct, and it is a good way to check the real answer. But it does twice the work, and it has 2 extra places to go wrong: forget `i ≠ j`, or forget the `/ 2`.

### Optimal

```text
READ n, k
count ← 0                             (once, before both loops)
FOR i FROM 1 TO n:
    FOR j FROM i + 1 TO n:            (each pair once, never i with i)
        IF (i + j) MOD k = 0 THEN count ← count + 1
PRINT count                           (once, after both loops)
```

**A wrong turn: the reset inside the outer loop.** It looks tidy to write `count = 0` at the top of the outer loop, next to the start of the inner loop. But that line now runs once per row, and each row wipes out the earlier rows. After the loops only the last row is left, `i = n`, and that row has no `j` at all. So the program always prints 0.

**Another wrong turn: adding the remainders.** `i % k + j % k == 0` sounds like "the remainders cancel", but 2 remainders are never negative, so their sum is 0 only when both are 0. The right idea would be `(i % k + j % k) % k == 0`, and the simplest is `(i + j) % k == 0`.

> **Note:** A good habit for any counter: say where it is set, where it grows, and where it is printed. Here it is set once before the loops, grows in the inner loop, and is printed once after the loops.

## Writing The Solution

Check these before you submit:

- Is `count = 0` before the outer loop, not inside it?
- Does the inner loop start at `j = i + 1`?
- Is the test `(i + j) % k == 0`, with brackets?
- Is the count printed once, after both loops, even when it is 0?
- Do `5 3` and `4 1` print 4 and 6?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `5 3`.

[[visual:boxes-dry-run]]

| i | j tried | Totals | Good j | count after the row |
|---|---|---|---|---|
| 1 | 2, 3, 4, 5 | 3, 4, 5, 6 | 2, 5 | 2 |
| 2 | 3, 4, 5 | 5, 6, 7 | 4 | 3 |
| 3 | 4, 5 | 7, 8 | none | 3 |
| 4 | 5 | 9 | 5 | 4 |
| 5 | nothing | none | none | 4 |

In total 4 + 3 + 2 + 1 + 0 = 10 pairs are checked, and 4 pass.

**What is the time complexity?** The test runs `n × (n − 1) / 2` times: O(n²), at most about 4.5 × 10^6. The brute force is also O(n²), with about 2 times the work.

**What is the space complexity?** O(1): `n`, `k`, `i`, `j` and the counter.

**Interesting observations.**

- For `k = 2` the good pairs are 2 odd boxes or 2 even boxes, because odd + odd and even + even are even.
- The answer does not depend on how big `k` is once `k > 2n − 1`: it is always 0.

**Common mistakes.**

- `j` from 1, which counts every pair 2 times and adds the `(i, i)` pairs.
- `count = 0` inside the outer loop, which always gives 0 here.
- `i + j % k` without brackets.
- Adding the remainders instead of taking the remainder of the sum.

> **Note:** A test with `k = 1` tells you at once if the loop shape is right, because the answer must be exactly `n × (n − 1) / 2`.

**Related problems.** `list-all-pairs` prints the same triangle of pairs. `dice-pair-total` counts pairs on a full grid, where order does matter.

**Interview follow-up.** What if `n` were 10^6? The O(n²) loops would be far too slow. Instead, group the boxes by their remainder `i % k`: a box with remainder `r` pairs with every box of remainder `(k − r) % k`. Counting the groups needs a list, which comes in the arrays chapter.

**Walk the triangle `j = i + 1 .. n`, test `(i + j) % k == 0` with brackets, and keep one counter that is set before the loops and printed after them.**
