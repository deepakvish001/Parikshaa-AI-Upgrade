## Problem

**For each of `q` order sizes `x` (1 ≤ x ≤ 10^18), print `YES` if `x` is a power of two, else print the smallest power of two that is greater than `x`.**

```
Input:
6
1 8 12 5 1000 64

Output:
YES
YES
16
8
1024
YES
```

The powers of two are 1, 2, 4, 8, 16, 32, 64, and so on. 1, 8 and 64 are in that list, so they get `YES`. 12 is between 8 and 16, so the answer is 16. 5 is between 4 and 8, so it is 8. 1000 is between 512 and 1024, so it is 1024.

## Understand The Problem

Let's not jump to code. Two words in the statement need a careful look: "power of two" and "greater than".

A **power of two** is `2^k` for some whole number `k ≥ 0`: `2^0 = 1`, `2^1 = 2`, `2^2 = 4`, ... So **1 is a power of two.** People often forget it, because "1 = 2 to the power 0" feels like a trick, but the statement and the machine both count it.

In binary, a power of two looks special: **exactly one 1 bit**, followed by zeros. `1 = 1`, `8 = 1000`, `64 = 1000000`. Every other positive number has at least 2 ones: `12 = 1100`, `5 = 101`.

The other answer is the **smallest power of two greater than `x`.** If `x` is not a power of two, it sits strictly between 2 neighbouring powers, `2^h < x < 2^(h+1)`, and the answer is `2^(h+1)`. Here `h` is the index of the **highest 1 bit** of `x` (bits are numbered from 0, the lowest bit). For `x = 12 = 1100`, the highest 1 is bit 3, so `2^3 = 8 < 12 < 16 = 2^4`, and the answer is 16.

So the plan has 2 parts:

```
for each x:
    if x has exactly one 1 bit: print YES
    else: h = index of the highest 1 bit; print 2^(h+1)
```

> **Note:** "Greater than" versus "at least" matters in many problems. Here they give the same number for every `x` that reaches that branch, because a non-power can never equal a power. Still, check it: when `x` itself is a power we print `YES`, not `x` and not `2x`.

### Questions about the input

- How many orders? **From 1 to 4 · 10^4.**
- How big is `x`? **From 1 to 10^18.** It needs `long long` in C++ and `long` in Java. `x = 0` never comes.
- Can `x` be 1? **Yes,** and the answer is `YES`.

### Questions about the output

- How big can the printed number be? Since `10^18 < 2^60 = 1152921504606846976`, the highest bit of `x` is at most bit 59, so the answer is at most `2^60`. **That fits in a signed 64-bit integer** (which goes up to `2^63 - 1`), but not in an `int`.
- Exact word? **`YES` in capitals.**

Short questions, but they decide the types (64-bit everywhere) and the edge cases (1, the largest `x`).

## Coming Up With The Solution

Let's work some examples by hand.

**Example 1:** `1 8 12 5 1000 64` → `YES YES 16 8 1024 YES`.

**Why this example?** It has the smallest `x` (1, a power), 2 other powers, and 3 numbers between powers. It is small enough to check in your head.

**Example 2:** `576460752303423489 576460752303423488 1000000000000000000 2147483648 2147483649` → `1152921504606846976 YES 1152921504606846976 YES 4294967296`.

**Why this example?** `576460752303423488` is `2^59`, and the first number is `2^59 + 1`, just 1 above it. `10^18` is the largest `x`, and its answer `2^60` is the largest output. `2^31` and `2^31 + 1` sit right at the edge of a 32-bit `int`. This example breaks floating-point math and 32-bit shifts.

**Example 3:** `3 7 2 1023 1025` → `4 8 YES 1024 2048`.

**Why this example?** Numbers that are 1 below a power (3, 7, 1023) and 1 above a power (1025). These are the places where an off-by-one in "greater than" shows up.

Let's start from index 0 on Example 1 and do it the slow way: walk up the powers of two until we reach or pass `x`.

- `x = 1`: start at `p = 1`. `p = x`, so `YES`.
- `x = 8`: `1, 2, 4, 8`. We hit 8 exactly: `YES`.
- `x = 12`: `1, 2, 4, 8, 16`. 16 is the first power that is not below 12, and it is not equal, so print 16.
- `x = 5`: `1, 2, 4, 8`. Print 8.
- `x = 1000`: `1, 2, 4, ..., 512, 1024`. Print 1024.
- `x = 64`: `1, 2, ..., 32, 64`. `YES`.

Observations:

- **The doubling walk is short.** Each step doubles `p`, so it reaches `10^18` in at most 60 steps.
- **A power of two has exactly one 1 bit.** "Is `x` a power of two?" is the same as "does `x` have a single 1 bit?".
- **The answer is set by the highest bit only.** 1000 and 1023 have different low bits, but the same highest bit (bit 9), and the same answer, 1024.
- **Everything fits in 64 bits.** The largest answer is `2^60`.

### Brute force

The doubling walk is our brute force:

```
p = 1
while p < x:
    p = p * 2
if p == x: print YES
else: print p
```

It is correct: the loop stops at the first power `p ≥ x`. If `p == x`, then `x` is a power. If not, `p` is a power greater than `x`, and the one before it, `p / 2`, was smaller than `x`, so `p` is the smallest such power.

How slow is it? At most 60 doublings per order, so `4 · 10^4 · 60 = 2.4 · 10^6` steps for the largest test. **That is fast.** This is a case where the brute force is already good enough, and we say so honestly. Our C reference even uses this loop, written carefully. So why learn more? Because the bit view gives an O(1) answer, it is what interviews expect, and the most common "clever" shortcuts here are traps. Let's look at them.

One thing to check in the walk: can `p` overflow? It stops at the first power that is at least `x`, and `x ≤ 10^18 < 2^60`, so `p` never passes `2^60`. If `x` could go up to `2^63 - 1`, the next power would be `2^63`, which does **not** fit in a signed 64-bit integer, and the loop would overflow. Our limit of 10^18 keeps it safe.

**Wrong turn 1: use `log2`.** "`x` is a power of two when `log2(x)` is a whole number, and the next power is `2^ceil(log2(x))`." On Example 1 this prints the right answers. **But this gives the wrong answer!** A `double` holds only 53 bits of precision. `2^59 + 1` needs 60 bits, so when it is converted to a `double`, it is rounded to `2^59`. Then `log2` returns exactly `59.0`, and the program prints `YES` for a number that is not a power of two. Near every large power of two, the float cannot tell `x` from its neighbours. How wide is the blind spot? A `double` stores 53 significant bits. Just above `2^59` the gap between 2 neighbouring `double` values is `2^(59 - 52) = 2^7 = 128`, and just below it the gap is 64. So every integer from `2^59 - 32` to `2^59 + 64` is rounded to the same `double`, exactly `2^59`, and `log2` says 59 for all of them. That is 97 different orders, and only 1 of them is a power of two. The higher you go, the wider the gap: near `2^60` it is 256. Even `pow(2, 59)` and `ceil` cannot repair this, because the information was lost the moment `x` became a `double`. The lesson: **for exact questions about integers, stay in integers.** Floating point is for measurements, not for counting bits.

### Optimal

The bit view gives both parts in O(1).

**Part 1: is `x` a power of two?** Look at `x - 1`. Subtracting 1 turns the lowest 1 bit of `x` into 0 and every 0 below it into 1:

```
x     = 1100   (12)
x - 1 = 1011   (11)
x & (x - 1) = 1000   (8): the lowest 1 bit is gone
```

So `x & (x - 1)` is `x` with its **lowest 1 bit removed.** If `x` has exactly one 1 bit, removing it leaves 0:

```
x     = 1000   (8)
x - 1 = 0111   (7)
x & (x - 1) = 0000
```

Why does subtracting 1 do exactly that? It is the borrow from school subtraction, in base 2. To take 1 away, we look at bit 0. If it is 1, it becomes 0 and we are done. If it is 0, we must borrow: it becomes 1, and we move to the next bit, and so on, until we reach the first 1, which pays the borrow and becomes 0. Every bit above that first 1 is untouched. Let's see it on 1000 from Example 1:

```
x       = 1111101000   (1000)
x - 1   = 1111100111   (999)
x & (x - 1) = 1111100000   (992)
```

The lowest 1 of 1000 is bit 3. Bits 0 to 2 were 0 and became 1, bit 3 became 0, and bits 4 to 9 stayed the same. The AND keeps only the bits that are 1 in both, so bits 0 to 3 all become 0 and the top part, `1111100000`, survives. 992 is not 0, so 1000 is not a power of two, as expected.

So **`x` is a power of two exactly when `x & (x - 1) == 0`** (for `x > 0`; for `x = 0` the test also says 0, but `x = 0` never comes here).

**Wrong turn 2: the brackets.** In C, C++ and Java, `==` binds **tighter** than `&`. So `x & (x - 1) == 0` without outer brackets means `x & ((x - 1) == 0)`. In C++ that compiles (the comparison becomes 0 or 1), and it is 1 only when `x = 1`. Every other power, like 8 or 64, is called "not a power". In Java it does not even compile, because `long & boolean` is not allowed. **Always write `(x & (x - 1)) == 0`.** Python is the odd one out: there `&` binds tighter than `==`, so it works without brackets, but writing them costs nothing.

**Part 2: the highest 1 bit.** If `x` is not a power, the answer is `2^(h+1)`, where `h` is the index of the highest 1 bit. Every language has a fast way to get `h`:

- **C++:** `__builtin_clzll(x)` counts the leading zeros of a 64-bit `unsigned long long`, so `h = 63 - __builtin_clzll(x)`. It is undefined for `x = 0`, which is fine here because `x ≥ 1`. Note the `ll`: `__builtin_clz` works on 32-bit `unsigned int` and would cut `x` down.
- **Java:** `h = 63 - Long.numberOfLeadingZeros(x)`. (`Integer.numberOfLeadingZeros` is the 32-bit one.)
- **Python:** `h = x.bit_length() - 1`.
- **By hand:** shift `x` right until it is 0 and count the shifts, at most 60 steps.

For `x = 12 = 1100`, `h = 3`. For `x = 1000`, `h = 9` (`2^9 = 512 ≤ 1000 < 1024`). For `x = 10^18`, `h = 59`.

**Wrong turn 3: the shift literal.** Now we build `2^(h+1)` with a shift. `1 << (h + 1)` looks right, but the `1` is a 32-bit `int`:

- In **C++**, `1 << 32` or more is **undefined behaviour**, and `1 << 31` overflows into a negative number.
- In **Java**, an `int` shift count is taken mod 32, so `1 << 32` is `1 << 0 = 1`, and `1 << 33` is 2.

On Example 2, `2^31 + 1` has `h = 31`, and `1 << 32` in Java gives 1 instead of 4294967296. **The literal must be 64-bit: `1LL << (h + 1)` in C++ and `1L << (h + 1)` in Java.** With `h + 1 ≤ 60`, that is always in range.

Let's run Example 1 with the bit method:

- `x = 1`: `1 & 0 = 0`, so `YES`.
- `x = 8`: `8 & 7 = 0`, so `YES`.
- `x = 12`: `12 & 11 = 8`, not 0. `h = 3`, answer `1 << 4 = 16`.
- `x = 5`: `5 & 4 = 4`, not 0. `h = 2`, answer `1 << 3 = 8`.
- `x = 1000`: `1000 & 999 = 992`, not 0. `h = 9`, answer `1 << 10 = 1024`.
- `x = 64`: `64 & 63 = 0`, so `YES`.

Same answers as the walk, with no loop at all.

**Why is it correct?** If `x & (x - 1) == 0`, `x` had only one 1 bit, so `x = 2^k` and `YES` is right. Otherwise `x` has at least 2 ones, the highest at bit `h`, so `2^h < x` (the other ones add something) and `x < 2^(h+1)` (no bit at `h + 1` or above). The powers of two between them do not exist, so the smallest power greater than `x` is `2^(h+1)`.

**C++:**

```cpp
long long x;
cin >> x;
if ((x & (x - 1)) == 0) {
    cout << "YES\n";
} else {
    int h = 63 - __builtin_clzll(x);     // highest 1 bit, x >= 1
    cout << (1LL << (h + 1)) << "\n";   // 1LL: a 64-bit 1
}
```

**Java:**

```java
long x = in.nextLong();
if ((x & (x - 1)) == 0) {
    out.append("YES\n");
} else {
    int h = 63 - Long.numberOfLeadingZeros(x);
    out.append(1L << (h + 1)).append('\n');   // 1L: a 64-bit 1
}
```

## Writing The Solution

Sanity checks first:

- Is `x` read into `long long` / `long`?
- Is the test written `(x & (x - 1)) == 0`, with the outer brackets?
- Is 1 answered `YES`?
- Is the highest bit taken with the 64-bit builtin (`__builtin_clzll`, `Long.numberOfLeadingZeros`)?
- Is the answer built with `1LL << (h + 1)` / `1L << (h + 1)`?
- Is there any `double` or `log2` left in the code? There should not be.

[[code-tabs]]

The Python, C++ and Java programs use `x & (x - 1)` and the highest-bit builtin. The C program uses the careful doubling walk, to show that it is also correct and fast. The JavaScript program uses `BigInt`, because `x` goes past `2^53`, where plain JavaScript numbers stop being exact; it gets the highest bit from the length of the binary string.

## Testing / Reflection

Let's run the code on Example 1 and watch `x & (x - 1)` decide each order.

[[visual:crates-power-dry-run]]

1, 8 and 64 give 0 and print `YES`. 12, 5 and 1000 keep a 1 bit, and their highest bit, one place up, gives 16, 8 and 1024.

**Time complexity:** O(1) per order with the builtins (or at most 60 steps with the walk), so O(q) in all. **Space complexity:** O(1) besides the output.

Interesting observations:

- **`x & (x - 1)` removes the lowest 1 bit.** It is the most useful single bit trick: power-of-two test, popcount by repeated removal, and more.
- **The highest bit alone decides the next power.** All numbers from `2^h + 1` to `2^(h+1) - 1` share the same answer.
- **Floats lie about big integers.** Above `2^53`, a `double` cannot hold every integer, and `log2` cannot see a difference of 1.
- **Operator precedence is part of bit code.** `==` before `&` surprises everyone once.

How we tested it:

- The doubling walk checked every small test.
- Tests with `2^k - 1`, `2^k` and `2^k + 1` for every `k` up to 59 break floating-point `log2`.
- Tests with powers of two other than 1 break the missing brackets.
- Tests with `x` above `2^31` break `1 << (h + 1)` with an `int` 1.
- `x = 10^18` gives the largest output, `2^60`, and `x = 1` the smallest case.

Common mistakes:

- Forgetting that 1 is a power of two.
- `x & (x - 1) == 0` without brackets.
- `log2`, `pow` or `ceil` on `double`.
- `__builtin_clz` (32-bit) instead of `__builtin_clzll`.
- `1 << (h + 1)` instead of `1LL << (h + 1)` / `1L << (h + 1)`.

Interview follow-ups:

- **Can you get the next power without a builtin?** Yes, by "smearing" the bits: `y = x - 1`, then `y |= y >> 1; y |= y >> 2; y |= y >> 4; y |= y >> 8; y |= y >> 16; y |= y >> 32;` and the answer is `y + 1`. After the ORs, every bit below the top 1 is also 1. Starting from `x - 1` makes a power of two map to itself.
- **What if `x` can be up to `2^63 - 1`?** The next power could be `2^63`, which does not fit in a signed `long long`. Use `unsigned long long` in C++, or print it as a special case; in Java, `Long.toUnsignedString`.
- **What is the largest power of two not above `x`?** `1LL << h`, or `Long.highestOneBit(x)` in Java.
- **How many 1 bits does `x` have?** Remove the lowest one with `x & (x - 1)` until `x` is 0 and count, or use `__builtin_popcountll` / `Long.bitCount`.

**Revision card:** power of two ⇔ `(x & (x - 1)) == 0` for `x > 0`; else answer `1LL << (h + 1)` with `h = 63 - __builtin_clzll(x)` (Java `1L << (h + 1)`, `63 - Long.numberOfLeadingZeros(x)`); 1 is `2^0`; no `double`; brackets around `x & (x - 1)`.

**A power of two is a single 1 bit: `x & (x - 1)` removes the lowest 1 and tells you if it was alone, and the next power is one place above the highest 1, built with a 64-bit 1.**
