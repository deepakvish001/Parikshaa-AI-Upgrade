## Problem

**An orange pyramid has `n` square layers (1 ≤ n ≤ 10^6). Layer `i` holds `i × i` oranges. Print the total number of oranges, 1² + 2² + … + n², as a 64-bit number.**

```text
Input:  4
Output: 30
```

This is the first counting loop of the for chapter where the size of the answer really matters. The loop itself is 2 lines. The care goes into 3 small choices: where the loop starts, where it stops, and how big the boxes are.

## Understand The Problem

**Input.** One whole number `n`, the number of layers. The starter has already read it.

- Can `n` be 1? **Yes.** Then there is only the top orange, and the answer is 1.
- Is layer `n` included? **Yes.** The bottom layer is `n × n`, and it is the biggest one. Leaving it out is the most common bug here.
- How big can the answer get? For `n = 10^6` it is 333333833333500000, about 3.3 × 10^17. That is far above 2^31 − 1 = 2147483647, the largest `int`.

**Output.** One line with one number: the total. No commas, no words.

**Process.** For every layer from 1 to `n`, add its square to a running total.

> **Note:** "Up to `n`" means `n` is counted. Before you write the loop, count its rounds: `for (i = 1; i <= n; i++)` runs `n` rounds, one per layer. With `i < n` it runs only `n − 1`.

## Coming Up With The Solution

Let us add a few pyramids by hand first.

**Example 1:** `4` → `30`

Why this example? It is the first sample and small enough to see every layer: 1 + 4 + 9 + 16 = 30. If your loop stops before `n`, you get 1 + 4 + 9 = 14. So this one example already catches the `i < n` slip.

**Example 2:** `7` → `140`

Why this example? It is the second sample. The layers are 1, 4, 9, 16, 25, 36 and 49. Adding them one by one, the total goes 1, 5, 14, 30, 55, 91, 140. Notice that the total after 4 layers is again 30: each round just builds on the last one.

**Example 3:** `1861` → `2150145431`

Why this example? This is the first `n` where the total no longer fits in an `int`. At `n = 1860` the total is 2146682110, just below 2147483647. One more layer, 1861 × 1861 = 3463321, pushes it over. An `int` total would wrap around to a negative number here.

**Example 4:** `46341` → `33173325228471`

Why this example? Here a second trap opens. Even with a 64-bit total, if `i` is an `int`, then `i * i` is worked out as an `int` first. And 46341 × 46341 = 2147488281 is just above 2147483647. So the square itself wraps before it is ever added.

**Observations.**

- The term number is the loop variable: layer `i` adds `i * i`. This is a series, exactly like 1 + 2 + … + n, but with squares.
- The total only grows, so overflow can only happen once the total is big. Tests with small `n` will never show it.
- There are 2 places where 32 bits can break: the total, and the product `i * i`. Both must be 64-bit.

### Brute force

A really literal way is to build each layer row by row. Layer `i` has `i` rows, and each row has `i` oranges. So for each layer we add `i` to the total, `i` times, and we never multiply at all.

```text
total ← 0
FOR i FROM 1 TO n:
    FOR row FROM 1 TO i:
        total ← total + i
PRINT total
```

It is correct, but it does about n × n / 2 additions. For `n = 10^6` that is 5 × 10^11 steps, far too slow. It also uses a loop inside a loop, which comes in a later chapter. We keep it only as a check on small tests.

### Optimal

One loop, one multiplication per layer:

```text
READ n
total ← 0                      (64-bit)
FOR i FROM 1 TO n:             (i is 64-bit too)
    total ← total + i × i
PRINT total
```

That is `n` rounds, so 10^6 rounds at most. Even Python does that in well under a second.

**A wrong turn: an `int` total.** It passes both samples, and every test up to `n = 1860`. Then it quietly prints garbage. For `2000` the right answer is 2668667000, but an `int` total prints a negative number. Small samples can never warn you about this. Only reading the constraints can.

**Another wrong turn: `i < n`.** The loop looks almost the same, but the bottom layer, the biggest one, is lost. For `4` you print 14, not 30.

**A third wrong turn: a `long` total with an `int` counter.** In Java, `long total` with `for (int i = 1; ...)` and `total += i * i` looks safe. But the right side is an `int` times an `int`, so it is computed in 32 bits, wraps, and only then becomes a `long`. Make the counter `long` (or write `(long) i * i`).

> **Note:** A 64-bit box only helps if the number is 64-bit while it is being computed. `long total = i * i;` with an `int i` still multiplies in 32 bits.

## Writing The Solution

Check these before you submit:

- Does `total` start at 0, not 1?
- Does the loop start at `i = 1` and use `i <= n`?
- Is `total` a `long long` (C, C++) or `long` (Java)?
- Is `i * i` worked out in 64 bits, with a 64-bit `i` or a cast?
- In C, do you print with `%lld`? In JavaScript, do you use `BigInt`, since the answer passes 2^53?
- Does `4` print 30, and `1861` print 2150145431?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `4`.

[[visual:sum-squares-dry-run]]

| Step | i | i × i | total |
|---|---|---|---|
| start | – | – | 0 |
| add | 1 | 1 | 1 |
| add | 2 | 4 | 5 |
| add | 3 | 9 | 14 |
| add | 4 | 16 | 30 |

After `i = 4` the check `5 <= 4` is false, the loop ends, and 30 is printed.

**What is the time complexity?** O(n): one round per layer, with one multiply and one add in each. The brute force is O(n²).

**What is the space complexity?** O(1): just `n`, `i` and `total`, whatever the size of `n`.

**Interesting observations.**

- There is a closed formula, n × (n + 1) × (2n + 1) / 6. For `n = 4` it gives 4 × 5 × 9 / 6 = 30. It is a nice way to check your loop, but the loop is what this chapter trains.
- The answer for `n` is the answer for `n − 1` plus `n × n`. That is why the running total works: each round only needs the last total.

**Common mistakes.**

- An `int` total, which breaks from `n = 1861`.
- An `int` counter in `i * i`, which breaks from `i = 46341`.
- `i < n`, which drops the bottom layer.
- Starting `total` at 1, which adds an extra orange.
- `%d` in C for a `long long` value.

> **Note:** For any loop sum, test the largest input once by hand-checking the size: about how big can the answer get? Compare it with 2147483647 and with 2^53 for JavaScript.

**Related problems.** `odd-numbers-between` also loops over a range, but with a step of 2 and a careful start. `count-multiples-range` loops over a range and counts with an `if`.

**Interview follow-up.** What about 1³ + 2³ + … + n³? The loop is the same with `i * i * i`. But at `n = 10^6` the answer is about 2.5 × 10^23, which does not fit even in 64 bits. You would then need big numbers, or a modulus. Always ask how big the answer can be.

**Start the total at 0, loop from 1 to `n` with `<=`, and keep both the total and the square `i * i` in 64 bits.**
