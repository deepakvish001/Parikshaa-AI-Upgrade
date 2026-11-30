## Problem

**There are `T` tests (1 ≤ T ≤ 10^4). Each test has 2 blink times `a` and `b` (1 ≤ a, b ≤ 10^9). For each test, print `lcm(a, b)`, the first time after 0 when both lamps blink together.**

```text
Input:  4
        4 6
        5 7
        8 8
        1 9
Output: 12
        35
        8
        9
```

This problem mixes 2 loop ideas from the module: the `T`-case loop from the multiple-test-cases chapter, and Euclid's remainder loop from the while-loop chapter. On top of that comes one fact about numbers, and one question of size.

## Understand The Problem

**Input.** Line 1 has `T`. Then each test is 1 line with `a` and `b`. The starter is empty, so you read all of it.

- What is the lcm? The smallest number that both `a` and `b` divide. For 4 and 6 the multiples of 4 are 4, 8, 12, ... and of 6 are 6, 12, ... The first shared one is 12.
- How is it linked to the gcd? `gcd(a, b) × lcm(a, b) = a × b`. So `lcm = a × b / gcd`. For 4 and 6: 24 / 2 = 12.
- How big can the answer be? If `a` and `b` share no divisor, the lcm is `a × b`, up to 10^18. That needs 64 bits. A 32-bit `int` stops near 2.1 × 10^9.
- Does the order of `a` and `b` matter? No. `lcm(6, 4)` is also 12.
- Can the answer be smaller than both numbers? No. It is at least the bigger of the 2, as in `lcm(7, 49) = 49`.

**Output.** `T` lines, one lcm per test.

> **Note:** Every input value here fits in an `int`, but the answer does not. Look at the size of the **answer** and of every **in-between** value, not only at the input bounds.

## Coming Up With The Solution

The plan for one test has 3 steps.

1. Copy the 2 numbers: `x = a`, `y = b`.
2. Run Euclid's loop on the copies: `r = x % y; x = y; y = r;` until `y` is 0. Now `g = x` is the gcd.
3. Print `a / g * b`.

Then wrap the 3 steps in the `T` loop. The copies matter because Euclid's loop changes the numbers it works on. Step 3 needs the original `a` and `b`.

Why `a / g * b` and not `a * b / g`? Both give the same value, because `g` divides `a` exactly. But dividing first keeps the in-between number small. `a / g` is at most 10^9, and then one multiply gives the answer. With the product first, the in-between `a × b` is already 10^18.

**Example 1:** `4 6` → `12`

Why this example? It is the first case of sample 1. Euclid on 4 and 6 goes `(4, 6)`, `(6, 4)`, `(4, 2)`, `(2, 0)`, so `g = 2`. Then 4 / 2 × 6 = 12.

**Example 2:** `5 7` and `8 8` and `1 9` → `35`, `8`, `9`

Why this example? These 3 cases show the special shapes. Numbers that share nothing give their product. Equal numbers give the number itself. A 1 gives the other number. Your code must not need extra `if`s for any of them.

**Example 3:** `1000000000 999999999` → `999999999000000000`

Why this example? It is from sample 2. The 2 numbers are neighbours, so their gcd is 1, and the lcm is the full product. This is the biggest kind of answer, near 10^18.

**Example 4:** `600000000 400000000` → `1200000000`

Why this example? It is also from sample 2. The answer fits in an `int`, but the product `a × b` is 2.4 × 10^17. So a program that multiplies first in `int` breaks even when the answer looks small.

| a | b | g | a / g | lcm |
|---|---|---|---|---|
| 4 | 6 | 2 | 2 | 12 |
| 5 | 7 | 1 | 5 | 35 |
| 600000000 | 400000000 | 200000000 | 3 | 1200000000 |

**Observations.**

- Euclid needs at most about 45 passes for numbers up to 10^9, so each test is very fast.
- Each test is separate. `x`, `y` and `g` are made fresh inside the case loop.
- Here even `a × b` fits in a `long long`, since 10^18 is below 9.2 × 10^18. Dividing first is still the right habit: it keeps working when you later fold the lcm over a whole list.

### Brute force

Skip Euclid. Split both numbers into prime factors by trial division, and take each prime to the higher of its 2 powers.

```text
READ T
REPEAT T TIMES:
    READ x, y
    lcm ← 1
    d ← 2
    WHILE d × d ≤ max(x, y):
        count how many times d divides x (ea) and y (eb), dividing them out
        lcm ← lcm × d ^ max(ea, eb)
        d ← d + 1
    multiply lcm by what is left of x and of y (1 or a prime, once if equal)
    PRINT lcm
```

It is correct, but each test can take about 31623 steps. With 10^4 tests that is over 3 × 10^8 steps.

### Optimal

```text
READ T
REPEAT T TIMES:
    READ a, b              (64-bit)
    x ← a
    y ← b
    WHILE y ≠ 0:
        r ← x % y
        x ← y
        y ← r
    g ← x
    PRINT a / g × b
```

**A wrong turn: `int a, b;` and `a * b / g`.** The values fit in `int`, so `int` feels safe. Even if you store the answer in a `long long`, the product `a * b` is worked out in `int` first, and it wraps. The second sample then prints wrong numbers on both lines.

**Another wrong turn: Euclid on `a` itself.** Say you copy `b` but loop on `a`. The gcd comes out right. But `a` is now equal to `g`, so `a / g * b` is just `b`. For `4 6` the program prints `6`.

> **Note:** In C++ and Java, the type of `a * b` comes from `a` and `b`, not from the variable you store it in. `long long lcm = a * b;` with `int` values still multiplies in 32 bits. Make the values `long long` from the start.

## Writing The Solution

Check these before you submit:

- Do you read `T`, then exactly `T` pairs?
- Are `a`, `b` and the answer `long long` (Java `long`)? In C, do you print with `%lld`?
- Does Euclid run on copies, so `a` and `b` are untouched?
- Do you print `a / g * b`, dividing first?
- In JavaScript, is the last multiply a `BigInt`, since the answer can pass 2^53?
- Do the samples print `12 35 8 9` and `999999999000000000 1200000000`, one per line?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:lcm-dry-run]]

| tc | a | b | g | printed |
|---|---|---|---|---|
| 1 | 4 | 6 | 2 | 12 |
| 2 | 5 | 7 | 1 | 35 |
| 3 | 8 | 8 | 8 | 8 |
| 4 | 1 | 9 | 1 | 9 |

In every row `a` and `b` are the values that were read. Euclid only moved the copies.

**What is the time complexity?** Each test is one Euclid loop, O(log(max(a, b))), at most about 45 passes. So the whole program is O(T × log(max(a, b))), well under 10^6 steps. The brute force is O(T × sqrt(max(a, b))).

**What is the space complexity?** O(1): a few numbers per test. Java collects the lines in a `StringBuilder` so it prints once at the end.

**Interesting observations.**

- `lcm(a, b) = a × b` exactly when `gcd(a, b) = 1`. Neighbours like 65536 and 65537 always have gcd 1.
- If one number divides the other, the lcm is the bigger one. Euclid finds that in at most 2 passes.

**Common mistakes.**

- Using `int`, so `a * b` wraps.
- Running Euclid on `a` and `b` and then using the changed values.
- Writing `a * b / g` in JavaScript with plain numbers, which loses the last digits past 2^53.
- Printing `g` (the gcd) instead of the lcm.

> **Note:** For overflow, test the worst case on purpose: 2 big numbers with gcd 1, like `999999937 999999929`. If that answer is right, smaller ones will be too.

**Related problems.** `t-cases-gcd-of-list` uses the same Euclid loop, folded over a list in each case. `gcd-by-remainder` is Euclid's loop for one pair. `t-cases-steps-to-zero` is another `T`-case problem with a while loop inside each case.

**Interview follow-up.** What if each test had `n` numbers and you needed the lcm of all of them? You fold: `l = lcm(l, next)` one number at a time. Then dividing first is no longer optional, and the answer itself can pass 10^18. You would need a limit, or a check before each multiply that the result still fits.

**Run Euclid on copies, print `a / g * b` in 64 bits, and test with 2 big numbers that share no divisor.**
