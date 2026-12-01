## Problem

**Given `q` pairs `l r` with `1 ≤ l ≤ r ≤ 10^18`, print for each pair the XOR of all the whole numbers from `l` to `r`: `l ^ (l + 1) ^ ... ^ r`.**

```
Input:
4
1 4
4 7
5 5
2 6

Output:
4
0
5
6
```

`1 ^ 2 ^ 3 ^ 4`: `1 ^ 2 = 3`, `3 ^ 3 = 0`, `0 ^ 4 = 4`. `4 ^ 5 ^ 6 ^ 7`: `4 ^ 5 = 1`, `1 ^ 6 = 7`, `7 ^ 7 = 0`. A range of 1 number, 5, is just 5. And `2 ^ 3 ^ 4 ^ 5 ^ 6 = 6`.

## Understand The Problem

This looks like a 1-line loop, and for small numbers it is. The whole problem is in the limit: **`r` can be `10^18`**. A range can hold a billion billion numbers. No loop can walk it. So the real question is: **can we know the XOR of `1 .. n` without looking at the numbers one by one?**

Let's recall what XOR does. Bits are numbered from 0 at the right. Bit `b` of `x ^ y` is 1 exactly when bit `b` of `x` and bit `b` of `y` differ. For a long XOR, **bit `b` of the result is 1 exactly when an odd count of the inputs have bit `b` set.** XOR does not care about the order, `x ^ x = 0`, and `x ^ 0 = x`.

2 small facts will carry the whole solution.

- **Undo by XOR.** If we know `F = 1 ^ 2 ^ ... ^ r` and `G = 1 ^ 2 ^ ... ^ (l - 1)`, then `F ^ G` cancels the common part `1 .. l - 1` (each of those numbers appears twice) and leaves exactly `l ^ ... ^ r`. This is the prefix trick from `range-xor-of-readings`, but now the "array" is the numbers themselves.
- **A pattern of length 4.** The XOR of `0 .. n` depends only on `n mod 4`, as we are about to discover.

The details the output depends on:

- **Both ends are included.** `l` and `r` are both in the XOR, and `l = r` is a range of 1 number.
- **`l` can be 1.** Then `l - 1 = 0`, and the XOR of "the numbers up to 0" is 0. We will define `f(0) = 0` and need no special case.
- **The numbers are huge.** `10^18` needs a 64-bit integer: `long long` in C++, `long` in Java. It does not fit in a 32-bit `int`, whose limit is about `2.1 · 10^9`. In JavaScript, plain numbers are exact only up to `2^53`, about `9 · 10^15`, so we need `BigInt`.
- **The answer fits.** `10^18` is below `2^60`, so every number in the input has bits only at positions 0 to 59. A XOR never creates a higher bit, so every answer is below `2^60` and fits easily in signed 64-bit.

The shape of the solution:

```
f(n) = XOR of 0..n from n mod 4 -> for each pair: answer = f(r) ^ f(l - 1)
```

> **Note:** When a limit is as large as `10^18`, the answer cannot come from a loop over the range. Look for a formula or a pattern, and use 64-bit integers everywhere, including for `l - 1`.

### Questions about the input

- How many pairs? **From 1 to 2 · 10^4.**
- How large are `l` and `r`? **From 1 to 10^18,** with `l ≤ r`.
- Can `l` equal `r`? **Yes,** and then the answer is `l` itself.

### Questions about the output

- How many lines? **Exactly `q`,** 1 answer per line.
- Can the answer be 0? **Yes,** as in `4 7` above: the 4 numbers cancel completely.
- How large can the answer be? **Below `2^60`,** so it fits in a signed 64-bit integer.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** the pairs `1 4`, `4 7`, `5 5`, `2 6` → `4`, `0`, `5`, `6`.

**Why this example?** It is small enough to check by hand, it has an answer of 0, a range of 1 number, and pairs whose ends fall on every value of `n mod 4`. When we test our formula, these 4 pairs touch all 4 rows of the table.

**Example 2:** the pairs `1 1000000000000000000`, `999999999999999999 1000000000000000000` and `1000000000000000000 1000000000000000000` → `1000000000000000000`, `524287`, `1000000000000000000`.

**Why this example?** It uses the largest numbers. A program that stores the numbers in a 32-bit `int` fails here, and a program that loops over the range never finishes the first pair. The second pair is 2 neighbours whose XOR is surprisingly small, `524287 = 2^19 - 1`, because they differ only in their lowest 19 bits. The third is a range of 1 number at the very top.

**Example 3:** the pairs `1 1`, `1 2`, `1 3`, `2 3` → `1`, `3`, `0`, `1`.

**Why this example?** The tiniest ranges, the first steps of the pattern. Ranges from 1 test `f(r)` alone, and `2 3` tests the cancelling.

Let's start from index 0 and build the table of `f(n) = 0 ^ 1 ^ ... ^ n` by hand. Including 0 changes nothing (`x ^ 0 = x`), and it makes the pattern easier to see.

```
n:     0  1  2  3  4  5  6  7  8  9 10 11 12
f(n):  0  1  3  0  4  1  7  0  8  1 11  0 12
```

Each value is the one before, XORed with `n`: `f(1) = 0 ^ 1 = 1`, `f(2) = 1 ^ 2 = 3`, `f(3) = 3 ^ 3 = 0`, `f(4) = 0 ^ 4 = 4`, `f(5) = 4 ^ 5 = 1`, and so on.

Now look at the columns by `n mod 4`:

- `n = 0, 4, 8, 12` (`n mod 4 = 0`): `f(n) = 0, 4, 8, 12`, that is **`n`**.
- `n = 1, 5, 9` (`n mod 4 = 1`): `f(n) = 1, 1, 1`, that is **1**.
- `n = 2, 6, 10` (`n mod 4 = 2`): `f(n) = 3, 7, 11`, that is **`n + 1`**.
- `n = 3, 7, 11` (`n mod 4 = 3`): `f(n) = 0, 0, 0`, that is **0**.

A pattern from a table is a guess until we prove it. Here is the proof, and it is short.

Take any **even** number `2k`. It ends in bit 0 = 0, and `2k + 1` is the same number with bit 0 = 1. So `2k ^ (2k + 1) = 1`: every bit is the same except bit 0. Now group `0, 1, 2, 3, ...` into pairs `(0, 1), (2, 3), (4, 5), ...`. **Every pair XORs to 1.**

- If `n mod 4 = 3`, the numbers `0 .. n` form `(n + 1) / 2` complete pairs, and `(n + 1) / 2` is even (because `n + 1` is a multiple of 4). An even count of 1s XORs to 0. So **`f(n) = 0`**.
- If `n mod 4 = 0`, then `n - 1` has `mod 4 = 3`, so `f(n - 1) = 0`, and `f(n) = 0 ^ n = n`.
- If `n mod 4 = 1`, the numbers `0 .. n` form `(n + 1) / 2` complete pairs, and that count is odd. An odd count of 1s XORs to 1. So **`f(n) = 1`**.
- If `n mod 4 = 2`, then `f(n) = f(n - 1) ^ n = 1 ^ n`. `n` is even, so bit 0 of `n` is 0, and XOR with 1 just sets it: `1 ^ n = n + 1`.

That covers all 4 cases, for every `n ≥ 0`.

Observations:

- **`f(n)` needs only `n mod 4`,** plus `n` itself in 2 of the cases. That is O(1), whatever the size of `n`.
- **The answer for `l r` is `f(r) ^ f(l - 1)`.** The numbers `0 .. l - 1` are in both and cancel.
- **`f(0) = 0` makes `l = 1` work** with the same formula.
- **Every pair `(2k, 2k + 1)` XORs to 1.** This is the heart of the pattern, and it is worth remembering on its own.

### Brute force

The plain way is a loop:

```
ans = 0
for x = l to r:
    ans = ans ^ x
print ans
```

It is correct, and for small ranges it is perfect. But how slow is it? A range of `r - l + 1` numbers costs `r - l + 1` steps. For `l = 1` and `r = 10^18` that is `10^18` steps. At about 10^9 simple steps per second, that is `10^9` seconds, more than 30 years, for **1** pair, and there are up to `2 · 10^4` pairs. The brute force is hopeless here; it is only useful to check the table above.

The checker we use for the tests, `brute.py`, is a different correct method that also works at `10^18`: it counts, for each bit `b`, how many numbers from `l` to `r` have bit `b` set, and sets bit `b` of the answer when the count is odd. Bit `b` repeats with a cycle of length `2^(b + 1)`, half zeros and half ones, so the count is a short formula. Getting the same answers from 2 different ideas is a strong check.

> **Note:** If a brute force cannot even run on the biggest tests, write the checker from a second idea instead, not from the same formula. 2 independent methods that agree are much more convincing than 1 method checked against itself.

### Optimal

Put the 2 pieces together:

```
f(n):  n mod 4 = 0 -> n
       n mod 4 = 1 -> 1
       n mod 4 = 2 -> n + 1
       n mod 4 = 3 -> 0
answer(l, r) = f(r) ^ f(l - 1)
```

Let's walk Example 1 with it.

- `1 4`: `f(4)`: `4 mod 4 = 0`, so 4. `f(0)`: `0 mod 4 = 0`, so 0. Answer `4 ^ 0 = 4`.
- `4 7`: `f(7)`: `7 mod 4 = 3`, so 0. `f(3)`: `3 mod 4 = 3`, so 0. Answer `0 ^ 0 = 0`.
- `5 5`: `f(5)`: `5 mod 4 = 1`, so 1. `f(4) = 4`. Answer `1 ^ 4 = 5`.
- `2 6`: `f(6)`: `6 mod 4 = 2`, so 7. `f(1)`: `1 mod 4 = 1`, so 1. Answer `7 ^ 1 = 6`.

All 4 match the expected output, and between them the 8 calls of `f` hit every row of the table.

Now Example 2, the big one. `f(10^18)`: `10^18` is a multiple of 4 (it ends in `...00`, and 100 is a multiple of 4), so `f(10^18) = 10^18`, and `f(0) = 0`. The first answer is `10^18`. For the second pair, `l - 1 = 999999999999999998`, which has `mod 4 = 2` (`98 mod 4 = 2`), so `f(l - 1) = 999999999999999999`. The answer is `10^18 ^ 999999999999999999`, which is 524287. 2 table lookups and 1 XOR, instead of a loop.

**Why is it correct?** The proof above shows `f(n)` is the XOR of `0 .. n` for every `n ≥ 0`. The XOR of `0 .. r`, XORed with the XOR of `0 .. l - 1`, contains every number from 0 to `l - 1` twice, which cancels, and every number from `l` to `r` once. So it equals `l ^ ... ^ r`.

Now the tempting wrong turns.

**Wrong turn 1: the table is shifted by 1.** Many people learn the pattern as "1, n + 1, 0, n" because they start their table at `n = 1`. Then they look it up with `n mod 4`, and `n mod 4 = 0` gets "1" instead of "n". On `1 4` that gives `f(4) = 1` and `f(0) = 1`, so `1 ^ 1 = 0` instead of 4. **But this gives the wrong answer!** The lesson: a table you look up by `n mod 4` must be listed for `n mod 4 = 0, 1, 2, 3` in that order. Check it on `n = 0` and `n = 4` before trusting it.

**Wrong turn 2: `f(r) ^ f(l)`.** It looks like "the 2 ends". But `f(l)` already contains `l`, so `l` is cancelled out. On `5 5` that gives `f(5) ^ f(5) = 0` instead of 5. The test from the prefix chapters works here too: the second term must stop **just before** `l`, so it is `f(l - 1)`.

**Wrong turn 3: 32-bit numbers.** `10^18` does not fit in an `int`. In Java, `Integer.parseInt("1000000000000000000")` throws an exception and the program crashes. In C++, reading `10^18` into an `int` fails, the stream stops reading, and every later answer is wrong. In JavaScript, `Number("999999999999999999")` becomes `1000000000000000000`, because it is rounded to the nearest number a double can hold. The lesson: read and compute in 64 bits, and in JavaScript use `BigInt`.

**Wrong turn 4: the loop.** It is correct, so it passes every small test, and it is easy to submit it "to see". On the large tests it never finishes. The lesson: a limit of `10^18` is a message from the problem setter: there is a formula.

**C++: the table as a small function, in `long long`.**

```cpp
long long xorUpto(long long n) {
    long long m = n % 4;
    if (m == 0) return n;
    if (m == 1) return 1;
    if (m == 2) return n + 1;
    return 0;
}

for (int k = 0; k < q; k++) {
    long long l, r;
    cin >> l >> r;
    long long ans = xorUpto(r) ^ xorUpto(l - 1);
    out += to_string(ans) + "\n";
}
```

`l - 1` is computed in `long long` because `l` is a `long long`. `n + 1` is at most `10^18 + 1`, far below the 64-bit limit of about `9.2 · 10^18`.

**Java: the same with `long`.**

```java
static long xorUpto(long n) {
    long m = n % 4;
    if (m == 0) return n;
    if (m == 1) return 1;
    if (m == 2) return n + 1;
    return 0;
}

for (int k = 0; k < q; k++) {
    long l = in.nextLong(), r = in.nextLong();
    long ans = xorUpto(r) ^ xorUpto(l - 1);
    out.append(ans).append('\n');
}
```

Use `in.nextLong()`, never `in.nextInt()`, for `l` and `r`.

## Writing The Solution

Sanity checks first:

- Does the table match `n mod 4 = 0, 1, 2, 3` → `n, 1, n + 1, 0`? Check `f(0) = 0`, `f(3) = 0` and `f(4) = 4`.
- Is the answer `f(r) ^ f(l - 1)`, not `f(r) ^ f(l)`?
- Are `l`, `r`, `l - 1` and the answer all 64-bit?
- In JavaScript, are the numbers `BigInt`, with `4n`, `1n` and so on?
- Is the output collected in a buffer?

[[code-tabs]]

All 5 programs use the same 4-row table and 1 XOR per pair. Python's integers have no size limit, so it needs nothing special. C uses `long long` and `%lld`. JavaScript reads each number with `BigInt(...)`, because `10^18` is past `2^53`, and writes the BigInt constants as `4n`, `0n`, `1n`, `2n`.

## Testing / Reflection

Let's run the code on Example 1 and watch each pair need only 2 table lookups.

[[visual:xor-upto-dry-run]]

The 8 calls of `f` show all 4 rows: `f(4) = 4` and `f(0) = 0` (row 0), `f(7) = 0` and `f(3) = 0` (row 3), `f(5) = 1` and `f(1) = 1` (row 1), `f(6) = 7` (row 2).

**Time complexity:** O(1) per pair, O(q) in total. Each pair is 2 table lookups and 1 XOR, against up to `10^18` steps for the loop.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **`2k ^ (2k + 1) = 1`.** Neighbours that start on an even number differ only in bit 0.
- **The XOR of `0 .. n` repeats with period 4:** `n, 1, n + 1, 0`.
- **Prefix XOR works for formulas too, not only for arrays.** `f(r) ^ f(l - 1)` is `px[r] ^ px[l - 1]` with `px` given by a formula.
- **2 neighbours near `10^18` can have a small XOR.** `999999999999999999 ^ 10^18 = 524287`, because a carry changed only the low bits.
- **Prove a pattern before you trust it.** The table suggested the rule; the pairing argument made it certain.

How we tested it:

- The checker counts the ones of each bit in `l .. r` with a formula, a second independent method, and checked every test.
- Pairs whose `l - 1` and `r` cover all 16 combinations of `mod 4` values catch a shifted table.
- Pairs with `l = r` catch `f(r) ^ f(l)`, which prints 0 for them.
- Pairs with numbers up to `10^18` catch 32-bit numbers and the loop.
- Pairs with `l = 1` check `f(0) = 0`.

Common mistakes:

- Listing the table from `n = 1` and looking it up by `n mod 4`.
- Using `f(r) ^ f(l)`.
- Storing `l` or `r` in a 32-bit `int`, or using plain numbers in JavaScript.
- Looping over the range.
- Forgetting that `f(n)` for `n mod 4 = 2` is `n + 1`, not `n`.

Related problems in this chapter: `range-xor-of-readings` (the same `f(r) ^ f(l - 1)` idea over an array, with a prefix array), `xor-of-every-stretch` (deciding which values survive by counting how often they appear), and `xor-pair-sum-total` (counting the ones and zeros of each bit, the idea behind our checker).

Interview follow-ups:

- **What is the XOR of `0 .. n` for `n` given in binary with 10^5 digits?** The rule needs only the last 2 bits (for `n mod 4`) and the number itself, so you can print the answer as a string: `n`, `1`, `n + 1` or `0`. `n + 1` for even `n` just flips the last bit.
- **What if you want the XOR of the even numbers from `l` to `r`?** Each even number is `2x`, so the XOR of `2x` over a range of `x` is `2 · (XOR of x)`: shifting every number left by 1 shifts the XOR left by 1.
- **What about the XOR of the odd numbers?** Each odd number is `2x + 1`. The `2x` parts XOR as above, and bit 0 is 1 exactly when the count of odd numbers is odd.
- **Can you find an `n` with `f(n) = k`?** Read the table backwards. If `k mod 4 = 0`, take `n = k` (row 0). If `k = 1`, take `n = 1` (row 1). If `k mod 4 = 3`, take `n = k - 1`, because row 2 gives `n + 1`. Every other `k`, such as 2 or 5, is never a value of `f`.

**Revision card:** `f(n) = 0 ^ ... ^ n` is `n, 1, n + 1, 0` for `n mod 4 = 0, 1, 2, 3`, because each pair `(2k, 2k + 1)` XORs to 1; answer `f(r) ^ f(l - 1)` with `f(0) = 0`; 64-bit, BigInt in JavaScript; O(1) per pair.

**When the range is too big to walk, find the pattern, prove it, and cancel the prefix: 2 table lookups beat `10^18` steps.**
