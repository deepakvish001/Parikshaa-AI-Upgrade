## Problem

**Given `n` locker codes `a[0..n-1]`, each below `2^30`, print the sum of `a[i] XOR a[j]` over all pairs `i < j`.**

```
Input:
4
6 17 11 24

Output:
120
```

The 6 pairs give `6 ^ 17 = 23`, `6 ^ 11 = 13`, `6 ^ 24 = 30`, `17 ^ 11 = 26`, `17 ^ 24 = 9` and `11 ^ 24 = 19`. Their sum is `23 + 13 + 30 + 26 + 9 + 19 = 120`.

## Understand The Problem

The task is 1 line long, and the slow answer is 2 nested loops. The whole problem is about why those 2 loops are too slow and what to count instead. Let's first be sure what is being added.

- **A code** is a whole number from 0 to `2^30 − 1`, so it has 30 bits, numbered from 0 (the lowest) to 29 (the highest).
- **The clash** of 2 codes is their XOR. Bit `b` of `x ^ y` is 1 when bit `b` of `x` and bit `b` of `y` are different, and 0 when they are the same.
- **The answer** adds the clash of every pair of different students, each pair once. With `n` students there are `n(n − 1) / 2` pairs.

Here are the 4 codes of Sample 1 in binary, 5 bits each, the highest bit on the left:

| code | bit 4 | bit 3 | bit 2 | bit 1 | bit 0 |
|---|---|---|---|---|---|
| 6 | 0 | 0 | 1 | 1 | 0 |
| 17 | 1 | 0 | 0 | 0 | 1 |
| 11 | 0 | 1 | 0 | 1 | 1 |
| 24 | 1 | 1 | 0 | 0 | 0 |

Take the pair `(6, 17)`. They differ in bits 0, 1, 2 and 4, so `6 ^ 17` has those 4 bits set: `1 + 2 + 4 + 16 = 23`. That is the XOR read straight off the table.

> **Note:** XOR is not subtraction. `6 ^ 17 = 23`, while `17 − 6 = 11`. The clash counts the bits that differ, each at its own value, with no borrowing between bits. That is exactly why we will be able to look at 1 bit at a time.

The shape of the solution, before we know it:

```
read n and the codes -> count something per bit -> combine the counts into 1 number -> print it
```

### Questions about the input

- How many codes? **From 1 to 1.5 · 10^5.**
- How big is a code? **From 0 to 2^30 − 1 = 1073741823.** It fits in an `int`.
- Can codes repeat? **Yes.** 2 equal codes clash in 0 bits, so their pair adds 0.
- Can `n` be 1? **Yes.** Then there is no pair at all.

### Questions about the output

- What is printed? **1 number.**
- Can it be 0? **Yes,** when `n = 1` or all codes are equal.
- How big can it get? Let's bound it properly, because the type matters here. A clash is at most `2^30 − 1`, and there are at most `n(n − 1) / 2 ≈ 1.1 · 10^10` pairs, so a rough bound is `1.2 · 10^19`. That is above `2^63 − 1 ≈ 9.22 · 10^18`, the largest signed 64-bit number! So the rough bound is not good enough, and we need a sharper look. We will get it from the per-bit counts below: the true maximum is about `6 · 10^18`, which **fits in a signed 64-bit integer**, `long long` in C++ and `long` in Java. A 32-bit `int` overflows already in Sample 3.

**Is there a shortcut through sorting?** Sorting helps when the question is about the order of values, like the smallest difference. XOR does not follow the order: `7 ^ 8 = 15` while `7 ^ 6 = 1`, although 8 and 6 are both next to 7. So sorting the codes does not group the pairs in a useful way, and we will look for another handle: the bits themselves.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few cases by hand.

**Example 1:** Sample 1, codes `6 17 11 24` → `120`.

**Why this example?** It has 4 codes, so 6 pairs, which is few enough to check by hand. Every bit from 0 to 4 is in some codes and not in others, so every bit adds something, and bit 2 is in just 1 code, which shows an uneven split.

**Example 2:** 1 code, `7` → `0`.

**Why this example?** There are no pairs. A solution must not invent a pair of a code with itself: `7 ^ 7 = 0` anyway, but a formula that counts `n · n` pairs instead of `n(n − 1) / 2` would go wrong in other cases.

**Example 3:** `1073741823 0 0 1073741823` → `4294967292`.

**Why this example?** `1073741823 = 2^30 − 1` has all 30 bits set, including bit 29. The 4 pairs of a full code with a 0 each add `1073741823`, and the 2 equal pairs add 0. The sum is `4 · 1073741823 = 4294967292`, more than `2^31 − 1`, so it breaks a 32-bit total, and it breaks any loop that forgets bit 29.

**Example 4:** `1 2 3` → `6`.

**Why this example?** It is small enough to see the idea. `1 ^ 2 = 3`, `1 ^ 3 = 2`, `2 ^ 3 = 1`, so the sum is 6. Now count by bits: bit 0 is in 1 and 3, not in 2, so the pairs that differ in bit 0 are `(1, 2)` and `(2, 3)`: 2 pairs, each adding 1. Bit 1 is in 2 and 3, not in 1: the pairs `(1, 2)` and `(1, 3)` differ there, 2 pairs, each adding 2. Total `2 · 1 + 2 · 2 = 6`. Same answer, counted a different way.

Let's do Example 1 by hand, from the first pair, the slow way, so we have a number to trust.

- `6 ^ 17 = 23`, `6 ^ 11 = 13`, `6 ^ 24 = 30`. Running sum `66`.
- `17 ^ 11 = 26`, `17 ^ 24 = 9`. Running sum `101`.
- `11 ^ 24 = 19`. Sum `120`.

Now the same by bits, using the table above. For each bit, write which codes have it.

- Bit 0 (worth 1): codes 17 and 11 have it, 6 and 24 do not. The pairs that differ in bit 0 are the pairs with 1 code from each side: `2 · 2 = 4` pairs. They add `4 · 1 = 4`.
- Bit 1 (worth 2): 6 and 11 have it, 17 and 24 do not. Again `2 · 2 = 4` pairs, adding `4 · 2 = 8`.
- Bit 2 (worth 4): only 6 has it. The other 3 do not. `1 · 3 = 3` pairs, adding `3 · 4 = 12`.
- Bit 3 (worth 8): 11 and 24. `2 · 2 = 4` pairs, adding `32`.
- Bit 4 (worth 16): 17 and 24. `4` pairs, adding `64`.

`4 + 8 + 12 + 32 + 64 = 120`. The same answer, and we never formed a single pair.

Observations:

- **A sum of XORs splits into a sum over bits.** Each clash is the sum of `2^b` over the bits `b` where the pair differs. So the total is the sum, over all bits `b`, of `2^b` times the number of pairs that differ in bit `b`.
- **The pairs that differ in bit `b` are easy to count.** If `ones` codes have bit `b` and `zeros = n − ones` do not, then a pair differs in bit `b` exactly when it takes 1 code from each group: `ones · zeros` pairs.
- **The bits do not talk to each other.** XOR has no carry. What happens in bit 3 has no effect on bit 4. That is why we can count each bit alone.
- **Each pair is counted once.** `ones · zeros` picks 1 code from each group, so the pair `(x, y)` and the pair `(y, x)` are the same choice, counted 1 time, which matches `i < j`.

**A wrong turn first.** Someone tries to be clever with the sum: "the sum of `a[i] ^ a[j]` is the sum of `a[i] + a[j]` minus something", and adds `(n − 1) · (sum of all codes)`. On Example 4 that is `2 · 6 = 12`, not 6. **But this gives the wrong answer!** XOR is like addition only when the 2 codes share no 1 bit. When both have bit `b`, addition counts `2 · 2^b` and XOR counts 0. **Lesson: XOR has no carries, so think about it per bit, not as a kind of sum.**

**A second wrong turn.** With the per-bit formula in hand, someone writes in Java `int ones, zeros;` and `total += (long)(ones * zeros) << b;`. It passes all 3 samples. On a test with 1.5 · 10^5 codes where each low bit is in about half of them, `ones · zeros` is about `75000 · 75000 = 5.6 · 10^9`. **But this gives the wrong answer!** The product is done in `int` before the cast, so it wraps around at `2^31` and becomes garbage; the cast to `long` comes too late. **Lesson: the type of a product is decided by its operands, not by where you store it. Make the counts `long` (or cast 1 of them before multiplying).** In C++ the same mistake is signed overflow, which is undefined behaviour, so the program may print anything.

### Brute force

The plain way: 2 loops, XOR every pair, add.

```
total = 0
for i = 0 .. n - 1:
    for j = i + 1 .. n - 1:
        total += a[i] ^ a[j]
print total
```

It is clearly correct, and with a 64-bit `total` it never overflows.

How slow is it? It forms `n(n − 1) / 2` pairs. For `n = 1.5 · 10^5` that is about `1.1 · 10^10` pairs. Each step is 1 XOR and 1 addition, the cheapest work a CPU does, and still it takes more than 4 seconds in C++ on our machine against a 1 second limit. It is a perfect checker for small tests.

Where is the waste? Every pair is looked at as a whole. But the answer does not care which pairs differ in which bits together; it only needs, for each bit, how many pairs differ in that bit. That is a count, and counts can be made from groups without listing pairs.

### Optimal

For each bit `b` from 0 to 29:

1. **Count** `ones`, the number of codes with bit `b` set: test `(a[i] >> b) & 1` for every `i`.
2. **Set** `zeros = n − ones`.
3. **Add** `ones · zeros · 2^b` to the total.

```
answer = sum over b = 0..29 of ones[b] · (n − ones[b]) · 2^b
```

Let's run it on Example 3, `1073741823 0 0 1073741823`. Every bit `b` from 0 to 29 is in the 2 full codes and not in the 2 zeros. So for every bit, `ones = 2` and `zeros = 2`, and the bit adds `4 · 2^b`. Summed over all 30 bits: `4 · (2^0 + 2^1 + ... + 2^29) = 4 · (2^30 − 1) = 4294967292`. That matches the sample. And it shows the trap: a loop `for b in range(29)` stops at bit 28 and loses `4 · 2^29 = 2147483648`, almost half the answer.

**A small speed-up we use.** Bits above the largest code are 0 in every code, so `ones = 0` and they add nothing. The reference stops as soon as `mx >> b` is 0, where `mx` is the largest code. It does not change the answer; it just skips empty bits, and it makes the dry run below show only the 5 bits that Sample 1 uses.

**Now the bound, properly.** For 1 bit, `ones + zeros = n`, so the product `ones · zeros` is largest when the 2 groups are equal: `ones · zeros ≤ (n / 2)^2 = n^2 / 4`. (This is the rule "a rectangle with a fixed perimeter has the largest area when it is a square".) So

```
answer ≤ (n^2 / 4) · (2^0 + 2^1 + ... + 2^29) = (n^2 / 4) · (2^30 − 1)
```

With `n = 1.5 · 10^5`, `n^2 / 4 = 5.625 · 10^9`, and `2^30 − 1 < 1.0738 · 10^9`, so the answer is below `6.05 · 10^18`. The largest signed 64-bit number is about `9.22 · 10^18`. **It fits, with room.** The rough bound from the pairs was too pessimistic because no pair can differ in all bits while every other pair does too: when half the codes have a bit, the other half cannot also have it.

This is also why `ones · zeros` alone does not fit in an `int`: it can reach `5.625 · 10^9`, more than `2^31 − 1 ≈ 2.1 · 10^9`.

> **Note:** For the largest answer, half of the codes must be 0 and half `2^30 − 1`. Then every bit splits the codes in 2 equal halves. Our biggest such test has `1.2 · 10^5` codes, because `1.5 · 10^5` codes of 10 digits would not fit in the input size cap. Its answer is `3600000000 · 1073741823`, about `3.87 · 10^18`.

**C++.**

```cpp
long long mx = *max_element(a.begin(), a.end());
long long total = 0;
for (int b = 0; (mx >> b) > 0; b++) {
    long long val = 1LL << b;
    long long ones = 0;
    for (long long x : a) ones += (x >> b) & 1;
    long long zeros = n - ones;
    total += ones * zeros * val;
}
```

Everything is `long long`: the counts, the bit value and the total. Then `ones * zeros * val` is a 64-bit product from the start. `1LL << b` keeps the shift in 64 bits too; for `b ≤ 29` a plain `1 << b` would also fit, but there is no reason to save bits here.

**Java.**

```java
long total = 0;
for (int b = 0; (mx >> b) > 0; b++) {
    long val = 1L << b;
    long ones = 0;
    for (long x : a) ones += (x >> b) & 1;
    long zeros = n - ones;
    total += ones * zeros * val;
}
```

In Java, `ones` as a `long` is the whole fix. If `ones` and `zeros` were `int`, the expression `ones * zeros` would be computed in 32 bits and wrap around silently, as in the second wrong turn.

**Why is it correct?** Write each clash as a sum over its bits: `a[i] ^ a[j] = sum over b of d_b(i, j) · 2^b`, where `d_b(i, j)` is 1 if the 2 codes differ in bit `b` and 0 if not. Summing over all pairs and swapping the 2 sums, the total is `sum over b of 2^b · (number of pairs with d_b = 1)`. A pair has `d_b = 1` exactly when 1 code has the bit and the other does not, and the number of such unordered pairs is `ones · zeros`. So the formula adds exactly the same thing as the 2 loops, in a different order.

**Complexity boxes.** The brute force is `O(n^2)`. The per-bit count is `O(30 · n)`: 30 passes over the codes, about `4.5 · 10^6` steps at the limits. Could we do better? We must read all `n` codes, so `O(n)` is the floor, and 30 is a small constant from the number of bits. A single pass that updates all 30 counters per code does the same work in a different order; both are fine.

## Writing The Solution

The code is a few lines. Sanity checks first:

- Does the bit loop cover bits 0 to 29 (or up to the highest bit of the largest code)?
- Is `ones` counted with `(x >> b) & 1`, not `x & b` (which tests a different thing)?
- Is `zeros` equal to `n − ones`, with `n` the number of codes, not the number of pairs?
- Is the product `ones · zeros · 2^b` done in 64 bits from the first multiplication?
- Is the total 64-bit?
- Is the answer for `n = 1` equal to 0? (`ones · zeros` is 0 when `n = 1`, since 1 of the 2 groups is empty.)

**About `x & b`.** A common slip is to test a bit with `x & b`, which ANDs the code with the number `b`, not with bit `b`. The right tests are `(x >> b) & 1` or `x & (1 << b)`. On Example 4 the slip gives nonsense counts at once, so it is easy to catch with the samples.

**About JavaScript.** JavaScript numbers are 64-bit floats, exact only up to `2^53 ≈ 9 · 10^15`. Our answer can reach about `6 · 10^18`, far above that. So the JavaScript reference counts in plain numbers (counts stay below `1.5 · 10^5`) and adds each part as a `BigInt`. Using plain numbers for the total would silently round the last digits.

**1 pass instead of 30.** The reference walks the codes once per bit. Another way walks them once in all: keep an array `ones[0..29]`, and for each code add its 30 bits to the 30 counters. The work is the same, `30 · n` bit tests, but the codes are read only once, which can help when they come from a slow stream. Both give the same counts, so both give the same answer.

**What the overflow looks like.** Take a test of `1.5 · 10^5` codes with random 13-bit values. For bit 0, about half of the codes are odd, say `ones = 75012` and `zeros = 74988`. The true product is `5624999856`. In a 32-bit `int` it wraps to `5624999856 − 4294967296 = 1330032560`. The answer is off by `2^32` for bit 0, by `2 · 2^32` for bit 1, and so on: wrong by a huge amount, with no crash and no warning. That is why the hidden tests have such a case, although none of the samples do.

**Test it against the brute force.** Random tests with up to 200 codes run the 2 loops in no time and catch a wrong formula at once. They do not catch the `int` product: for that you need about `10^5` codes with balanced bits, which is why a large test with random 13-bit codes is in the hidden set. They also do not catch a missing bit 29 unless the codes use it, so random 30-bit codes are there too.

[[code-tabs]]

The C++ and Java code match step by step: read the codes and the largest one, then for each bit count the ones, set the zeros, and add `ones · zeros · 2^b` to a 64-bit total. The C version does the same with `long long`. The JavaScript version adds each part as a `BigInt`.

## Testing / Reflection

Let's run the code on Sample 1. We watch 1 bit at a time: how many codes have it, how many pairs differ in it, and what it adds.

[[visual:locker-clash-dry-run]]

The 5 bits add 4, 8, 12, 32 and 64, and the total is 120, the same as the 6 pairs added by hand.

**Time complexity:** `O(30 · n)`: 1 pass over the codes for each of the 30 bits. For `n = 1.5 · 10^5` that is about `4.5 · 10^6` steps, against about `1.1 · 10^10` for the brute force.

**Space complexity:** `O(n)` for the codes; the counts need `O(1)` extra.

Interesting observations:

- **Contribution counting.** Instead of going over the pairs and adding each one's value, go over the parts of the value (here the bits) and count how many pairs each part appears in. This trick turns many `O(n^2)` pair sums into `O(n)` ones.
- **XOR, AND and OR all split by bits.** For AND, a pair has bit `b` when both codes have it: `ones · (ones − 1) / 2` pairs. For OR, when at least 1 has it: all pairs minus `zeros · (zeros − 1) / 2`. The same counts, a different formula.
- **The product of 2 counts is largest when they are equal.** `ones · zeros ≤ n^2 / 4`. That small fact gives the real bound and decides the type.
- **The type of a product is set by its operands.** `(long)(ones * zeros)` is too late; `(long) ones * zeros` is in time.
- **Order does not matter in a sum.** Swapping "over pairs" and "over bits" is just adding the same numbers in a different order.

How we tested it:

- The brute force checked every small test, with up to 300 codes.
- Codes of `2^30 − 1` and 0 use bit 29 and break a 32-bit total (Sample 3).
- 1.5 · 10^5 codes with random 13-bit values make `ones · zeros` pass `2^31`, which catches the `int` product.
- Codes with only bit 29, or with bit 29 in exactly 1 code, catch a loop that stops at bit 28.
- All-equal codes and `n = 1` give 0.
- Powers of 2 make every pair differ in exactly 2 bits.
- 1.5 · 10^5 codes make the 2 nested loops run out of time.

Common mistakes:

- Multiplying `ones · zeros` in 32 bits.
- Looping over bits 0 to 28 only, or over 31 or 32 bits in a way that reads the sign bit of a signed type.
- Testing a bit with `x & b` instead of `(x >> b) & 1`.
- Counting ordered pairs, which doubles the answer, or including `i = j`.
- Keeping the total in a 32-bit type, or in a JavaScript number above `2^53`.

Related problems in this chapter: `range-xor-of-readings` (XOR over a range with prefix XOR), `xor-of-every-stretch` (how many times each value appears in a set of XORs, and why only odd counts matter) and `or-sum-of-stretches` (the same per-bit counting, applied to the OR of every contiguous stretch).

Interview follow-ups:

- **What if the question is the sum of `a[i] AND a[j]` over all pairs?** For each bit, the pairs with both codes having it: `ones · (ones − 1) / 2`, times `2^b`.
- **What if it is the sum of `a[i] OR a[j]`?** For each bit, all pairs minus the pairs with neither: `n(n − 1) / 2 − zeros · (zeros − 1) / 2`, times `2^b`.
- **What if codes can be up to `2^60`?** The loop goes to 60 bits, and the bound becomes `n^2 / 4 · 2^60`, which does not fit in 64 bits for large `n`. Use 128-bit integers, or print the answer modulo a prime.
- **What if the answer is asked modulo `10^9 + 7`?** Reduce `ones · zeros mod p` and `2^b mod p` before multiplying, and keep the total reduced.
- **What if codes are added 1 at a time and the sum is asked after each?** Keep `ones[b]` for every bit. A new code `x` adds `sum over b of (bit b of x is 1 ? zeros[b] : ones[b]) · 2^b`, the clashes with all earlier codes, in `O(30)`.
- **What if the warden asks for the largest single clash instead of the sum?** Counting no longer helps, because the best pair must be found, not counted. The tool for that is a binary trie of the codes, walked from bit 29 down, which comes in a later stage. The pair with the smallest clash is easier: it is always 2 neighbours after sorting, as another problem of this chapter shows.
- **What if only pairs with `j − i ≤ k` count?** Then the groups change with every `i`. Keep the per-bit counts of a sliding window of the last `k` codes: add the new code's bits, remove the old one's, and each step costs `O(30)`.

**Revision card:** per bit `b`: `ones` = codes with the bit, `zeros = n − ones`; pairs that differ = `ones · zeros`; answer = `sum of ones · zeros · 2^b`; `O(30 · n)`; multiply in 64-bit; the bound `n^2 / 4 · (2^30 − 1)` fits in signed 64-bit.

**When a sum runs over all pairs and the value splits into independent parts, count how many pairs each part appears in instead of visiting the pairs.**
