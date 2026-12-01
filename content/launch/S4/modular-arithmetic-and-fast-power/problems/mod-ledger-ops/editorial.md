## Problem

**A calculator starts at 0 and gets `q` presses: `+ x`, `- x` or `* x`, with `0 ≤ x ≤ 10^18`. After every press, print the remainder of the true value when divided by `1000000007`, as a number from 0 to `1000000006`.**

```
Input:
6
+ 5
* 3
- 20
* 1000000000000000000
+ 7
- 1000000007

Output:
5
15
1000000002
999999762
999999769
999999769
```

The true value goes 5, 15, -5, then -5 · 10^18, then 7 more, then 1000000007 less. We never print the true value. We print only its remainder, and a remainder is never negative: -5 shows as `1000000002`, because `-5 - 1000000002 = -1000000007` is a multiple of 1000000007.

## Understand The Problem

Let's slow down and be exact about what the screen shows, because the whole problem is in that one word: **remainder**.

For a true value `V` and the modulus `M = 1000000007`, the remainder is the one number `R` with `0 ≤ R ≤ M - 1` such that `V - R` is a multiple of `M`. For `V = 15` that is 15. For `V = 1000000010` it is 3. For `V = -1` it is `1000000006`, because `-1 - 1000000006 = -1000000007`. For `V = -1000000007` it is 0. So the screen always shows a number in **0..1000000006**, even when the true value is negative.

Now the details that decide the output:

- **The calculator starts at 0.** Before the first press the true value is 0.
- **Every press prints 1 line.** So there are exactly `q` lines.
- **`x` can be 0.** `* 0` sends the value to 0, and `+ 0` and `- 0` change nothing.
- **`x` can be as big as 10^18.** That is bigger than `M` by a factor of about 10^9.
- **The true value is not small.** After 10 presses of `* 10^18` it has about 180 digits. After `- x` it can be negative.

The shape of the solution, before we know it:

```
v = 0 -> for each press: reduce x -> update v with + - or * -> keep v in 0..M-1 -> print v
```

### Questions about the input

- How many presses? **From 1 to 4 · 10^4.**
- How big is `x`? **From 0 to 10^18.** It fits in a 64-bit integer (`long long` in C++, `long` in Java; the limit is about 9.2 · 10^18). It does not fit in a 32-bit `int`.
- Which characters can `op` be? **Only `+`, `-` and `*`.**

### Questions about the output

- Can a line be negative? **Never.** The remainder is always from 0 to 1000000006.
- Can a line be 1000000007? **Never.** A multiple of 1000000007 shows as 0.
- Is the answer unique? **Yes.** For every true value there is exactly 1 remainder in the range.

Short questions, but each one changes the code: the 64-bit type, the reduction of `x`, and the `+ M` that keeps a line non-negative.

> **Note:** "Print the answer modulo 1000000007" always means this non-negative remainder. A judge compares your output as text, so -1 and 1000000006 are different answers, even though they differ by a multiple of `M`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `+ 5, * 3, - 20, * 10^18, + 7, - 1000000007` → `5, 15, 1000000002, 999999762, 999999769, 999999769`.

**Why this example?** It has all 3 kinds of press, a value that goes below 0, an `x` of 10^18 that must be reduced, and an `x` equal to `M`, which reduces to 0 and changes nothing. It is the full set of traps in 6 lines.

**Example 2:** `- 1, * 2, + 3` → `1000000006, 1000000005, 1`.

**Why this example?** It is tiny and goes negative on the very first press. A program that forgets to fix negative remainders prints -1 here, and it fails at once.

**Example 3:** `+ 1000000006, * 1000000006, * 0, - 0` → `1000000006, 1, 0, 0`.

**Why this example?** `1000000006` is the largest remainder, and it behaves like -1: `(-1) · (-1) = 1`. Then `* 0` and `- 0` check the 0 cases.

Let's start from index 0 on Example 1 and follow the true value and the screen side by side:

- Press 1, `+ 5`: true value 5. Screen 5.
- Press 2, `* 3`: true value 15. Screen 15.
- Press 3, `- 20`: true value -5. The remainder of -5 is `-5 + 1000000007 = 1000000002`.
- Press 4, `* 10^18`: true value `-5 · 10^18`, a 19-digit negative number. What is its remainder? We will find a shortcut below. It is 999999762.
- Press 5, `+ 7`: screen 999999769.
- Press 6, `- 1000000007`: subtracting `M` itself does not change a remainder. Screen 999999769.

Observations:

- **The true value grows without limit.** Every `* x` can add 18 digits. No built-in integer of C++ or Java can hold it.
- **But we never need it.** We only need its remainder.
- **The remainder of a result depends only on the remainders of its parts.** This is the key fact of the chapter, and we check it next.
- **Negative values must be shifted up** into 0..M - 1 before printing.

### Brute force

The plain way keeps the exact true value and takes the remainder only to print. In Python that works, because Python integers have no size limit:

```
true_value = 0
for each press (op, x):
    if op is +: true_value = true_value + x
    if op is -: true_value = true_value - x
    if op is *: true_value = true_value * x
    print true_value mod M   (as a number in 0..M-1)
```

This is clearly correct: it follows the definition word for word. Our `brute.py` does exactly this.

Why is it not the answer? First, in C++ and Java there is no integer big enough. Second, even in Python it is slow. If half of the 4 · 10^4 presses are `* x` with 19-digit `x`, the true value ends with about `2 · 10^4 · 18 = 3.6 · 10^5` digits. Every later step works on a number that long, and taking its remainder costs time in its length too. The total is around `4 · 10^4 · 3.6 · 10^5 / 2`, roughly **7 · 10^9 digit operations**, far beyond 3 seconds.

### Optimal

The fix is one rule of arithmetic. For any whole numbers `a` and `b`:

```
(a + b) mod M = ((a mod M) + (b mod M)) mod M
(a - b) mod M = ((a mod M) - (b mod M)) mod M
(a * b) mod M = ((a mod M) * (b mod M)) mod M
```

Why does it hold? Write `a = A + kM` and `b = B + jM`, where `A` and `B` are the remainders. Then `a + b = (A + B) + (k + j)M`, which differs from `A + B` by a multiple of `M`, so it has the same remainder. For the product, `a · b = A·B + (A·j + B·k + k·j·M)·M`: again `A·B` plus a multiple of `M`. The extra parts are multiples of `M`, and multiples of `M` vanish in a remainder.

So we keep **only `v`, the remainder of the true value**, always in `0..M - 1`. For each press:

1. **Reduce `x` first:** `r = x % M`. Now `0 ≤ r ≤ M - 1`.
2. **`+`:** `v = (v + r) % M`. The sum is below `2M`, about 2 · 10^9, safe in 64 bits.
3. **`-`:** `v = (v - r + M) % M`. Here `v - r` lies between `-(M - 1)` and `M - 1`. Adding `M` lifts it to between 1 and `2M - 1`, never negative, so `%` gives the right remainder.
4. **`*`:** `v = v * r % M`. Both factors are at most `M - 1 = 1000000006`, so the product is at most about `1.000000012 · 10^18`, below the 64-bit limit of about `9.2 · 10^18`. **This is why we reduce `x` first:** `v · x` could be `10^9 · 10^18 = 10^27`, far beyond 64 bits.

Let's walk Example 1 again, now with only remainders:

- `+ 5`: `r = 5`, `v = 5`.
- `* 3`: `r = 3`, `v = 15`.
- `- 20`: `r = 20`, `v = (15 - 20 + 1000000007) % M = 1000000002`.
- `* 10^18`: what is `10^18 % 1000000007`? Note that `10^9 = M - 7`, so `10^9` leaves -7. Then `10^18 = 10^9 · 10^9` leaves `(-7) · (-7) = 49`. So `r = 49`. Now `v = 1000000002 · 49 % M`. Since 1000000002 is `-5` in disguise, the product is `-245` in disguise, which is `1000000007 - 245 = 999999762`. That matches.
- `+ 7`: `r = 7`, `v = 999999769`.
- `- 1000000007`: `r = 0`, `v = (999999769 - 0 + M) % M = 999999769`.

Every number we touched was below about 5 · 10^10. The true value had 19 digits, and we never wrote it down.

Example 3 is a good second check, because it lives at the top of the range:

- `+ 1000000006`: `r = 1000000006`, `v = 1000000006`. That is the largest remainder, and it stands for -1.
- `* 1000000006`: `v · r = 1000000006 · 1000000006`, about 1.000000012 · 10^18. It still fits in 64 bits, and it is the largest product this program can ever make. Its remainder is 1, because `(-1) · (-1) = 1`.
- `* 0`: `r = 0`, so `v = 0`.
- `- 0`: `v = (0 - 0 + 1000000007) % M = 0`. The `+ M` made the number 1000000007, and the `%` brought it back to 0, not to 1000000007.

So the worst case for the product is exactly `(M - 1) · (M - 1)`, and it is safe. The worst case for the sum is `(M - 1) + (M - 1)`, 2000000012. That is just under the `int` limit 2147483647, so even 1 more addition before the `%` would pass it. The product needs 64 bits for sure, and the sum has almost no room in 32 bits. That is why we keep `v`, `r` and `MOD` all in a 64-bit type, even though `v` is always below `M`.

**Why is it correct?** By the rule above, after each press `v` equals the remainder of the true value: it starts as 0, the remainder of 0, and each update applies the same operation to the remainders, then takes the remainder again. The `+ M` in the subtraction adds a multiple of `M`, which does not change the remainder, but it makes the number non-negative so that `%` returns a value in `0..M - 1`.

Now the tempting wrong turns.

The first is **`(v - r) % M`**. In Python this is fine, because Python's `%` always returns a value with the sign of `M`. In C++, Java, C and JavaScript, `%` keeps the sign of the left side: `-5 % 1000000007` is `-5`. Example 2 shows it at once: the program prints `-1`. **But this gives the wrong answer!** The lesson: in C-like languages, after a subtraction add `M` before the `%`. In Java, `Math.floorMod(v - r, M)` also does it.

The second wrong turn is **multiplying by `x` itself**. It looks harmless, since `x` "fits in a `long`". But `v` can be close to 10^9 and `x` close to 10^18, and their product, about 10^27, does not fit. In Java the product silently wraps around modulo 2^64 and gives a wrong number, even a negative one. In C++ signed overflow is undefined behaviour, which is worse. On Example 1, press 4 multiplies 1000000002 by 10^18 and breaks. The lesson: **reduce every input below `M` before multiplying**, so both factors are below 10^9 + 7.

The third wrong turn is writing the modulus as **`1e9 + 7`**. In C++ and Python that is a floating-point number, a `double`. A `double` keeps only about 16 significant digits. The product of 2 remainders has up to 19 digits, so its last digits are rounded away before the `%`, and the remainder is wrong. The lesson: write `1000000007` as an integer literal, `const long long MOD = 1000000007;`.

> **Note:** Before you multiply 2 numbers, ask "how big can each be?" If both are below `M ≈ 10^9`, the product is below 10^18 and fits in 64 bits. If 1 of them can be 10^18, reduce it first. This one question prevents most overflow bugs in this chapter.

**C++: reduce, then update, with `long long`.**

```cpp
const long long MOD = 1000000007;
long long v = 0;
for (int i = 0; i < q; i++) {
    string op;
    long long x;
    cin >> op >> x;
    long long r = x % MOD;
    if (op == "+") v = (v + r) % MOD;
    else if (op == "-") v = (v - r + MOD) % MOD;
    else v = v * r % MOD;
    cout << v << "\n";
}
```

**Java: the same with `long`.**

```java
final long MOD = 1000000007L;
long v = 0;
for (int i = 0; i < q; i++) {
    String op = in.next();
    long x = in.nextLong();
    long r = x % MOD;
    if (op.equals("+")) v = (v + r) % MOD;
    else if (op.equals("-")) v = (v - r + MOD) % MOD;
    else v = v * r % MOD;
    out.append(v).append('\n');
}
```

In Java, compare strings with `equals`, not `==`. And `1000000007L` with the `L` makes the constant a `long`, so `v * r` is worked out in 64 bits.

## Writing The Solution

If the rule is clear, this part is short. Sanity checks first:

- Is the modulus the integer `1000000007`, not `1e9 + 7`?
- Is `x` read into a 64-bit variable?
- Is `x` reduced with `% MOD` before it is used?
- Does the subtraction add `MOD` before the `%`?
- Is every product made of 2 numbers below `MOD`?
- Is a line printed after every press, not only at the end?

[[code-tabs]]

All 5 programs keep only `v`, reduce `x` first, and update `v` with 1 of the 3 formulas. C++, Java and C use 64-bit integers and build the output in 1 buffer or print line by line. JavaScript numbers are exact only up to 2^53, about 9 · 10^15, so `x = 10^18` and a product of 2 remainders do not fit; the JavaScript program uses `BigInt` for them. Python's integers have no limit, but we still reduce at every step, which keeps the numbers short and the program fast.

## Testing / Reflection

Let's run the code on Example 1 and watch each press: reduce `x`, then update the screen.

[[visual:ledger-dry-run]]

The screen goes 5, 15, 1000000002, 999999762, 999999769, 999999769. The 10^18 became 49 before it touched `v`, and the subtraction never left a negative number.

**Time complexity:** O(q). Each press is a constant number of 64-bit operations. For `q = 4 · 10^4` that is a few hundred thousand operations, against billions of digit operations for the exact big number.

**Space complexity:** O(1) besides the output: only `v`, `x` and `r`.

Interesting observations:

- **Remainders follow sums, differences and products.** You may take the remainder at any step and the final remainder does not change.
- **Reduce before you multiply.** 2 numbers below 10^9 + 7 multiply to less than 10^18 + small, which fits in 64 bits.
- **`%` on a negative number is language-dependent.** C, C++, Java and JavaScript keep the sign; Python does not. `+ M` works everywhere.
- **`10^9 ≡ -7` modulo 1000000007.** That is why 10^18 leaves 49. Tricks like this let you check a remainder by hand.
- **Division is missing on purpose.** There is no `/ x` press, because a remainder does not follow division the same way. That needs the modular inverse, later in this chapter.

How we tested it:

- The brute force, with the exact Python integer, checked every small test.
- Tests with many `- x` presses, and tests that start with `- 1`, catch a negative line.
- Tests where `x` is close to 10^18 after `v` is already large catch a product made without reducing `x`.
- Random tests with large remainders catch a floating-point modulus.
- Tests with `x` equal to `M`, `2M`, `M - 1` and multiples of `M` check the reduction itself.
- Tests that return to exactly 0 check that 0 is printed, not `M`.
- The largest tests have `4 · 10^4` presses with 19-digit `x`, close to the input size cap.

Common mistakes:

- `(v - r) % M` in C++ or Java, printing a negative number.
- `v * x` with an unreduced `x`, overflowing 64 bits.
- Writing the modulus as `1e9 + 7`.
- Storing `x` in an `int`, which cannot hold 10^18.
- Printing `v` only once, after all presses.
- In Java, comparing `op == "+"` with `==`, which compares objects, not text.

Related problems in this chapter: `sum-of-squares-mod` (a formula with a division by 6, done with the modular inverse), `power-with-digit-exponent` (a power whose exponent is a very long string of digits), and `vowel-passwords-count` (a subtraction of 2 powers, kept non-negative with the same `+ M`).

Interview follow-ups:

- **What if there is also a `/ x` press?** For a prime `M` and `x` not a multiple of `M`, divide by multiplying with the inverse `x^(M - 2) mod M`, by Fermat's little theorem. If `x` is a multiple of `M`, the division is not defined modulo `M`.
- **What if the modulus can be up to 10^18?** Then 2 remainders can multiply to 10^36. Use `__int128` in C++, or a doubling multiply in Java. That is `mulmod-big-modulus` in this chapter.
- **What if `x` is given as a string of 10^5 digits?** Reduce it digit by digit: `r = (r · 10 + d) % M`. Each step stays below 10^10.
- **What if the presses come with an "undo"?** Keep a stack of the values of `v` before each press, and pop it on undo.
- **What if you must answer the value after press `i` for many `i`, out of order?** Store `v` after every press in an array; each answer is 1 lookup.

**Revision card:** `M = 1000000007` as an integer; `r = x % M` first; `(v + r) % M`, `(v - r + M) % M`, `v * r % M`; both factors below `M`, so the product fits in 64 bits; O(q).

**You never need the giant true value: reduce every input first, take the remainder at every step, and add `M` after a subtraction so the answer is never negative.**
