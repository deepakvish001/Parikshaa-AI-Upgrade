## Problem

**Mrinal runs a stationery shop in Shivamogga. A single pen costs `a` rupees, and a sealed pack of 3 pens costs `b` rupees (1 ≤ a, b ≤ 10^9). A pack cannot be opened in the shop. `t` customers come (1 ≤ t ≤ 10^4), and each wants exactly `n` pens (1 ≤ n ≤ 10^9), not one more. For each customer, print the least money that buys exactly `n` pens.**

```text
Input:  4
        7 5 12
        7 5 16
        1 100 1
        3 4 12
Output: 29
        35
        100
        12
```

This is a small "best choice" puzzle wrapped in the multi-case shape. Every customer is a separate puzzle with its own `n`, `a` and `b`. The answer is one short formula, but the formula only feels safe once you have seen **why** it is right. So we will build it from tiny cases, check it with a slower method, and only then write it.

## Understand The Problem

**Input.** Line 1 has `t`. Then come `t` lines, each with 3 numbers `n a b`. The starter is empty, so you read `t` and every case yourself.

Let us ask the questions a careful reader asks.

- Can a customer buy more than `n` pens and throw the rest away? **No.** Exactly `n` pens. So if `n = 4`, 2 packs (6 pens) is not allowed.
- Can a pack be split? **No.** A pack is 3 pens or nothing.
- Is a pack always cheaper per pen? **No.** Sometimes `b` is more than `3 × a`. Then 3 single pens beat a pack. The shop does not promise a discount.
- What if `b` is exactly `3 × a`? Then a pack and 3 singles cost the same. Either choice gives the same total.
- What if `n` is 1 or 2? Then no pack fits at all, because a pack has 3 pens. The customer must buy singles.
- How big can the answer be? If singles are the best, the cost is `n × a`, which can be 10^9 × 10^9 = 10^18. That is far beyond 2^31 − 1, which is about 2.1 × 10^9. Even `3 × a` alone can be 3 × 10^9, which is too big for an `int`.

**Output.** `t` lines, one number on each: the least cost for that customer.

> **Note:** Every number that is multiplied here must be 64-bit: `n`, `a`, `b`, `3 * a` and the cost. In C and C++ use `long long` (and `%lld` in C), in Java `long`, and in JavaScript `BigInt`, since 10^18 is more than 2^53.

## Coming Up With The Solution

We do not guess a formula. We write down the choices, try small `n`, and look for the pattern.

A customer can buy `k` packs and `s` single pens. The pens must add up: `3k + s = n`. The cost is `k × b + s × a`. Since `s = n − 3k`, the only real choice is `k`, the number of packs, from 0 up to `n / 3` (whole-number division).

**Example 1:** `n = 7, a = 5, b = 12` → `29`

Why this example? It is the first case of the first sample, and the pack is cheaper than 3 singles (12 < 15). Let us list every choice of `k`:

| k (packs) | s (singles) | Cost |
|---|---|---|
| 0 | 7 | 0 × 12 + 7 × 5 = 35 |
| 1 | 4 | 1 × 12 + 4 × 5 = 32 |
| 2 | 1 | 2 × 12 + 1 × 5 = 29 |

Each extra pack replaces 3 singles. That changes the cost by `b − 3a = 12 − 15 = −3`. So each pack saves 3 rupees, and we want as many packs as fit: `k = 7 / 3 = 2`. The last pen is a single, because a third pack would make 9 pens.

**Example 2:** `n = 7, a = 5, b = 16` → `35`

Why this example? It is the same customer, but now the pack costs more than 3 singles (16 > 15). The table:

| k (packs) | s (singles) | Cost |
|---|---|---|
| 0 | 7 | 35 |
| 1 | 4 | 36 |
| 2 | 1 | 37 |

Now each pack costs 1 rupee **more** than the 3 singles it replaces. So the best is no packs at all: `7 × 5 = 35`. A program that always buys packs prints 37 here.

**Example 3:** `n = 1, a = 100, b = 1` → `100`

Why this example? The pack is almost free, but it holds 3 pens and the customer wants 1. No pack fits, so the only choice is 1 single for 100. A program that "rounds up" to whole packs would print 1, which buys 2 pens too many.

**Example 4:** `n = 3, a = 4, b = 12` → `12`

Why this example? It is a tie: `b = 3a`. One pack or 3 singles both cost 12. The formula must give 12 either way, and it does.

**A table for small n.** Keep `a = 5` and `b = 12`, and work out the best cost by hand for `n` from 1 to 6. For each `n`, try every number of packs that fits.

| n | Best way | Cost | n / 3 | n % 3 |
|---|---|---|---|---|
| 1 | 1 single | 5 | 0 | 1 |
| 2 | 2 singles | 10 | 0 | 2 |
| 3 | 1 pack | 12 | 1 | 0 |
| 4 | 1 pack + 1 single | 17 | 1 | 1 |
| 5 | 1 pack + 2 singles | 22 | 1 | 2 |
| 6 | 2 packs | 24 | 2 | 0 |

Read the last 2 columns. The number of packs in the best way is always `n / 3`, and the number of singles is always `n % 3`. The cost goes up by 5 for each single and by 12 for each new pack. Now do the same table with `b = 16`: every row becomes `n × 5`, because a pack never pays. The table does not prove anything yet, but it tells us exactly what to prove.

**The pattern.** Look at what one pack does. Swapping 3 singles for 1 pack changes the cost by exactly `b − 3a`, no matter how many packs we already have. So the cost is a straight line in `k`:

`cost(k) = n × a + k × (b − 3a)`

- If `b < 3a`, every pack saves money, so take the most packs: `k = n / 3`.
- If `b > 3a`, every pack loses money, so take no packs: `k = 0`.
- If `b = 3a`, it does not matter.

Both cases fit one formula. For each group of 3 pens, pay the cheaper of a pack and 3 singles: `min(b, 3a)`. The leftover `n % 3` pens (0, 1 or 2) must be singles. So:

`answer = (n / 3) × min(b, 3a) + (n % 3) × a`

**Why is no other mix ever better?** A mix would be something like "some packs, but not the most". By the straight-line rule, if one pack helps then every pack helps the same amount, so stopping early only throws savings away. And if one pack hurts, every pack hurts. There is no middle point that wins. The leftover pens are different: 1 or 2 pens cannot be a pack at all, so they are always singles.

> **Note:** The leftover is `n % 3`, and it is always bought as singles, even when packs are very cheap. Buying a pack for the leftover means buying extra pens, and the customer wants exactly `n`.

**Observations.**

- The answer depends on only 2 things: how many full groups of 3 there are (`n / 3`), and the leftover (`n % 3`).
- When `n` is a multiple of 3, the leftover is 0 and `a` matters only through `min(b, 3a)`.
- The cases do not affect each other. Nothing needs to be carried from one customer to the next, so each case is just read, solved and printed.

### Brute force

Try every `k` from 0 to `n / 3`, and keep the smallest cost.

```text
READ t
REPEAT t TIMES:
    READ n, a, b
    best ← n × a
    FOR k FROM 0 TO n / 3:
        cost ← k × b + (n − 3k) × a
        IF cost < best THEN best ← cost
    PRINT best
```

This is the table from the examples, done by a loop. It is clearly correct, because it looks at every allowed way to buy. That makes it a great **checker**: we compare our formula with it on many small inputs.

But it is too slow for the real limits. With `n = 10^9` the loop runs about 3.3 × 10^8 rounds for a single customer, and there can be 10^4 customers. That is around 3 × 10^12 steps, far too many.

### Optimal

```text
READ t
REPEAT t TIMES:
    READ n, a, b          (all 64-bit)
    pack ← min(b, 3 × a)
    cost ← (n / 3) × pack + (n mod 3) × a
    PRINT cost
```

Each case is a few operations, whatever `n` is.

**A wrong turn: always buy packs.** "Packs are meant to be a deal" is a guess about the shop, not a fact from the statement. The formula `(n / 3) × b + (n % 3) × a` is right only when `b ≤ 3a`. On Example 2 it prints 37 instead of 35. The `min(b, 3a)` is what protects against a pack that is not a deal.

**Another wrong turn: packs for the leftover too.** When packs are cheap, it is tempting to buy `(n + 2) / 3` packs, rounding up. On Example 3 that prints 1. It can even look like a better deal than ours, but it buys pens the customer did not ask for. "Exactly `n`" rules it out.

**A third wrong turn: 32-bit numbers.** With `int`, `3 * a` already overflows when `a` is above about 7.1 × 10^8. Then `min(b, 3 * a)` may pick a negative number, and the answer is nonsense. Even if `3 * a` were fine, `(n / 3) * pack` can reach about 3.3 × 10^17. Every variable in the formula must be 64-bit.

> **Note:** In C++, writing `long long pack = min(b, 3 * a);` is safe only if `a` itself is a `long long`. If `a` is an `int`, `3 * a` is worked out in 32 bits first and overflows before it is stored. Declare `n`, `a` and `b` as `long long` when you read them.

## Writing The Solution

Before you submit, go through this list.

- Do you read `t` first, and then exactly 3 numbers per case?
- Are `n`, `a` and `b` read into 64-bit variables, so that `3 * a` and the products are 64-bit too?
- Is the pack price `min(b, 3 * a)`, not just `b`?
- Is the leftover `n % 3` bought as singles, at `a` each?
- Does the case `n = 1` or `n = 2` give `n × a`?
- In C, do you read and print with `%lld`?
- In JavaScript, do you use `BigInt` for `n`, `a`, `b` and the cost?
- In C++, do you print with `"\n"` rather than `endl`, since there can be 10^4 lines?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:cheapest-pens-dry-run]]

| Case | n | a | b | 3a | pack | n / 3 | n % 3 | Cost |
|---|---|---|---|---|---|---|---|---|
| 1 | 7 | 5 | 12 | 15 | 12 | 2 | 1 | 2 × 12 + 1 × 5 = 29 |
| 2 | 7 | 5 | 16 | 15 | 15 | 2 | 1 | 2 × 15 + 1 × 5 = 35 |
| 3 | 1 | 100 | 1 | 300 | 1 | 0 | 1 | 0 + 1 × 100 = 100 |
| 4 | 3 | 4 | 12 | 12 | 12 | 1 | 0 | 1 × 12 + 0 = 12 |

All 4 match the expected output. Case 2 is the interesting row: the pack price used is 15, the price of 3 singles, because the real pack is dearer.

Now 2 big cases, which test size:

- `n = a = b = 10^9`: `3a = 3 × 10^9`, so `pack = 10^9`. `n / 3 = 333333333` and `n % 3 = 1`. The cost is 333333333 × 10^9 + 10^9 = 333333334000000000.
- `n = 10^9, a = 1, b = 10^9`: `3a = 3`, so `pack = 3`. The cost is 333333333 × 3 + 1 = 1000000000. Here singles win, and the answer is just `n × a`.

**Why there is nothing to reset.** In many multi-case problems the danger is a sum or a flag that leaks from one case into the next. Here every value is read fresh in each round and used at once, so there is no running total at all. The only multi-case danger left is reading: each case is exactly 3 numbers, and if you read 2 or 4, every later case is shifted. Declaring `n`, `a` and `b` inside the loop keeps that honest.

**How we checked it.** The brute force tries every `k`. We ran it against the formula on many random small cases: with packs cheaper, dearer and equal, and with every leftover 0, 1 and 2. They always agree. That is strong evidence on top of the straight-line argument.

**What is the time complexity?** O(1) per case, so O(t) in total: at most 10^4 cases of a few steps each. The brute force is O(n) per case, which is too slow for `n = 10^9`.

**What is the space complexity?** O(1): only `n`, `a`, `b`, `pack` and `cost` for the current case.

**Interesting observations.**

- The idea "compare a bundle with the same amount bought loose" works for any bundle size. With packs of 5 the answer is `(n / 5) × min(b, 5a) + (n % 5) × a`.
- If the shop allowed buying extra pens, the answer would change: the leftover could also be one more pack, so you would also compare with `(n / 3 + 1) × min(b, 3a)` when `n % 3 > 0`.
- The formula never needs an `if`: `min` does the deciding.

**Common mistakes.**

- Always buying packs, without comparing `b` with `3a`.
- Buying a pack for the leftover pens, which breaks "exactly `n`".
- Keeping `n`, `a`, `b` or the cost in an `int`.
- In C++, storing `3 * a` in a `long long` while `a` is an `int`, so the overflow happens first.
- Reading only part of a case, for example forgetting `b`, so the next case starts at the wrong number.

> **Note:** For tests by hand, always try one case with `b < 3a`, one with `b > 3a`, one with `b = 3a`, and one with `n < 3`. Those 4 kinds cover every branch of the reasoning.

**Related problems.** `cheapest-data-plan` compares prices to pick the best plan for one customer. `bulk-order-bill` needs 64-bit totals for big quantities. `t-cases-steps-to-zero` is another multi-case problem where a simple rule is proved by small examples first.

**Interview follow-up.** The shop adds a box of 10 pens for `c` rupees. Now there are 3 sizes, and the straight-line trick no longer settles it in one step, because boxes and packs interact. One safe way is to try each possible number of boxes for the leftover part (a small range is enough, since 3 boxes can be swapped for 10 packs), and use the 2-size formula for the rest. Ask the interviewer how big `n` is before you choose.

**For each customer, pay `min(b, 3a)` for each full group of 3 pens, buy the `n % 3` leftover pens as singles, and keep every number in 64 bits.**
