## Problem

**For each question `(a, b, k)` with `a, b ≤ 10^18` and `1 ≤ k ≤ 9`, print the last `k` digits of `a^b` as exactly `k` digits, leading zeros included. Here `0^0 = 1`.**

```
Input:
2
3 13 2
5 0 3

Output:
23
001
```

`3^13 = 1594323`, and its last 2 digits are `23`. `5^0 = 1`, and the slate must show 3 digits, so it shows `001`.

## Understand The Problem

Let's not jump to code. The task sounds like "compute a power", but `a^b` itself is out of reach: `2^(10^18)` has about `3 · 10^17` digits, more than all the memory of every computer in Sonepur. So first we must find out what we really need to compute.

**The last `k` digits of a number are its remainder mod `10^k`.** Take `1594323`. Dividing by `100` leaves `1594323 = 15943 · 100 + 23`. The quotient is everything except the last 2 digits, and the remainder is exactly the last 2 digits. This holds for any `k`: the remainder of `x` divided by `10^k` is the number formed by the last `k` digits of `x`.

So the task is: **compute `a^b mod 10^k`, then write it with exactly `k` digits.** We never need the full power.

Now the details that decide the output:

- **Leading zeros are printed.** `2^10 = 1024` with `k = 6` is `001024`. The remainder `1024` is a number; the slate shows a string of 6 characters. A plain `print(r)` drops the zeros.
- **The remainder can be 0.** `10^3 = 1000` with `k = 2` ends in `00`. We print `00`, not `0`.
- **`b = 0` gives 1.** `a^0 = 1` for every `a`, and the statement says this also holds for `a = 0`. So `0 0 1` prints `1`, and `1000000000000000000 0 9` prints `000000001`.
- **`a` can be as large as `10^18`.** That fits in a signed 64-bit integer (the largest is about `9.22 · 10^18`), but multiplying 2 such numbers does not.
- **`b` can be as large as `10^18`.** We cannot multiply `b` times.

The shape of the solution, before we know it:

```
read q -> for each question: m = 10^k, r = a^b mod m (fast) -> print r with k digits
```

> **Note:** When a problem asks for "the last digits" of something huge, translate it into a remainder first: last `k` digits = value mod `10^k`. The rules of modular arithmetic then let you take the remainder after every multiplication, and the numbers stay small.

### Questions about the input

- How many questions? **From 1 to 10^4.**
- How big is `a`? **From 0 to 10^18.** It fits in `long long` / `long`, but a product of 2 such values does not.
- How big is `b`? **From 0 to 10^18.** It can be 0.
- How big is `k`? **From 1 to 9,** so the modulus `m = 10^k` is at most `10^9`.
- Is `0^0` defined? **Yes, it is 1 here.**

### Questions about the output

- Is there always an answer? **Yes,** every question has 1 line.
- How long is each line? **Exactly `k` characters,** all digits.
- Can a line be all zeros? **Yes,** when `10^k` divides `a^b`, like `10^9` with `k = 9`.

Short questions, and every answer touches the code: the 64-bit type, the reduction of `a`, the fast loop, the starting value 1 and the padding.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

**Example 1:** `3 13 2` → `23`, and `5 0 3` → `001`.

**Why this example?** `3^13` is small enough to check on paper (`1594323`), and 13 is `1101` in binary, so it shows both kinds of steps of the fast method. The second question has `b = 0`, where the loop does nothing, and its answer needs 2 leading zeros.

**Example 2:** `999999999999999999 3 5` → `99999`.

**Why this example?** `a` has 18 digits, so `a^3` has 54, far beyond 64 bits. But only the last 5 digits of `a` matter: `a mod 10^5 = 99999`. And `99999 ≡ -1 (mod 10^5)`, so `99999^3 ≡ -1`, which is `99999` again. The example shows that we must reduce `a` before anything else.

**Example 3:** `10 4 4` → `0000`, and `10 3 4` → `1000`.

**Why this example?** `10^4 = 10000` ends in 4 zeros, so the answer is all zeros. `10^3 = 1000` has exactly 4 digits, so no padding is needed. Next to each other, they show that the length of the output depends on `k` only, never on the size of the remainder.

Let's start from index 0 on Example 1 and do it the plain way: multiply by 3, 13 times, keeping only the last 2 digits after each step.

- `1 · 3 = 3`
- `3 · 3 = 9`
- `9 · 3 = 27`
- `27 · 3 = 81`
- `81 · 3 = 243 → 43`
- `43 · 3 = 129 → 29`
- `29 · 3 = 87`
- `87 · 3 = 261 → 61`
- `61 · 3 = 183 → 83`
- `83 · 3 = 249 → 49`
- `49 · 3 = 147 → 47`
- `47 · 3 = 141 → 41`
- `41 · 3 = 123 → 23`

We get `23`, the same as the last 2 digits of `1594323`. Why is it safe to drop the front digits after each step? Because `(x · y) mod m = ((x mod m) · (y mod m)) mod m`. The digits we drop are a multiple of `m`, and a multiple of `m` times anything is still a multiple of `m`, so it never changes the last `k` digits.

Observations:

- **Only `a mod 10^k` matters.** The front digits of `a` never reach the last `k` digits of any power.
- **We can take the remainder after every multiplication.** The values then stay below `m ≤ 10^9`.
- **A product of 2 values below `10^9` is below `10^18`,** which fits in 64 bits (the limit is about `9.22 · 10^18`).
- **The plain loop does `b` multiplications,** and `b` can be `10^18`.

### Brute force

The plain method in code:

```
m = 10^k
r = 1 % m
repeat b times:
    r = r * (a % m) % m
print r with k digits
```

It is clearly correct: each step multiplies by `a` once, and taking the remainder never changes the last `k` digits.

How slow is it? It does `b` multiplications per question. With `b = 10^18` that is `10^18` steps for 1 question. A computer does about `10^9` simple steps a second, so 1 question would take about 30 years. And there are up to `10^4` questions. The brute force is fine for `b` up to a few thousand, and useless beyond.

### Optimal

We need a way to reach the exponent `b` in far fewer steps. The key is **squaring**. If we know `a^4`, then `a^8 = a^4 · a^4` is 1 multiplication, not 4. Squaring doubles the exponent each time, so after 60 squarings we have `a^(2^60)`, and `2^60` is more than `10^18`.

Every `b` is a sum of powers of 2: its binary digits. `13 = 8 + 4 + 1`, which is `1101` in binary. So

```
3^13 = 3^8 · 3^4 · 3^1
```

The method, called **binary exponentiation** or fast power, walks through the bits of `b` from the lowest:

```
base = a % m          // base holds a^1, then a^2, a^4, a^8, ...
result = 1 % m
e = b
while e > 0:
    if e is odd: result = result * base % m     // this bit is 1: take this power
    base = base * base % m                      // next power of 2
    e = e / 2                                    // drop the lowest bit
```

Let's walk Example 1, `3^13` with `m = 100`:

- `e = 13`, odd: `result = 1 · 3 = 3`. Then `base = 3 · 3 = 9`, `e = 6`.
- `e = 6`, even: `result` stays 3. `base = 9 · 9 = 81`, `e = 3`.
- `e = 3`, odd: `result = 3 · 81 = 243 → 43`. `base = 81 · 81 = 6561 → 61`, `e = 1`.
- `e = 1`, odd: `result = 43 · 61 = 2623 → 23`. `base = 61 · 61 = 3721 → 21`, `e = 0`.

The loop stops with `result = 23`, the same as the 13 plain steps, after only 4 rounds. The bases `3, 9, 81, 61` are `3^1, 3^2, 3^4, 3^8` mod 100, and the result took the ones where the bit of 13 is 1: `3^1 · 3^4 · 3^8 = 3^13`.

For the second question, `5 0 3`: `m = 1000`, `result = 1`, and `e = 0`, so the loop never runs. We print `1` with 3 digits: `001`.

Example 2 shows the reduction at work. `a = 999999999999999999`, `b = 3`, `k = 5`, so `m = 100000`. First `base = a % m = 99999`. Now 3 is `11` in binary:

- `e = 3`, odd: `result = 1 · 99999 = 99999`. `base = 99999 · 99999 = 9999800001 → 1`, `e = 1`.
- `e = 1`, odd: `result = 99999 · 1 = 99999`. `base = 1`, `e = 0`.

The answer is `99999`. Look at the size of the largest product: `9999800001`, about `10^10`. Without the reduction, the first square would have been about `10^36`, and no 64-bit type can hold that. Also notice that `99999 · 99999` left the remainder 1. That is the `-1 · -1 = 1` from before, now seen in digits.

**Why is it correct?** At the start of each round, `result · base^e ≡ a^b (mod m)`. At the start this is `1 · a^b`. If `e` is odd, moving 1 factor of `base` into `result` and then squaring the base while halving `e` keeps the product the same; if `e` is even, squaring the base and halving `e` keeps it too. When `e = 0`, `base^0 = 1`, so `result ≡ a^b`.

**Why can nothing overflow?** Both `result` and `base` are always remainders mod `m`, so both are below `m ≤ 10^9`. Every product `result · base` or `base · base` is then below `10^18`, and the largest signed 64-bit value is about `9.22 · 10^18`. So the product fits, and the `% m` brings it back below `10^9` before the next multiplication. This is only true because we reduced `a` first. If `base` started as `a = 10^18`, the first `base · base` would be `10^36`.

**How fast is it?** Each round halves `e`, so there are about `log2(b)` rounds: 60 for `b = 10^18`. With `10^4` questions that is about `6 · 10^5` multiplications, nothing for any language.

Now the tempting wrong turns.

The first is to forget the reduction of `a`. "The loop takes `% m` after every multiplication, so the values stay small." **But this gives the wrong answer!** The first product happens before the first `% m`. With `base = a = 999999999999999999`, `base · base` is about `10^36`. In Java `long` the product silently wraps around mod `2^64`, so the remainder is garbage, sometimes negative. In C++ signed overflow is even undefined behaviour. The lesson: **reduce every input before its first multiplication**, not after.

The second wrong turn is printing the remainder as a number. On Example 1 it prints `23` and `1`, and the second line is wrong. The question is about digits on a slate, and the slate has `k` places. The fix is to pad: `zfill(k)` in Python, `printf("%0*lld", k, r)` in C, `padStart(k, "0")` in JavaScript, or adding `'0'` characters in front until the length is `k` in C++ and Java.

The third wrong turn is a "smart" shortcut: "if `a mod 10^k` is 0, the answer is `k` zeros, so skip the loop." It works for `b ≥ 1`. But for `b = 0`, `a^0 = 1`, and the answer is `0...01`. The shortcut prints `000000000` for `1000000000000000000 0 9` instead of `000000001`. Shortcuts must respect every case of the definition, and `b = 0` is the case people forget.

> **Note:** Start `result` at `1 % m`, not `0` and not `a`. Starting at 1 makes `b = 0` work without a special case. The `% m` matters only when `m = 1`, which cannot happen here (`k ≥ 1` gives `m ≥ 10`), but it is a good habit for problems where the modulus can be 1.

**C++: fast power with `long long`, then padding.**

```cpp
long long m = 1;
for (int i = 0; i < k; i++) m *= 10;
long long base = a % m, result = 1 % m, e = b;
while (e > 0) {
    if (e % 2 == 1) result = result * base % m;
    base = base * base % m;
    e /= 2;
}
string s = to_string(result);
cout << string(k - s.size(), '0') << s << "\n";
```

`m` is built by multiplying by 10, not with `pow(10, k)`, because `pow` works in floating point and returns a `double`. For `k ≤ 9` it would usually be exact, but integer code avoids the question.

**Java: the same with `long`.**

```java
long m = 1;
for (int i = 0; i < k; i++) m *= 10;
long base = a % m, result = 1 % m, e = b;
while (e > 0) {
    if (e % 2 == 1) result = result * base % m;
    base = base * base % m;
    e /= 2;
}
String s = Long.toString(result);
StringBuilder line = new StringBuilder();
for (int i = s.length(); i < k; i++) line.append('0');
line.append(s);
```

`a` and `b` are read with `in.nextLong()`. `Integer.parseInt` would throw on `10^18`.

## Writing The Solution

Sanity checks before the code:

- Is `m = 10^k` built with integers, and is it at most `10^9`?
- Is `a` reduced mod `m` before the first multiplication?
- Are `result`, `base` and the products 64-bit?
- Does `result` start at 1, so that `b = 0` gives 1 even for `a = 0`?
- Is the answer printed with exactly `k` digits?

[[code-tabs]]

All 5 programs build `m`, reduce `a`, run the same loop of at most 60 rounds and pad the result to `k` digits. C++, Java and C use 64-bit integers. JavaScript numbers are exact only up to `2^53`, about `9 · 10^15`, which is less than `10^18`: both the input `a` and the product `base · base` can pass it. So the JavaScript program uses `BigInt` for all of it. Python integers have no limit, so overflow is not a question there, but the loop is the same. Python's built-in `pow(a, b, m)` does the same job, and our checker uses it, but it is worth writing the loop yourself once, because in C++ and Java there is no such built-in for `long long`.

## Testing / Reflection

Let's run the code on Example 1 and watch the base square while the result picks up the powers it needs.

[[visual:slate-dry-run]]

The bases `3, 9, 81, 61` stand for `3^1, 3^2, 3^4, 3^8` mod 100. The result takes 3 of them, at the bits of `1101`, and ends at 23. The second question never enters the loop and prints `001`.

**Time complexity:** O(log b) per question, about 60 rounds for `b = 10^18`, so O(q · log b) in total: about `6 · 10^5` multiplications for `10^4` questions. The brute force needs `b` steps per question, up to `10^18`.

**Space complexity:** O(1) per question, plus the output.

Interesting observations:

- **Last `k` digits means mod `10^k`.** The words in the story hide a remainder.
- **Squaring doubles the exponent.** That is why 60 rounds reach `10^18`.
- **The binary digits of `b` say which powers to multiply.** `13 = 1101` takes `a^1`, `a^4` and `a^8`.
- **The overflow bound is about the factors, not the result.** Both factors below `10^9` keep every product below `10^18`.
- **Formatting is part of the answer.** `001` and `1` are different outputs.

How we tested it:

- Python's built-in `pow` checked every test.
- Tests with `a` close to `10^18` catch a missing reduction of `a`.
- Tests where the remainder is small and `k` is large catch missing leading zeros.
- Tests with `a` a multiple of `10^9` and `b = 0` catch the zero shortcut.
- Tests with `b` up to `10^18` make the plain loop run out of time.
- Tests with `k = 1` and `k = 9` check both ends of the modulus.

Common mistakes:

- Using `int` for `a`, `b` or the products.
- Forgetting `a % m` before the loop.
- Printing the remainder without padding.
- Treating `b = 0` as a special case and getting it wrong for `a = 0`.
- Computing `m` with floating-point `pow`.
- Multiplying `b` times.

Related problems in this chapter: `mod-ledger-ops` (taking the remainder after every step without negatives), `mulmod-big-modulus` (what to do when the modulus itself is up to `10^18`, so the factors no longer stay below `10^9`), `power-with-digit-exponent` (an exponent with `10^5` digits), and `vowel-passwords-count` (2 fast powers and a subtraction).

Interview follow-ups:

- **What if `k` can be up to 18?** Then `m` can be `10^18`, the factors can be close to `10^18`, and their product no longer fits in 64 bits. You need a safe multiply: `__int128` in C++, or a doubling multiply. That is `mulmod-big-modulus`.
- **What if you want the first `k` digits instead?** Remainders do not help there. You use logarithms: the fractional part of `b · log10(a)` gives the leading digits.
- **What if the exponent is a tower, like `a^(b^c)`?** For the last digits you cannot just reduce the exponent mod `10^k`. That needs more number theory, which comes later in this chapter for a prime modulus.
- **Can you do it recursively?** Yes: `a^b = (a^(b/2))^2`, times `a` when `b` is odd. It is the same idea, top-down, with a recursion depth of about 60.

**Revision card:** last `k` digits = mod `10^k`; reduce `a` first; `result = 1`; square the base and halve `e`, multiply in when `e` is odd; both factors below `10^9`, so products below `10^18`; print with `k` digits.

**Huge powers are never computed whole: keep only the remainder you need, square your way up the exponent in about 60 steps, and remember that the answer is a string of exactly `k` digits.**
