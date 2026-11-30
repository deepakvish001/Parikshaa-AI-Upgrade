## Problem

**Hiralal lists every room `i` by `j` metres with `1 ≤ i < j ≤ n` (1 ≤ n ≤ 1000). For each room, the biggest square tile that fits exactly has side `gcd(i, j)`. Print the sum of `gcd(i, j)` over all the rooms.**

```text
Input:  4
Output: 7
```

This problem mixes 2 tools from the loops module. The pair loops come from the nested-loops chapter. Euclid's remainder loop comes from the while-loop chapter. Each tool is easy alone. The bugs come when you put one inside the other.

## Understand The Problem

**Input.** One number `n`, already read for you.

- Which rooms count? Every pair with `i < j`. So `(2, 4)` counts once. `(4, 2)` is the same room and does not count again. `(3, 3)` is not a room at all, because `i < j` fails.
- How many rooms are there? For `n = 4` there are 6. In general there are `n × (n − 1) / 2`. For `n = 1000` that is 499500 rooms.
- What is the smallest gcd? It is 1, because 1 divides every number. So the answer is at least the number of rooms.
- What if `n = 1`? There is no pair, so the sum is 0, and you must still print `0`.
- How big can the answer get? For `n = 1000` it is under 2 × 10^6. That fits in an `int`, but a `long long` total costs nothing.

**Output.** One number: the sum.

> **Note:** Before you code a pair problem, write the pairs for a tiny `n` by hand. For `n = 4` the list is (1, 2), (1, 3), (1, 4), (2, 3), (2, 4), (3, 4). If your loops make a different list, they are wrong, whatever the gcd part does.

## Coming Up With The Solution

Split the job into 2 loops that you already know.

1. **The pair loops.** `i` goes from 1 to `n`. Inside, `j` goes from `i + 1` to `n`. Starting `j` at `i + 1` gives each room once and skips `(i, i)`.
2. **Euclid's loop.** For one pair, repeat `r = a % b; a = b; b = r;` until `b` is 0. Then `a` is the gcd.

The link between them is the key step. Euclid's loop **changes** `a` and `b`. If you give it `i` and `j` themselves, it destroys the loop counters. So copy first: `a = i`, `b = j`. The lesson calls this "keep a copy" (trap 4 in the list of 10).

**Example 1:** `n = 4` → `7`

Why this example? It is the first sample, and its 6 rooms fit in a table. 5 rooms have gcd 1 and only (2, 4) has gcd 2. So the sum is 5 + 2 = 7.

| Room | gcd |
|---|---|
| (1, 2) (1, 3) (1, 4) | 1 each |
| (2, 3) | 1 |
| (2, 4) | 2 |
| (3, 4) | 1 |

**Example 2:** `n = 6` → `20`

Why this example? It is the second sample, with 15 rooms. 4 rooms share a bigger divisor: (2, 4), (2, 6) and (4, 6) have gcd 2, and (3, 6) has gcd 3. That gives 11 + 2 + 2 + 2 + 3 = 20. It checks that the gcd part is real, not just a count of the rooms.

**Example 3:** `n = 1` → `0`

Why this example? The inner loop starts at `j = 2`, which is past `n`, so it never runs. The total stays 0, and `0` is printed. Zero passes is a normal case, not an error.

**Example 4:** `n = 7` → `26`

Why this example? 7 is prime, so the 6 new rooms (1, 7) to (6, 7) all have gcd 1. The rooms below 7 are the same as for `n = 6` and give 20. So the answer is 20 + 6 = 26. It shows how the answer grows by one new column of rooms each time `n` grows by 1.

**Observations.**

- In Euclid's first pass `a < b`, so `a % b` is just `a`. The pass swaps the 2 numbers. You do not need to put the bigger one first.
- For numbers up to 1000, Euclid needs at most 15 passes. For `n = 1000` the whole program does about 3.2 × 10^6 passes.
- Going from `n − 1` to `n` adds only the rooms `(i, n)`. That is why each answer is the last answer plus one new column.

### Brute force

Find each gcd the literal way. Try `d = i`, then `i − 1`, and so on. Stop at the first `d` that divides both numbers.

```text
READ n
total ← 0
FOR i FROM 1 TO n:
    FOR j FROM i + 1 TO n:
        d ← i
        WHILE i % d ≠ 0 OR j % d ≠ 0:
            d ← d − 1
        total ← total + d
PRINT total
```

It is correct, and it is easy to trust. But for `n = 1000` it takes about 1.7 × 10^8 steps, which is too slow in Python.

### Optimal

```text
READ n
total ← 0
FOR i FROM 1 TO n:
    FOR j FROM i + 1 TO n:
        a ← i
        b ← j
        WHILE b ≠ 0:
            r ← a % b
            a ← b
            b ← r
        total ← total + a
PRINT total
```

**A wrong turn: `j` starts at 1.** It feels natural to loop `j` from 1 to `n` like `i`. Now every room comes 2 times, as `(i, j)` and `(j, i)`. Also each `(i, i)` is in, and it adds `i`. For `n = 4` that prints 2 × 7 + 10 = `24`.

**Another wrong turn: Euclid on `i` and `j`.** In C++ or Java this can even loop forever, because `j` keeps being set back to 0. In Python the `for` does not break, but `i` is now a gcd. The next room of the row is worked out with that changed `i`. For `n = 4` the room (2, 4) becomes `gcd(1, 4)` and the program prints `6`.

> **Note:** A loop counter belongs to its loop. If an inner piece of code needs to change a number, give it a copy. This rule fixes the second wrong turn for good.

## Writing The Solution

Check these before you submit:

- Does `j` start at `i + 1`, not at 1 or at `i`?
- Do you copy `i` and `j` into `a` and `b` for **every** pair, inside the inner loop?
- Does Euclid's loop stop when `b` is 0, and do you add `a`, not `b`?
- Is `total` set to 0 once, before both loops, and printed once, after them?
- Does `n = 1` print `0`?
- Do the samples print `7` and `20`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `n = 4`.

[[visual:pair-gcd-dry-run]]

| i | j | a after Euclid | total |
|---|---|---|---|
| 1 | 2, 3, 4 | 1, 1, 1 | 3 |
| 2 | 3 | 1 | 4 |
| 2 | 4 | 2 | 6 |
| 3 | 4 | 1 | 7 |

Notice that `i` and `j` in the table are never changed by Euclid. Only `a` and `b` move.

**What is the time complexity?** The pair loops make `n × (n − 1) / 2` rooms, and Euclid needs at most about `log n` passes for each. So it is O(n^2 log n). For `n = 1000` that is about 3.2 × 10^6 passes, which runs in well under a second even in Python. The brute force is O(n^3), about 1.7 × 10^8 steps.

**What is the space complexity?** O(1): a few whole numbers.

**Interesting observations.**

- The answer is never smaller than the number of rooms, because every gcd is at least 1. For `n = 1000` there are 499500 rooms and the answer is about 4 times that.
- The rooms with gcd 1 are the "coprime" pairs from `coprime-pairs-count`. This problem adds the gcd itself instead of counting 1.

**Common mistakes.**

- Starting `j` at 1, so each room is counted 2 times and `(i, i)` is added.
- Running Euclid on the loop counters.
- Copying `i` into `a` once per row, outside the inner loop. After the first room, `a` is already a gcd.
- Adding `b` after the loop. At that point `b` is always 0.

> **Note:** Test a pair program with `n = 1` and `n = 2` first. `n = 1` must give 0 rooms, and `n = 2` must give exactly 1 room. Most loop-limit bugs show up right there.

**Related problems.** `coprime-pairs-count` uses the same pair loops and Euclid, but counts the pairs with gcd 1. `gcd-by-remainder` is Euclid's loop alone, for one pair. `list-all-pairs` prints the pairs `i < j`, which is the outer half of this problem.

**Interview follow-up.** What if `n` were 10^6? Then 5 × 10^11 pairs are far too many to try. A faster way counts, for each `g`, how many pairs have gcd exactly `g`, starting from the biggest `g`. That needs arrays, which come in a later module.

**Make the pairs with `j` from `i + 1`, run Euclid on copies `a` and `b`, and add `a` to the total.**
