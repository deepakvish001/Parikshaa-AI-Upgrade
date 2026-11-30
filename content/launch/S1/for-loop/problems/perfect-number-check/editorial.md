## Problem

**Nasreen's maths club calls a number `n` (1 ≤ n ≤ 10^12) perfect when the sum of its divisors other than `n` itself is exactly `n`. Print `PERFECT` or `NOT PERFECT`, using a loop that stops once `i × i` is bigger than `n`.**

```text
Input:  28
Output: PERFECT
```

This problem uses the same pairs of divisors as counting divisors, but now we add them. Adding brings 2 new dangers: the sum gets big, and one wrong number in the sum flips the whole answer.

## Understand The Problem

**Input.** One whole number `n`. The starter has already read it into a 64-bit box.

- Can `n` be 1? **Yes.** Its only divisor is 1, which is `n` itself. So the divisors other than itself add up to 0, and 0 is not 1. The answer is `NOT PERFECT`.
- Can `n` be a perfect square, like 36? **Yes.** Then 6 pairs with itself, and it must be added only once.
- How big can the sum be? All the divisors of a number up to 10^12 add up to a few times 10^12. That needs 64 bits, like `n`.

**Output.** One line: `PERFECT` or `NOT PERFECT`, in capitals, with one space in the second one.

> **Note:** "Divisors other than itself" means you leave out `n`, but you keep 1. For 6 the list is 1, 2 and 3, and 1 + 2 + 3 = 6, so 6 is perfect.

## Coming Up With The Solution

As in the counting problem, divisors come in pairs (i, n / i), and the smaller one has `i × i ≤ n`. So one short loop can visit every divisor. The simplest plan is: add **all** the divisors, including `n`, and then take `n` away at the end. The pair (1, n) is where `n` comes in, so it is always there to take away.

**Example 1:** `28` → `PERFECT`

Why this example? It is the first sample. The loop tries `i` from 1 to 5. The hits are 1, 2 and 4, giving the pairs (1, 28), (2, 14) and (4, 7). All divisors add to 1 + 28 + 2 + 14 + 4 + 7 = 56. Take away 28 and you get 28, which equals `n`. So it is perfect.

**Example 2:** `12` → `NOT PERFECT`

Why this example? It is the second sample. The pairs are (1, 12), (2, 6) and (3, 4). The total is 28, and 28 − 12 = 16. Since 16 is more than 12, the answer is `NOT PERFECT`. A number like this, whose sum is too big, is still simply "not perfect" here.

**Example 3:** `36` → `NOT PERFECT`

Why this example? 36 is a perfect square. The pairs are (1, 36), (2, 18), (3, 12), (4, 9) and (6, 6). The total is 91 when 6 is added once, and 91 − 36 = 55. If the code adds 6 twice, it gets 97 and 61 instead. Both are not 36, so the answer stays the same here, but the sum is wrong, and for 1 it does change the answer.

**Example 4:** `1` → `NOT PERFECT`

Why this example? The smallest input, and the trap. At `i = 1` the pair is (1, 1), which is one divisor. The total is 1, then 1 − 1 = 0, and 0 is not 1. If you add the partner twice, the total is 2, then 2 − 1 = 1, and the code wrongly says `PERFECT`.

| n | Pairs found | Sum of all divisors | Minus n | Answer |
|---|---|---|---|---|
| 1 | (1, 1) | 1 | 0 | NOT PERFECT |
| 6 | (1, 6), (2, 3) | 12 | 6 | PERFECT |
| 12 | (1, 12), (2, 6), (3, 4) | 28 | 16 | NOT PERFECT |
| 28 | (1, 28), (2, 14), (4, 7) | 56 | 28 | PERFECT |

**Observations.**

- A number is perfect exactly when the sum of **all** its divisors is `2 × n`. Our "add all, then take `n` away" plan is the same test.
- The pair (i, i) appears only for perfect squares, and it must be added once.
- Perfect numbers are rare. Up to 10^12 there are only 7: 6, 28, 496, 8128, 33550336, 8589869056 and 137438691328. The last 2 are bigger than any 32-bit `int`.

### Brute force

Add every number from 1 to `n − 1` that divides `n`, then compare.

```text
READ n
total ← 0
FOR d FROM 1 TO n − 1:
    IF n MOD d = 0 THEN total ← total + d
IF total = n THEN PRINT "PERFECT" ELSE PRINT "NOT PERFECT"
```

It is the plain meaning of the rule, so it is a good check. But it does `n` rounds, about 10^12 for the biggest input. That is far too slow.

### Optimal

```text
READ n
total ← 0
FOR i FROM 1 WHILE i × i ≤ n:
    IF n MOD i = 0 THEN
        total ← total + i
        IF i ≠ n / i THEN total ← total + n / i
total ← total − n
IF total = n THEN PRINT "PERFECT" ELSE PRINT "NOT PERFECT"
```

**A wrong turn: forgetting to take `n` away.** The loop finds the pair (1, n), so `n` sits inside the total. If you compare the total with `n` directly, the total is always bigger, and no number is ever perfect. For 6 the code says `NOT PERFECT`. And for 1 it says `PERFECT`, because the total is exactly 1.

**Another wrong turn: an `int` total.** For 8589869056 the total of all divisors is 17179738112. That is about 8 times the `int` limit, so an `int` total wraps around and the test fails. Keep `total` in 64 bits, like `n`.

> **Note:** Taking `n` away once, after the loop, is easier to get right than checking "is this divisor `n`?" inside the loop. The pair (1, n) always brings `n` in, so one subtraction always takes it out.

## Writing The Solution

Check these before you submit:

- Are `n`, `i` and `total` all 64-bit?
- Does the loop start at 1 and run while `i * i <= n`?
- Do you add `n / i` only when it is not equal to `i`?
- Do you take `n` away once, after the loop?
- Do you print exactly `PERFECT` or `NOT PERFECT`?
- Does `28` print `PERFECT`, and `1` print `NOT PERFECT`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `28`.

[[visual:perfect-dry-run]]

| i | 28 % i | Added | total |
|---|---|---|---|
| 1 | 0 | 1 and 28 | 29 |
| 2 | 0 | 2 and 14 | 45 |
| 3 | 1 | – | 45 |
| 4 | 0 | 4 and 7 | 56 |
| 5 | 3 | – | 56 |

At `i = 6`, `6 × 6 = 36 > 28`, so the loop ends. Then `total = 56 − 28 = 28`, which equals `n`, and `PERFECT` is printed.

**What is the time complexity?** O(√n): at most about 10^6 rounds for 10^12. The brute force is O(n).

**What is the space complexity?** O(1): just `n`, `i` and `total`.

**Interesting observations.**

- Every perfect number in our list is even. Nobody has ever found an odd one, and nobody has proved that none exists.
- 6 = 1 + 2 + 3 and also 6 = 1 × 2 × 3. That is a fun accident for 6 only.

**Common mistakes.**

- Keeping `n` in the sum, so nothing is perfect and 1 looks perfect.
- Adding the square root twice, so 1 looks perfect.
- An `int` total, which overflows for the big perfect numbers.
- Leaving out 1 instead of `n`.
- Printing `Perfect` or `NOTPERFECT` instead of the exact words.

> **Note:** Always test 1 in a divisor problem. It is the only number where the pair (1, n) is also the pair (i, i), so 2 rules meet in one case.

**Related problems.** `count-divisors-fast` uses the same loop to count the divisors instead of adding them. `second-largest-value` is another loop that keeps a careful total of "what we have seen so far".

**Interview follow-up.** How would you sort numbers into 3 kinds: perfect (sum equals `n`), "abundant" (sum is more than `n`) and "deficient" (sum is less)? The loop stays the same. Only the last step changes: compare the total with `n` using `<`, `==` and `>`.

**Add both members of each pair (i, n / i) while `i * i <= n`, the square root only once, keep the total in 64 bits, take `n` away at the end, and compare with `n`.**
