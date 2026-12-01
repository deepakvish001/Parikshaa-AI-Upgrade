## Problem

**Shambhu has 1 mango crate of each weight from 1 to `n` kg (1 ≤ n ≤ 300). Count the ways to choose 3 different crates `a < b < c` with a total of exactly `s` kg (3 ≤ s ≤ 900). Use 2 loops for `a` and `b`, and work out `c`.**

```text
Input:  6 10
Output: 3
```

The lesson showed the triangle loop: `j` starts at `i + 1`, so every pair is visited once. This problem adds a third number. The natural idea is a third loop, but a little thinking shows that the third number is already decided by the first 2.

## Understand The Problem

**Input.** 2 whole numbers `n` and `s`, already read for you.

- Do 1, 3, 6 and 6, 1, 3 count as 2 ways? **No.** They are the same 3 crates. We count each set once, and we write it in the order `a < b < c`.
- Can 2 crates have the same weight? **No.** There is only 1 crate of each weight, so `a`, `b` and `c` must be different. That is why `s = 3` gives 0: 1 + 1 + 1 would need the 1 kg crate 3 times.
- What is the smallest and largest total? The lightest 3 crates make 1 + 2 + 3 = 6. The heaviest make `(n − 2) + (n − 1) + n = 3n − 3`. Outside that range the answer is 0.
- How big is the answer? For `n = 300` it is at most 11175, for a total near 451. An `int` is fine.

**Output.** 1 line with the count.

> **Note:** "Choose some items, order does not matter" is almost always solved by fixing an order like `a < b < c`. Each set then has exactly 1 way to be written, so it is counted exactly once.

## Coming Up With The Solution

Fix `a` with the outer loop and `b` with the inner loop. Now ask: which `c` would finish the set? Only 1 number can: `c = s − a − b`. So there is no need to try all values of `c`. We just check whether this one `c` is allowed.

The `c` is allowed when 2 things hold. First, `c > b`, which keeps the order `a < b < c` and makes all 3 weights different. Second, `c ≤ n`, so that such a crate exists.

**Example 1:** `6 10` → `3`

Why this example? It is the first sample. The pairs that work are `a, b = 1, 3` with `c = 6`, `1, 4` with `c = 5`, and `2, 3` with `c = 5`. Many other pairs give a `c` that is too big, like `1, 2` with `c = 7`, or too small, like `2, 5` with `c = 3`.

**Example 2:** `5 20` → `0`

Why this example? It is the second sample. Even the 3 heaviest crates make only 12 kg. Every pair gives `c > 5`, so nothing is counted, and the answer is 0.

**Example 3:** `10 27` → `1`

Why this example? 27 is the biggest total for `n = 10`, and only 8 + 9 + 10 reaches it. It checks the `c ≤ n` side at the very edge.

**Example 4:** `300 3` → `0`

Why this example? The total is tiny. `c = 3 − a − b` is 0 or less for every pair, so `c > b` always fails. A program that forgets `c > b` but checks `c ≥ 1` still prints 0 here, so this is not the test that catches it. `6 10` is.

| Input | Valid sets | Count |
|---|---|---|
| 6 10 | 1 3 6, 1 4 5, 2 3 5 | 3 |
| 5 20 | none | 0 |
| 10 27 | 8 9 10 | 1 |
| 3 6 | 1 2 3 | 1 |

**Observations.**

- For fixed `a` and `b`, the third weight has no freedom: it is `s − a − b`.
- The condition `c > b` does 2 jobs at once: it keeps the order and it keeps the weights different.
- `c` can come out 0 or negative when `s` is small. The test `c > b` already throws those away, because `b` is at least 2.

### Brute force

Use 3 loops, one for each crate, each starting just after the previous one, and check the sum.

```text
READ n, s
count ← 0
FOR a FROM 1 TO n:
    FOR b FROM a + 1 TO n:
        FOR c FROM b + 1 TO n:
            IF a + b + c = s THEN count ← count + 1
PRINT count
```

This is correct and easy to trust. But it visits every set of 3 crates, about `n × n × n / 6` of them. For `n = 300` that is about 4.5 × 10^6 rounds, and almost all of them have the wrong sum.

### Optimal

Replace the third loop by working out `c` directly.

```text
READ n, s
count ← 0
FOR a FROM 1 TO n:
    FOR b FROM a + 1 TO n:
        c ← s − a − b
        IF c > b AND c ≤ n THEN count ← count + 1
PRINT count
```

Now only about `n × n / 2` pairs are visited: about 4.5 × 10^4 for `n = 300`, which is 100 times fewer than the brute force.

**A wrong turn: counting every order.** If both loops run from 1 to `n` and you only check that the 3 weights are different, each set is found 6 times: as `1 3 6`, `1 6 3`, `3 1 6`, `3 6 1`, `6 1 3` and `6 3 1`. For `6 10` you get 18. You could divide by 6 at the end, but it is cleaner not to make the copies at all.

**Another wrong turn: forgetting `c > b`.** If you check only `1 ≤ c ≤ n`, then `c` may be smaller than `b`, which counts a set again in another order, or equal to `a` or `b`, which is not 3 different crates. For `6 10` that prints 12.

> **Note:** When a loop variable is fully decided by the others, compute it instead of looping over it. Here that turns 3 loops into 2.

## Writing The Solution

Check these before you submit:

- Does the outer loop run `a` from 1 to `n`?
- Does the inner loop start `b` at `a + 1`, not at 1 or at `a`?
- Is `c` worked out as `s - a - b` inside the inner loop?
- Is the check `c > b` with `>`, not `>=`?
- Is the check `c <= n` there too?
- Do `6 10` and `5 20` print 3 and 0?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `6 10`. The table shows the main pairs; every pair not shown gives a `c` that is not above `b`.

[[visual:triplets-dry-run]]

| a | b | c = 10 − a − b | c > b and c ≤ 6? | count |
|---|---|---|---|---|
| 1 | 2 | 7 | no, too big | 0 |
| 1 | 3 | 6 | yes | 1 |
| 1 | 4 | 5 | yes | 2 |
| 1 | 5 | 4 | no, not above b | 2 |
| 2 | 3 | 5 | yes | 3 |
| 2 | 4 | 4 | no, equal to b | 3 |

The program prints `3`.

**What is the time complexity?** The inner body runs about `n × n / 2` times, so the time is O(n²). For `n = 300` that is about 4.5 × 10^4 steps. The 3-loop brute force is O(n³).

**What is the space complexity?** O(1): `n`, `s`, `a`, `b`, `c` and the count.

**Interesting observations.**

- The answer for `s` equals the answer for `3n + 3 − s`. Replacing each weight `w` by `n + 1 − w` turns a set with total `s` into one with total `3n + 3 − s`.
- The most choices are in the middle, near `s = 3n / 2`.

**Common mistakes.**

- `b` starting at 1, so every set is counted in many orders.
- `c >= b` instead of `c > b`, which counts 2 crates of the same weight.
- Forgetting `c <= n`, which counts crates that do not exist.
- A third loop over `c` that is correct but much slower.

> **Note:** For counting problems, check a small case by hand with a full list, like the 3 sets for `6 10`. Then compare it with your program before you trust the big cases.

**Related problems.** `first-product-pair` searches pairs `a ≤ b` in loop order and stops at the first. `grid-product-sum` visits every pair of a full grid. `primes-count-trial` counts with an inner test for each number.

**Interview follow-up.** What if the hotel wanted 4 different crates? Use 3 loops for `a < b < c` and work out `d = s − a − b − c`, then check `d > c` and `d ≤ n`. The rule is the same: loop over all numbers but the last, and compute the last one.

**Fix the order `a < b < c`, loop over `a` and `b`, compute `c = s − a − b`, and count it when `b < c ≤ n`.**
