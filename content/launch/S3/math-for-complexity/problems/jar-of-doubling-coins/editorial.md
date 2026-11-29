## Problem

**On day 0 Meher puts 1 coin in her gullak, and on day `i` she puts in `2^i` coins. For each day `k`, print the total number of coins after day `k`, counting days 0 to `k`.**

```
Input:
3
0
1
4

Output:
1
3
31
```

After day 0 there is 1 coin. After day 1 there are 1 + 2 = 3. After day 4 there are 1 + 2 + 4 + 8 + 16 = 31.

## Understand The Problem

Let's not jump to a solution. Let's read the problem slowly and ask questions first; it lowers the chance of a silly mistake.

> **Note:** In an interview, ask about the input before you write code. "How large can k be?" and "is day k itself counted?" are the two questions that decide this problem.

Break the statement into parts:

- **Day 0 puts in 1 coin, day `i` puts in `2^i`.** So the days add 1, 2, 4, 8, 16, and so on.
- **After day `k`, counting days 0 to `k`.** Day `k` itself is included. That is `k + 1` days in all.
- **Answer for each `k`.** There are `t` questions, one answer per line.

The shape of the solution, before we know it:

```
jar_total(k) -> 1 + 2 + 4 + ... + 2^k
```

### Questions about the input

- Can `k` be 0? **Yes.** The answer is 1.
- How large can `k` be? **Up to 62.**
- How many questions? **1 to 100.**

### Questions about the output

- How large is the biggest answer? We will see that it is 2^63 − 1 = 9223372036854775807. That is **exactly** the largest value of a signed 64-bit `long long` (C++) or `long` (Java). In Java it has a name: `Long.MAX_VALUE`.
- So the answer fits, but with no room to spare. Any step that goes even 1 above it overflows.

Now we know the input, the output and the danger: the last answer sits right on the edge. Let's find the solution.

## Coming Up With The Solution

Let's try a few examples by hand.

**Example 1:** `k = 0` → 1.

**Why this example?** It is the smallest day. A program that forgets to count day `k` itself prints 0 here.

**Example 2:** `k = 1` → 1 + 2 = 3. `k = 2` → 1 + 2 + 4 = 7. `k = 3` → 1 + 2 + 4 + 8 = 15.

**Why this example?** Small totals show the pattern: 1, 3, 7, 15, 31. Add 1 to each one and you get 2, 4, 8, 16, 32: powers of two. So the total after day `k` looks like **2^(k+1) − 1**.

**Example 3:** `k = 30` → 2^31 − 1 = 2147483647.

**Why this example?** It is exactly the largest 32-bit `int`. One more day, `k = 31`, and an `int` total overflows.

Now let's prove the pattern, not just guess it. Look at what is in the jar just before day `k`, and what day `k` adds:

- Before day 1 the jar has 1. Day 1 adds 2, which is 1 more than 1.
- Before day 2 the jar has 1 + 2 = 3. Day 2 adds 4, which is 1 more than 3.
- Before day 3 the jar has 7. Day 3 adds 8, which is 1 more than 7.

So **each day's coins are 1 more than everything already in the jar**. Why is that always true? Say the jar has `2^k − 1` coins before day `k` (true for `k = 0`: it has 0). Day `k` adds `2^k`. The new total is `2^k − 1 + 2^k = 2 · 2^k − 1 = 2^(k+1) − 1`, the same form, one day later. So it holds for every day:

**1 + 2 + 4 + … + 2^k = 2^(k+1) − 1.**

You can also see it in binary: 1 + 2 + 4 + 8 is `1111` in binary, and adding 1 gives `10000`, which is 16.

Observations:

- The total after day `k` is just under twice what day `k` alone added. The last term is about half of the whole sum.
- For `k = 62`, the answer is 2^63 − 1, the largest signed 64-bit value.
- Each question needs at most 63 additions, so even a loop is cheap. The danger is overflow, not time.

### Brute force

Add day by day:

```
total = 0
coins = 1
for day from 0 to k:
    total = total + coins
    coins = coins * 2
print total
```

In Python this is correct, since its integers never overflow. In C++ or Java there is a hidden trap: on the last day `k = 62`, after adding, the loop doubles `coins` once more to 2^63. That does not fit in a `long long`. In Java it silently wraps to a negative number; in C++ signed overflow is undefined behaviour. The total is not hurt here, but it is a bug waiting to happen. Stop doubling after the last day.

A tempting shortcut in C++ or Java is the formula with a plain shift: `long long total = (1 << (k + 1)) - 1;`. **But this gives the wrong answer!** The `1` is an `int`, so the shift is done in 32 bits. For `k = 31` the program prints 0, and for `k = 62` it prints 2147483647. Storing the result in a `long long` does not help: the damage is done before the assignment.

> **Note:** The type of `1 << x` is the type of the `1`. Write `1LL << x` in C++ and `1L << x` in Java whenever the result can pass 2^31.

### Optimal

Use the formula, but compute it without ever forming 2^63. The natural code `(1LL << (k + 1)) - 1` makes `1LL << 63` when `k = 62`, and 2^63 does not fit in a signed 64-bit type. In C++ that is undefined behaviour. In Java it happens to give `Long.MIN_VALUE`, and subtracting 1 wraps round to the right answer, but that is luck, not a plan.

Instead, split it the way the proof does:

```
top = 1LL << k          // 2^k, at most 2^62
total = (top - 1) + top // 2^(k+1) - 1, at most 2^63 - 1
```

Every value on the way stays at or below 2^63 − 1. In Java, write the same with `1L << k`, or simply print `Long.MAX_VALUE` for `k = 62` if you prefer to special-case it. In JavaScript, a `Number` is exact only up to 2^53, so use `BigInt`: `(1n << BigInt(k + 1)) - 1n`.

> **Note:** When the answer is exactly the largest value of a type, check every intermediate value, not just the final one. One step that goes over the top is enough to break it.

## Writing The Solution

If the examples and the pseudocode are clear, this part is easy. Sanity checks first:

- Is day `k` itself counted (days 0 to `k`, which is `k + 1` days)?
- Is every shift a **64-bit** shift (`1LL`, `1L`)? In JavaScript, is it a `BigInt`?
- Does the code avoid forming 2^63 for `k = 62`?
- Is there one line of output per question?

[[code-tabs]]

## Testing / Reflection

Let's run the code on two questions, `k = 0` and `k = 3`, and watch `top`, `before` and `total`.

[[visual:jar-dry-run]]

**Time complexity:** O(1) per question with the formula, O(k) with the loop; at most 63 · 100 steps in all.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **Doubling sums are dominated by their last term.** The final day adds about half of all the coins ever put in.
- **This is why some recursions are cheap.** If the work halves at each level (n + n/2 + n/4 + …), the total is under 2n, by the same formula read the other way.
- **Sitting exactly on a type's limit is the hardest case.** The answer fits, but only if no step on the way goes past it.

Common mistakes:

- Forgetting day `k` and printing 2^k − 1.
- Using an `int` shift or an `int` total.
- Writing `(1LL << (k + 1)) - 1` and forming 2^63 for `k = 62`.

Related problems in this chapter: `rumour-doubling` (one power of two, the coins of a single day) and `stair-sum-queries` (another sum with a closed formula, this time 1 + 2 + … + n).

Interview follow-ups:

- What if the coins tripled each day? Then 1 + 3 + 9 + … + 3^k = (3^(k+1) − 1) / 2, by the same "multiply and subtract" idea.
- What if `k` could be 100? Then the answer does not fit in 64 bits; use a big-integer type, or work modulo a prime.

**Revision card:** 1 + 2 + … + 2^k = 2^(k+1) − 1, because each power of two is 1 more than all the smaller ones together; for `k = 62` compute `(1LL << k) - 1 + (1LL << k)` and never form 2^63.

**When the answer sits on the very edge of a type, every step on the way must stay inside it too.**
