## Problem

**The mill has `g` grams of rice (0 ≤ g ≤ 10^12) and fills bags of `b` grams (1 ≤ b ≤ 10^6). Print the number of full bags and the loose grams left.**

```text
Input:  25750 5000
Output: 5 750
```

This is the oldest pair in programming: `/` and `%`. Whole-number division `g / b` counts the full bags, and the remainder `g % b` is the rice that is left. The only new twist in this revision is the size: `g` can be 10^12, so the type matters before any operator does.

## Understand The Problem

**Input.** One line with 2 whole numbers, `g` and `b`. The starter has already read them into 64-bit variables.

- Can `g` be 0? **Yes.** A day with no rice gives 0 bags and 0 loose grams.
- Can `g` be smaller than `b`? **Yes.** Then no bag is full, and all of `g` is loose.
- Can `b` be 0? **No.** `b` is at least 1, so we never divide by zero.
- How big is `g`? Up to 10^12. The `int` limit is 2147483647, about 2·10^9. So `g` needs `long long` (C, C++) or `long` (Java).

**Output.** One line: the full bags, one space, the loose grams. For `25750 5000` that is `5 750`.

**Process.** Split `g` into "how many whole bags of `b`" and "what is left". That is exactly what `/` and `%` do on whole numbers.

> **Note:** For whole numbers `g ≥ 0` and `b ≥ 1`, 2 facts are always true: `(g / b) × b + g % b` is `g` again, and `0 ≤ g % b < b`. Use them to check any answer by hand.

## Coming Up With The Solution

Let us pack some rice by hand.

**Example 1:** `25750 5000` → `5 750`

Why this example? It is the first sample. 5 bags use 25000 grams. A 6th bag would need 30000, which is more than 25750. So 5 full bags, and 25750 − 25000 = 750 grams stay loose.

**Example 2:** `876543210987 25000` → `35061728 10987`

Why this example? It is the second sample, and `g` is far above 2147483647. Check it: 35061728 × 25000 = 876543200000, and 876543210987 − 876543200000 = 10987, which is less than 25000. An `int` cannot even hold this `g`.

**Example 3:** `999 1000` → `0 999`

Why this example? The rice is less than one bag. Whole-number division gives 0, and the remainder is all of `g`. Some beginners expect `%` to give 0 here, but `%` gives back what did not fit.

**Example 4:** `5000 5000` → `1 0`

Why this example? Exactly one full bag and nothing loose. It checks that we do not print `0 5000` or `1 5000`.

**Observations.**

- The number of bags can be as big as `g` itself (when `b` is 1), so `bags` also needs 64 bits.
- The loose grams are always less than `b`, so they are at most 999999. They would fit in an `int`, but keeping them in the same type is simpler and safer.
- Bags come first in the output. Mixing up the 2 operators puts the numbers in the wrong places.

> **Note:** In C, C++ and Java the type of the box decides what fits. Reading 10^12 into an `int` does not give a clean error. C's `scanf("%d")` keeps only part of the bits, and the answer is quietly wrong.

### Brute force

Think like Tulsi with a scale. Fill one bag, then the next, and count, until less than `b` grams are left. That works for 25750 grams. But for 10^12 grams with 1-gram bags it would take 10^12 steps, far too slow. And we have not met loops yet.

A more useful slow check stays on paper: first find the bags, then subtract the rice they used.

```text
bags  <- g / b                  (whole-number division)
loose <- g - bags * b
PRINT bags, " ", loose
```

It gives the same `loose` as `%`, because of the rule in the first Note. We keep it as a checker for the main way.

### Optimal

```text
READ g, b                (64-bit)
bags  <- g / b
loose <- g % b
PRINT bags, " ", loose
```

One division, one remainder and one print. Nothing else is needed.

**A wrong turn.** Keeping `g` in an `int`. On `876543210987 25000` the read itself breaks. The `int` box cannot hold 876543210987, so `g` becomes some other number and both answers are wrong. Pick the type from the largest value, before you write any formula.

**Another wrong turn.** Swapping the 2 operators: `bags = g % b` and `loose = g / b`. On `25750 5000` it prints `750 5`. The first Note catches it at once: 750 bags of 5000 grams is far more rice than 25750 grams, and a loose part of 5 grams cannot leave 750 bags.

## Writing The Solution

Check these before you submit:

- Are `g`, `b`, `bags` and `loose` all 64-bit (`long long` or `long`)?
- In C, does `printf` use `%lld` for every `long long`?
- Is the output `bags`, then one space, then `loose`, on one line?
- Does `999 1000` print `0 999`, and does `0 1` print `0 0`?
- Does `bags × b + loose` give back `g` on both samples?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `25750 5000`.

[[visual:rice-bags-dry-run]]

| Step | g | b | bags | loose |
|---|---|---|---|---|
| read | 25750 | 5000 | – | – |
| bags | 25750 | 5000 | 5 | – |
| loose | 25750 | 5000 | 5 | 750 |

Then `5 750` is printed. Check it with the rule: 5 × 5000 + 750 = 25750, and 750 < 5000.

**What is the time complexity?** O(1). One division and one remainder, however big `g` is. The bag-by-bag count would be O(g / b), up to 10^12 steps. The space is O(1) too: 4 number boxes.

**Interesting observations.**

- `/` and `%` are a pair. One answers "how many whole groups", the other "how much is left". Many problems in this module are this pair in a new story: notes and coins, days and weeks, minutes and hours.
- In JavaScript a `Number` is exact up to 2^53 − 1, about 9·10^15. Our `g` is at most 10^12, so `Number` is safe, and `g % b` is exact.
- With 64-bit types the operators do not change at all. Only the size of the box changes.

**Common mistakes.**

- An `int` for `g`, which breaks above 2147483647.
- Swapping `/` and `%`, which prints the 2 numbers in the wrong roles.
- In C, `%d` for a `long long`, which prints a wrong number.
- Printing the bags and the loose grams on 2 lines, when the output asks for one line.

> **Note:** When a value can be large, test the largest input before you submit. Here that is `1000000000000 1`, which must print `1000000000000 0`.

**Related problems.** `metro-card-recharge` splits money with the same pair. `exam-hall-benches` asks the other question: how many benches are needed so that nobody is left out. That is a ceil, not a cut.

**Interview follow-up.** What if the loose rice must also go out, in one extra bag when anything is left? Then the count is `g / b`, plus 1 more when `g % b` is not 0. Without `if`, that is the ceil `(g + b - 1) / b`, the trick of the next problems in this module.

**Choose the type from the largest value first; then `/` counts the full bags and `%` gives what is left.**
