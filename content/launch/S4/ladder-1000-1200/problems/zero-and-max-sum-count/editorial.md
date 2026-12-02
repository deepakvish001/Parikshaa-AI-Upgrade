## Problem

**`n` students each write a code from 0 to `2^k - 1`. The bitwise AND of all codes must be 0, and among such lists the total of the codes must be as large as possible. Count the lists that do this, modulo `10^9 + 7`. Both `n` and `k` can be up to 10^18, and there are up to 10^4 shows.**

```
Input:
2
3 2
2 5

Output:
9
32
```

With 3 students and 2 switches, the best lists have total 6, like `3 3 0` or `1 2 3`, and there are 9 of them. With 2 students and 5 switches there are 32.

## Understand The Problem

This statement has 2 layers. The first is a puzzle about bits: which lists are "best"? The second is a counting and computing problem: how many are there, and how do we compute a huge count modulo a prime? Let's take them one at a time, and not touch any code until the first layer is clear.

A code is a number from 0 to `2^k - 1`, which means exactly `k` bits. Bit `j - 1` is switch `j`. So with `k = 2`, the codes are `00`, `01`, `10` and `11`, that is 0, 1, 2 and 3.

Rule 1: the AND of all `n` codes is 0. A bit of the AND is 1 only when that bit is 1 in **every** code. So "AND is 0" means: **for every switch, at least 1 code has it off.**

Rule 2: among lists that follow rule 1, take only the ones with the largest total. We do not choose 1 list; we count all lists that reach that largest total.

Let's list the case `n = 3, k = 2` by thinking, not by brute force. The total is the sum of 3 codes. The largest a code can be is 3 (`11`). If all 3 codes were 3, the AND would be 3, breaking rule 1. Some code must have switch 1 off, and some code must have switch 2 off. The cheapest way to do that is to turn off each switch in exactly 1 code. For example `3 3 0` turns both off in student 3, and `1 2 3` turns switch 2 off in student 1 and switch 1 off in student 2. Both have total 6.

Details that decide the output:

- **Order matters.** Student 1 writing 0 and student 3 writing 3 is a different list from the reverse.
- **We count, then take the count modulo `10^9 + 7`.** The count itself can be astronomically large.
- **The total itself is never printed.** Only the number of lists.
- **The count can become 0 after the modulo,** when it is a multiple of `10^9 + 7`.

The shape of the solution, before we know it:

```
for each show: find the count as a formula in n and k -> compute it modulo 10^9 + 7 -> print
```

### Questions about the input

- How many shows? **Up to 10^4.** So each show must be answered in roughly O(log) or O(1) time.
- How big are `n` and `k`? **Up to 10^18.** They do not fit in 32 bits, so we read them as `long long` or `long`.
- Can `n` be 1? **Yes.** Then the AND of 1 code is the code itself, so it must be 0, and there is exactly 1 list.
- Can `k` be huge while `n` is small? **Yes,** and the other way round too.
- Can 2 students write the same code? **Yes.** Codes do not have to be different; in `3 3 0`, 2 students write 3.

### Questions about the output

- How big is the printed number? **Less than `10^9 + 7`,** because it is a remainder.
- How big are the numbers on the way? **If we multiply 2 remainders, up to about `10^18`.** That fits in a signed 64-bit integer (its limit is about `9.2 · 10^18`). But if we multiply `n` by `n` without reducing first, it can be `10^36`, which fits nowhere.
- Can the answer be 0? **Yes,** for example when `n` is a multiple of `10^9 + 7`.

> **Note:** With "print it modulo M", check 2 things before coding: that every product you form has both factors already below M, and that the final answer can be 0. Most wrong answers on such problems come from a base that was never reduced.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

The statement does not say which tool to use. The clues: **"bitwise AND" and "binary"** say: think about each bit on its own, because AND, OR and XOR work bit by bit. **"Largest possible total"** with a bitwise rule says: each bit adds its own weight to the total, so we can maximise bit by bit. **"Modulo `10^9 + 7`" with `n` and `k` up to 10^18** says: the count is a power or a product with a huge exponent, and we need **fast power**, from the S4 chapter on modular arithmetic and fast power. The bit-by-bit view comes from the S4 chapter on bit manipulation basics.

Let's work out examples first.

**Example 1:** `n = 3, k = 2` → 9.

**Why this example?** It is small enough to list by hand, and it shows that the best lists are not unique: 9 lists tie at the largest total. It also tells `n^k = 9` apart from `k^n = 8`.

**Example 2:** `n = 1, k = 4` → 1, and `n = 5, k = 1` → 5.

**Why this example?** It covers the 2 ends. With 1 student, the only list is the code 0. With 1 switch, exactly 1 of the 5 students writes 0 and the rest write 1, so the count is 5. Any formula must give 1 and 5 here.

**Example 3:** `n = 10^9 + 7, k = 3` → 0, and `n = 10^18, k = 2` → 2401.

**Why this example?** It tests the modulo layer. The first count is a multiple of the modulus. The second needs `n` reduced before squaring, because `10^18 · 10^18` overflows every 64-bit type.

Let's start from index 0 and look at 1 switch at a time, say switch 1 (bit 0), in Example 1.

- Rule 1 needs at least 1 code with bit 0 off.
- Suppose 2 or more codes have bit 0 off. Pick one of them and turn bit 0 on. The AND is still 0 at bit 0, because another code still has it off. The other bits do not change. The total grows by 1. So this list was **not** the best.
- So in every best list, **bit 0 is off in exactly 1 code**, and on in the other `n - 1`.

The same argument works for every bit `j`, with weight `2^j` instead of 1. And changing bit `j` never affects bit `i`, so the bits are independent.

Observations:

- **In a best list, every switch is off in exactly 1 code.** Off in 0 codes breaks rule 1. Off in 2 or more codes is not the largest total.
- **The largest total is the same for all best lists:** each code would be `2^k - 1` if all switches were on, and each switch loses its weight exactly once, so the total is `n · (2^k - 1) - (2^k - 1) = (n - 1) · (2^k - 1)`. For `n = 3, k = 2` that is `2 · 3 = 6`, as we found.
- **A best list is decided by choosing, for each switch, the 1 student who has it off.** Switch 1 has `n` choices, switch 2 has `n` choices, and so on, all independent.
- **So the count is `n · n · ... · n` (`k` times) = `n^k`.** For `n = 3, k = 2`: `3^2 = 9`. For `n = 2, k = 5`: `2^5 = 32`. For `n = 1`: `1^k = 1`. For `k = 1`: `n^1 = n`. All match.

Let's check `n^k` once more against the list for Example 1. The 9 lists are: switch 1 off in student 1, 2 or 3, times switch 2 off in student 1, 2 or 3. If both are off in the same student, that student writes 0 and the others write 3: `0 3 3`, `3 0 3`, `3 3 0`. If they are off in different students, those 2 students write 1 and 2 (in some order) and the third writes 3: `2 1 3`, `1 2 3`, and so on, 6 lists. That is `3 + 6 = 9`.

There is also a misreading worth naming. If you forget that rule 2 compares only lists that follow rule 1, the "largest total" is simply every code at `2^k - 1`, all switches on, and the count is 1. That list has AND `2^k - 1`, not 0, so it breaks rule 1. The 2 rules work together: rule 1 forces some switches off, and rule 2 says to switch off as few as possible.

### Brute force

There are 2 natural slow solutions. The first lists everything:

```
for every list of n codes, each from 0 to 2^k - 1:
    if AND of the list != 0: skip
    compare its total with the best so far, count the ties
```

That is `(2^k)^n` lists. For `n = 3, k = 2` it is 64 lists, fine. For `n = 5, k = 5` it is `32^5`, about 3.4 · 10^7 lists, and beyond that hopeless. It does not use any insight, so it is a good check of the formula `n^k` on tiny cases. Our `brute.py` uses it when there are at most 200000 lists.

The second slow solution already knows the answer is `n^k`, and computes it with a plain loop:

```
ans = 1
repeat k times: ans = ans * (n mod M) mod M
```

This is correct, and for `k` up to 10^6 it is fast. But `k` can be 10^18. At 10^9 multiplications per second, that would take about 30 years for 1 show. Even `k = 10^10` takes 10 seconds. Our tests have 10^4 shows with `k` near 10^18 in 1 input, so this loop has no chance. It is the TLE solution in our tests, and it is what `brute.py` does for the small tests where listing is too much.

### Optimal

We need `n^k mod M` with `k` up to 10^18. **Repeated squaring** (fast power) does it in about `log2(k)` steps, at most 60 for `k ≤ 10^18`.

The idea: write `k` in binary. For `k = 5 = 101` in binary, `n^5 = n^4 · n^1`. The powers `n^1, n^2, n^4, n^8, ...` come from squaring again and again. We multiply into the answer exactly the powers whose bit is 1 in `k`.

```
base = n mod M
ans = 1
e = k
while e > 0:
    if e is odd: ans = ans * base mod M
    base = base * base mod M
    e = e / 2   (shift right by 1)
```

Let's walk Example 1, show 2: `n = 2, k = 5`. `base = 2`, `ans = 1`, `e = 5` (binary `101`).

- `e = 5` is odd: `ans = 1 · 2 = 2`. Square: `base = 4`. Shift: `e = 2`.
- `e = 2` is even: `ans` stays 2. Square: `base = 16`. Shift: `e = 1`.
- `e = 1` is odd: `ans = 2 · 16 = 32`. Square: `base = 256`. Shift: `e = 0`.

We print 32 after 3 steps, instead of 5 multiplications. For `k = 10^18` it is 60 steps instead of 10^18.

And show 1: `n = 3, k = 2` (binary `10`). `base = 3`, `ans = 1`.

- `e = 2` is even: `ans` stays 1. `base = 9`. `e = 1`.
- `e = 1` is odd: `ans = 9`. `base = 81`. `e = 0`.

We print 9.

Now the third sample, show 2: `n = 10^18, k = 2`. First we reduce the base. Since `10^9` is 7 less than `10^9 + 7`, the remainder of `10^9` is `-7`, and the remainder of `10^18 = 10^9 · 10^9` is `(-7) · (-7) = 49`. So `base = 49`, a tiny number. Then `e = 2` is even: `base = 2401`, `e = 1`. Then `e = 1` is odd: `ans = 2401`. We print 2401, and no number on the way was larger than a few thousand. Without the first reduction, the very first squaring would have been `10^36`.

The same loop can be read as a recursion, which some people find easier to trust: `n^k = (n^(k / 2))^2` when `k` is even, and `n^k = (n^(k / 2))^2 · n` when `k` is odd, with `n^0 = 1`. Each call halves `k`, so there are about `log2(k)` calls. The loop does the same work from the lowest bit upward, without the call stack.

**Why do the products fit?** After `base = n mod M`, `base` is always below `M ≈ 10^9`, and so is `ans`. A product of 2 numbers below `10^9 + 7` is below about `1.0000000140 · 10^18`, which is under the signed 64-bit limit of about `9.22 · 10^18`. So `ans * base` and `base * base` never overflow, **as long as `n` was reduced first.**

**Why is it correct?** The bit argument shows that every best list has each switch off in exactly 1 code, and that every such choice of "who has which switch off" gives a list that follows rule 1 and reaches the largest total `(n - 1) · (2^k - 1)`. Different choices give different lists, because the list tells you, for each switch, who has it off. So the count is the number of functions from `k` switches to `n` students, `n^k`. Repeated squaring computes `n^k mod M` exactly, because `(a · b) mod M = ((a mod M) · (b mod M)) mod M`.

Now the tempting wrong turns.

The first is to count the wrong way round. "Each student picks a switch" sounds just as natural as "each switch picks a student", and gives `k^n`. On `n = 3, k = 2` it prints `2^3 = 8`. **But this gives the wrong answer!** The real count is 9. The lesson: in "count the functions" problems, ask which side makes the choice. Here the rule is "each switch is off in exactly 1 code", so each switch chooses 1 student, and the base is `n`.

The second is to forget `n mod M`. A fast power written for small bases starts with `base = n`. With `n = 10^18`, the first `base * base` is `10^36`, which overflows a 64-bit integer and wraps around before the `% M` is applied. In Java the wrap is silent and gives a wrong number; in C++ signed overflow is undefined behaviour. The fix is 1 line: `base = n % M` before the loop.

> **Note:** In fast power, reduce the base **before** the first multiplication, not after. `(n * n) % M` is too late if `n * n` has already overflowed.

The third is a clever shortcut that is wrong at the edge. Fermat's little theorem says `n^(M - 1) ≡ 1 (mod M)` when `M` is prime and `n` is **not a multiple of `M`**. So some learners shrink the exponent: `pow(n mod M, k mod (M - 1))`. It is not needed here, since fast power handles `k = 10^18` easily, and it breaks when `n` is a multiple of `M`: then `n mod M = 0`, and if `k mod (M - 1) = 0`, the shortcut computes `0^0 = 1` instead of 0. Our tests include `n = 10^9 + 7, k = 10^9 + 6`.

**C++: reduce, then repeated squaring in `long long`.**

```cpp
const long long MOD = 1000000007LL;
long long base = n % MOD;
long long e = k;
long long ans = 1;
while (e > 0) {
    if (e & 1) ans = ans * base % MOD;
    base = base * base % MOD;
    e >>= 1;
}
cout << ans << "\n";
```

The constant is written `1000000007LL`. Writing `1e9 + 7` would make it a `double`, and `%` does not work on doubles in C++; mixing them is a common source of compile errors or silent rounding.

**Java: the same with `long`.**

```java
final long MOD = 1000000007L;
long base = n % MOD;
long e = k;
long ans = 1;
while (e > 0) {
    if ((e & 1) == 1) ans = ans * base % MOD;
    base = base * base % MOD;
    e >>= 1;
}
out.append(ans).append('\n');
```

In Java, `n` and `k` must be read with `nextLong()`. `Integer.parseInt` fails on 10^18 with a `NumberFormatException`, which shows up as a runtime error.

## Writing The Solution

Sanity checks first:

- Are `n` and `k` read as 64-bit integers?
- Is `n` reduced modulo `10^9 + 7` before any multiplication?
- Is the count `n^k`, not `k^n`?
- Does the loop run on the bits of `k`, about 60 steps, not `k` steps?
- Is every product made of 2 numbers below the modulus?
- Does `n = 1` give 1, and does a multiple of the modulus give 0?

A word on `e >>= 1`: for a non-negative `e` it is the same as `e = e / 2`, and both drop the lowest bit, which the loop has just used. Since `k ≥ 1`, the loop runs at least once. For `k = 1` it multiplies `base` into `ans` once and stops, giving `n mod M`, which matches the 1-switch case where exactly 1 of the `n` students writes 0.

[[code-tabs]]

All 5 programs reduce `n`, then run repeated squaring over the bits of `k`. C, C++ and Java use 64-bit integers; every product has 2 factors below `10^9 + 7`, so it stays below about `10^18`. JavaScript uses `BigInt` for everything, because `n` and `k` up to 10^18 are beyond the 2^53 range where ordinary JavaScript numbers are exact; even reading `10^18` as a `Number` would round it. Python's integers have no limit, but the Python program still reduces `n` first so that its numbers stay small and fast.

## Testing / Reflection

Let's run the code on the first sample and watch the exponent shrink bit by bit.

[[visual:fast-power-dry-run]]

For `3^2`, the bits of 2 are `10`: the first step only squares, the second multiplies 9 in. For `2^5`, the bits of 5 are `101`: the answer collects 2, skips 4, then collects 16, and ends at 32.

**Time complexity:** O(log k) per show, at most about 60 loop steps. For 10^4 shows that is about 6 · 10^5 steps. The plain loop would need up to 10^18 steps per show.

**Space complexity:** O(1).

Interesting observations:

- **AND, OR and XOR rules split into independent bits.** A rule like "AND is 0" is really `k` separate rules, 1 per bit.
- **"Largest total" with a per-bit rule is decided per bit too.** Each bit should be on as often as its rule allows.
- **Counting independent choices gives a power.** `k` choices of `n` options each is `n^k`.
- **The base and the exponent play different roles.** Reduce the base modulo `M`; do not reduce the exponent unless you know the base is not a multiple of `M`.
- **Fast power is "binary of the exponent".** The loop walks the bits of `k` from the lowest, like the bit tricks of the earlier chapter.

How we tested it:

- Before trusting the formula, we ran the listing brute force against `n^k` for every `n` from 1 to 6 and `k` from 1 to 5 with at most 200000 lists, 24 pairs in all. Every pair agreed. That is the stress-testing habit from the S4 chapter on stress testing: a proof tells you why, a stress test tells you quickly whether you made a slip.
- The listing brute force, which knows nothing about `n^k`, checked every tiny case, and the plain loop checked the small cases with `k` up to a few hundred thousand.
- `n = 3, k = 2` and `n = 2, k = 3` catch `k^n`.
- `n` near 10^18 catches a base that is not reduced.
- `n` a multiple of `10^9 + 7`, and `n = 10^9 + 7` with `k = 10^9 + 6`, catch the exponent shortcut and check that 0 is printed.
- `n = 10^9 + 6`, which is -1 modulo the prime, gives answers 1 and `10^9 + 6`, the largest possible output.
- `n = 2` with `k = 30` and `k = 31` cross the 32-bit limit.
- 10^4 shows with `k` near 10^18 make the plain loop run for years.

Common mistakes:

- **Swapping base and exponent.** `k^n` instead of `n^k`.
- **Not reducing `n`.** `base * base` overflows: the overflow mistake from the stage's list of 10. In C++ that is undefined behaviour, in Java a silent wrap.
- **Reducing `k` with `k % (M - 1)`.** Only safe when `n` is not a multiple of `M`.
- **Reading `n` or `k` as `int`.** 10^18 does not fit.
- **Writing the modulus as `1e9 + 7`.** That is a `double` in C++ and Java: in C++ the `%` on it does not compile, and in Java it quietly works in floating point, where products near 10^18 lose their last digits.
- **Using `1 << k` or `pow(2, k)` anywhere.** With `k` up to 10^18, `1 << k` is the `1 << 40` mistake from the stage's list, far beyond what any shift can do.
- **Using JavaScript `Number` for 10^18.** It rounds; use `BigInt`.

This problem uses the bit-by-bit view from the S4 chapter on bit manipulation basics and repeated squaring from the S4 chapter on modular arithmetic and fast power.

Related problems in this ladder: `and-beats-xor-pairs` (another AND puzzle that becomes simple once you look at 1 bit), `least-lcm-split` (number theory with values up to 10^9 and a 64-bit trap), and `exactly-k-power-packets` (where `n` is split into powers of two, another way that binary decides the answer).

Interview follow-ups:

- **What if rule 2 were "the smallest total" instead?** The smallest total with AND 0 is 0, reached only by all codes 0, so the count is 1.
- **What if the rule were "the OR of all codes is `2^k - 1`" and the total must be as small as possible?** By the same argument, each switch must be on in exactly 1 code, so the count is again `n^k`.
- **What if each switch had to be off in at least 2 codes, with the largest total?** Then each switch is off in exactly 2 codes, chosen independently: `C(n, 2)^k`, again fast power, with `C(n, 2) = n · (n - 1) / 2` computed modulo `M` (careful with the division by 2: use the modular inverse of 2, or divide before reducing when `n` is small).
- **What if the modulus were not prime, say `10^9`?** Fast power still works, since it only multiplies. Only shortcuts that need a prime (Fermat, inverses) stop working.
- **What if you had to print the largest total itself, modulo `M`?** It is `(n - 1) · (2^k - 1)`, with `2^k` by fast power and `n - 1` reduced first.

**Revision card:** best lists ⇔ every bit is 0 in exactly 1 code; bits independent, so the count is `n^k`; `base = n % M` first, then repeated squaring over the bits of `k`, about 60 steps; every product has both factors below `M`.

**A bitwise rule is `k` small rules, 1 per bit: solve 1 bit, multiply the choices, and let fast power handle the huge exponent.**
