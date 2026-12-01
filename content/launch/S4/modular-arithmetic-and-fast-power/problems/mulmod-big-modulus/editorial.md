## Problem

**For each question `(a, b, m)` with `0 ≤ a, b < m ≤ 10^18`, print `a · b mod m`. The product `a · b` itself can be close to `10^36` and does not fit in 64 bits.**

```
Input:
2
987654321987654321 11 1000000000000000000
4 2 7

Output:
864197541864197531
1
```

`987654321987654321 · 11 = 10864197541864197531`. That has 20 digits, and the remainder mod `10^18` keeps the last 18: `864197541864197531`. `4 · 2 = 8`, and `8 mod 7 = 1`.

## Understand The Problem

Let's not jump to code. In almost every modular problem so far, the modulus was about `10^9`, and the rule was simple: keep both factors below `10^9`, so their product is below `10^18`, and a 64-bit integer holds it. This problem breaks that rule on purpose. The modulus itself can be `10^18`. Then the factors can be close to `10^18`, and their product close to `10^36`.

How big can a 64-bit integer be?

- **Signed** (`long long` in C++, `long` in Java): up to `2^63 - 1`, about `9.22 · 10^18`.
- **Unsigned** (`unsigned long long`): up to `2^64 - 1`, about `1.8 · 10^19`.

`10^36` is about `10^17` times larger than either. So **`a * b % m` in 64 bits is not a small risk here; it is wrong on most inputs.** The multiplication overflows before the `%` ever runs.

What happens on overflow? In Java, a `long` product keeps only its lowest 64 bits: it wraps around mod `2^64`, and the result can even be negative. In C++, signed overflow is undefined behaviour: the compiler may assume it never happens, and anything can come out. Unsigned overflow in C++ is defined (it wraps mod `2^64`), so the program runs quietly and prints the remainder of the wrong number.

So the task is really: **find `a · b mod m` without ever holding `a · b` in a 64-bit variable.**

Details that decide the output:

- **`a` and `b` are already below `m`.** We do not need to reduce them first. Each one fits in 64 bits.
- **`m` can be 1.** Then `a = b = 0` and the answer is 0.
- **The answer is below `m`,** so it fits in 64 bits again. Only the middle step is too big.

The shape of the solution, before we know it:

```
read q -> for each question: r = a * b mod m without overflow -> print r
```

> **Note:** Before you write `x * y % m`, ask how big `x` and `y` can be. If both are below `10^9`, the product fits in 64 bits. If either can reach about `3 · 10^9` or more, check the product bound again. Here both can be `10^18`, so the plain product is out.

### Questions about the input

- How many questions? **From 1 to 10^4.**
- How big is `m`? **From 1 to 10^18.**
- How big are `a` and `b`? **From 0 to `m - 1`.**
- Do `a`, `b`, `m` fit in 64 bits? **Yes,** all 3 do.
- Does `a · b` fit in 64 bits? **No,** it can be about `10^36`.

### Questions about the output

- Is there always an answer? **Yes,** 1 line per question.
- How big is the answer? **From 0 to `m - 1`,** so it fits in 64 bits.

Short questions, but they show exactly where the danger is: not in the input, not in the output, only in the product.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

**Example 1:** `4 2 7` → `1`.

**Why this example?** It is tiny, so we can see every step of any method on paper. `4 · 2 = 8 = 7 + 1`.

**Example 2:** `987654321987654321 11 1000000000000000000` → `864197541864197531`.

**Why this example?** The product `10864197541864197531` is more than `9.22 · 10^18`, so it overflows a signed 64-bit integer, but it is less than `1.8 · 10^19`, so it fits in an unsigned one. It shows that even a small `b` can break the signed product.

**Example 3:** `999999999999999999 999999999999999998 1000000000000000000` → `2`.

**Why this example?** Both factors are close to `10^18`, and the product is close to `10^36`: it breaks every 64-bit type. There is also a nice way to check the answer by hand: `a = m - 1` and `b = m - 2`, so `a ≡ -1` and `b ≡ -2 (mod m)`, and `a · b ≡ (-1) · (-2) = 2`.

Let's start from index 0 on Example 1 and think about what multiplication is. `4 · 2` means adding 4 twice:

- `r = 0`
- `r = 0 + 4 = 4`
- `r = 4 + 4 = 8 → 8 mod 7 = 1`

So `a · b mod m` is `a` added `b` times, taking `% m` after each addition. Can an addition overflow? `r` is below `m` and `a` is below `m`, so `r + a` is below `2m ≤ 2 · 10^18`, which fits in a signed 64-bit integer. **Additions are safe where multiplications are not.** That is the first insight.

Observations:

- **The danger is only in the product.** Inputs and output all fit in 64 bits.
- **A sum of 2 values below `m` is below `2 · 10^18`,** safe in signed 64 bits.
- **Multiplication is repeated addition,** so we can build `a · b` from additions only.
- **But `b` can be close to `10^18`,** so adding `a` that many times is far too slow.

### Brute force

Add `a`, `b` times:

```
r = 0
repeat b times:
    r = (r + a) % m
print r
```

It is correct, and it never overflows: every sum is below `2m`. But it does `b` additions per question. For `b` near `10^18` that is `10^18` steps for 1 question, about 30 years at `10^9` steps a second. There are `10^4` questions. The brute force is only good for small `b`. Our real brute, used to check the tests, is even simpler: Python integers have no size limit, so `a * b % m` in Python is exact.

### Optimal

There are 2 good ways, and both are worth knowing.

**Way 1: a wider type (C and C++).** GCC and Clang give C and C++ a 128-bit integer, `__int128`. Signed, it holds up to `2^127 - 1`, about `1.7 · 10^38`; unsigned, about `3.4 · 10^38`. Our product is below `10^36`, so it fits with room to spare:

```
r = (long long)((__int128)a * b % m)
```

The cast `(__int128)a` makes the multiplication happen in 128 bits. Without the cast, `a * b` would be computed in 64 bits first and overflow before the conversion. The remainder is below `m ≤ 10^18`, so casting it back to `long long` is safe. 1 step per question. There is no `__int128` in Java, Python does not need it, and in JavaScript we use `BigInt`.

**Way 2: double-and-add (any language).** This is fast power with additions instead of multiplications. Fast power builds `a^b` from squares `a, a^2, a^4, ...`; here we build `a · b` from doublings `a, 2a, 4a, 8a, ...`, and add the ones where `b` has a 1 bit.

`11` is `1011` in binary, so `11 = 8 + 2 + 1` and `a · 11 = 8a + 2a + a`.

```
result = 0
x = a              // x holds a, 2a, 4a, 8a, ... (mod m)
y = b
while y > 0:
    if y is odd: result = (result + x) % m     // this bit of b is 1: add this copy
    x = (x + x) % m                            // next doubling
    y = y / 2                                   // drop the lowest bit
```

Let's walk Example 1, `4 · 2 mod 7`. `2` is `10` in binary.

- `y = 2`, even: `result` stays 0. `x = 4 + 4 = 8 → 1`, `y = 1`.
- `y = 1`, odd: `result = 0 + 1 = 1`. `x = 1 + 1 = 2`, `y = 0`.

The answer is 1. The `x = 1` here means `2 · 4 = 8 ≡ 1 (mod 7)`.

Now Example 2, `a = 987654321987654321`, `b = 11 = 1011`, `m = 10^18`:

- `y = 11`, odd: `result = 987654321987654321`. `x = 2a = 1975308643975308642 → 975308643975308642`, `y = 5`.
- `y = 5`, odd: `result = 987654321987654321 + 975308643975308642 = 1962962965962962963 → 962962965962962963`. `x = 950617287950617284`, `y = 2`.
- `y = 2`, even: `result` stays. `x = 901234575901234568`, `y = 1`.
- `y = 1`, odd: `result = 962962965962962963 + 901234575901234568 = 1864197541864197531 → 864197541864197531`. `x` doubles again, `y = 0`.

The answer is `864197541864197531`, the same as the last 18 digits of the full product. The largest number we ever held was `1975308643975308642`, below `2 · 10^18`.

Example 3 is too long to walk bit by bit (`b` has 60 bits), but it is a good check of a finished program. We know the answer must be 2, because `a ≡ -1` and `b ≡ -2`. If your program prints anything else, the product overflowed somewhere. The same trick gives many test cases for free: pick `a = m - x` and `b = m - y` with small `x` and `y`, and the answer is simply `x · y mod m`. Our `neg` tests are built exactly this way. It is a habit worth keeping: **when you cannot check a big case by hand, find an input whose answer you know for another reason.**

**Why is it correct?** At the start of each round, `result + x · y ≡ a · b (mod m)`. At the start it is `0 + a · b`. If `y` is odd, moving 1 copy of `x` into `result`, then doubling `x` and halving `y`, keeps the sum the same; if `y` is even, doubling `x` and halving `y` keeps it too. At `y = 0`, `result ≡ a · b`.

**Why can nothing overflow?** `result` and `x` are always remainders mod `m`, so both are below `m ≤ 10^18`. Each sum `result + x` or `x + x` is below `2 · 10^18`, and signed 64-bit goes up to about `9.22 · 10^18`. Then `% m` brings it back below `m`. There is never a product of 2 big numbers.

**How fast is it?** Each round halves `y`, so about 60 rounds for `b < 10^18`, with 2 additions and 2 remainders each. For `10^4` questions that is about `6 · 10^5` rounds.

Now the tempting wrong turns.

The first: "`unsigned long long` goes up to `1.8 · 10^19`, that should be enough." It is enough for Example 2. **But this gives the wrong answer!** On Example 3 the product is about `10^36`, and the unsigned type wraps it mod `2^64`. Since unsigned overflow is defined, nothing crashes, and the program prints a wrong number with full confidence. The lesson: doubling the range of a type does not help when the value is `10^17` times too big; **compare the bound of the value with the bound of the type** before choosing.

The second: "a `double` goes up to `10^308`, so it cannot overflow." True, but a `double` keeps only 53 bits of precision, about 16 significant digits. A product near `10^36` is rounded to its first 16 digits, and the last 20 digits, exactly the ones the remainder depends on, are lost. In JavaScript the same happens with plain `Number`. The lesson: floating point is for measurements, not for exact remainders.

The third: computing `(a % m) * (b % m) % m`. That is the usual "reduce first" advice, and it is right in general, but here `a` and `b` are already below `m`, so it changes nothing. Reducing helps only when the reduced values are small enough; with `m = 10^18` they are not.

> **Note:** In Java there is also `Math.multiplyHigh(a, b)` (Java 9 and later), which returns the top 64 bits of the 128-bit product. Combining it with the low 64 bits into a remainder is possible but fiddly, and easy to get wrong. Double-and-add is short, works in every language, and is what we use in the Java reference.

**C++: double-and-add with `long long`.**

```cpp
long long result = 0, x = a, y = b;
while (y > 0) {
    if (y % 2 == 1) result = (result + x) % m;
    x = (x + x) % m;
    y /= 2;
}
cout << result << "\n";
```

In C++ you may also write `(long long)((__int128)a * b % m)`. Our C reference does that with `unsigned __int128`.

**Java: the same with `long`.**

```java
long result = 0, x = a, y = b;
while (y > 0) {
    if (y % 2 == 1) result = (result + x) % m;
    x = (x + x) % m;
    y /= 2;
}
out.append(result).append('\n');
```

`a`, `b` and `m` are read with `in.nextLong()`, since they go up to `10^18`.

## Writing The Solution

Sanity checks before the code:

- Is there any `a * b` computed in 64 bits? There must not be.
- In the doubling loop, are both `result` and `x` always below `m`?
- Is every sum below `2 · 10^18`?
- With `__int128`, is the cast on a factor, before the multiplication?
- Does `m = 1` give 0?

[[code-tabs]]

The Python, C++ and Java programs use double-and-add, so the dry run below matches all 3 line by line. The C program uses `unsigned __int128` for the product, the 1-step way. The JavaScript program uses `BigInt`, which has no size limit, so `a * b % m` is exact there. Python could also simply write `a * b % m`, because Python integers have no size limit; we keep the loop so the idea is visible in every language.

## Testing / Reflection

Let's run the code on Example 1 and watch `x` double while `result` collects the copies it needs.

[[visual:seal-dry-run]]

For the first sack, `x` runs through `a, 2a, 4a, 8a` mod `10^18`, and the result adds 3 of them, at the 1 bits of `1011`. For the second, `x` becomes `8 mod 7 = 1`, and the result adds it once.

**Time complexity:** O(log b) per question with double-and-add, about 60 rounds, so O(q · log b) in total. With `__int128` it is O(1) per question. The brute force is O(b), up to `10^18` per question.

**Space complexity:** O(1) per question.

Interesting observations:

- **The overflow is in the middle step only.** Inputs and outputs fit; the product does not.
- **Additions are safer than multiplications.** A sum of 2 values below `m` is below `2m`; a product can be `m^2`.
- **Double-and-add is fast power for multiplication.** Squares become doublings, and products become sums.
- **A wider type is the shortest fix,** but only where it exists, and only with the cast in the right place.
- **Floating point loses exactly the digits a remainder needs.**

How we tested it:

- Python's exact integers checked every test.
- Tests with both factors near `10^18` break every 64-bit product, signed and unsigned.
- Tests with products just above `2^63` break the signed product but not the unsigned one, and tests above `2^64` break both.
- Tests with products of about 30 digits break the `double` version.
- Tests with `m = 1`, `a = 0`, and `a · b` exactly a multiple of `m` check the 0 answers.
- Tests with `b` near `10^18` make repeated addition run out of time.

Common mistakes:

- Writing `a * b % m` in 64 bits.
- Switching to unsigned and thinking the range is enough.
- Using `double` or `long double` for the product.
- Writing `(__int128)(a * b)`, which casts after the overflow.
- Adding `a` b times.

Related problems in this chapter: `last-digits-of-power` (fast power where the modulus is at most `10^9`, so plain products are safe), `mod-ledger-ops` (keeping a running value mod `1000000007`), `power-tower-mod-prime` (exponents reduced mod `M - 1`), and `vowel-passwords-count` (2 powers and a subtraction mod `1000000007`).

Interview follow-ups:

- **How do you compute `a^b mod m` with `m` up to `10^18`?** Use fast power, but replace every `x * y % m` inside it with this safe multiply. With double-and-add inside fast power, the cost is about `60 · 60` steps per power. That is the building block of primality tests for 64-bit numbers, which come in a later stage.
- **Can double-and-add be done with subtraction instead of `%`?** Yes: since `result + x < 2m`, one `if (result >= m) result -= m` is enough, and it is faster than a division.
- **What if `a` and `b` are not below `m`?** Reduce them first with `a % m` and `b % m`. They are then below `m` and the same method works.
- **Is there a trick with `long double`?** Some programmers estimate the quotient `a · b / m` in `long double`, then fix the remainder with 64-bit arithmetic that is allowed to wrap. It can work, but it depends on the platform's `long double` having 64 bits of precision, and the details are easy to get wrong. In an interview, explain double-and-add or `__int128` first.
- **What if `m` could be up to `9 · 10^18`?** Then `result + x` could pass the signed limit. Use unsigned 64-bit sums, or the subtraction form `if (result >= m - x) result -= m - x; else result += x;`, which never goes above `m`.

**Revision card:** the product of 2 values below `10^18` can be `10^36`, past every 64-bit type; use `(__int128)a * b % m` in C and C++, or double-and-add: add `x` when the bit of `b` is 1, double `x`, halve `b`; every sum stays below `2 · 10^18`.

**When the modulus is large, the product is the enemy: either make room for it with a wider type, or never form it at all and build it from safe additions.**
