## Problem

**The `2^n` set codes are put in a fixed order: the order for `n - 1` bits, then the same order backwards with bit `n - 1` added. Answer `q` questions: `pos i` asks for the code at seat `i`, and `find v` asks for the seat of code `v`. Seats are numbered from 0, and `n` can be up to 60.**

```
Input:
3 5
pos 5
find 6
pos 2
find 5
find 1

Output:
7
4
3
6
1
```

For `n = 3` the order is `0, 1, 3, 2, 6, 7, 5, 4`. Seat 5 holds code 7. Code 6 is at seat 4. Seat 2 holds code 3. Code 5 is at seat 6. Code 1 is at seat 1.

## Understand The Problem

Let's not jump to code. The order is defined by a rule that builds it level by level, so let's build it by hand and look at it.

- **A set code is an `n`-bit number.** Bit `b` is the version (0 or 1) of section `b`. Bits are numbered from 0, the lowest bit.
- **For `n = 1` the order is `0, 1`.**
- **For `n = 2`:** write `0, 1`, then `0, 1` backwards, which is `1, 0`, and add `2` to each: `3, 2`. The order is `0, 1, 3, 2`.
- **For `n = 3`:** write `0, 1, 3, 2`, then backwards `2, 3, 1, 0` plus `4`: `6, 7, 5, 4`. The order is `0, 1, 3, 2, 6, 7, 5, 4`.

Here is the order for `n = 3` in binary:

| seat | seat in binary | code in binary | code |
|---|---|---|---|
| 0 | 000 | 000 | 0 |
| 1 | 001 | 001 | 1 |
| 2 | 010 | 011 | 3 |
| 3 | 011 | 010 | 2 |
| 4 | 100 | 110 | 6 |
| 5 | 101 | 111 | 7 |
| 6 | 110 | 101 | 5 |
| 7 | 111 | 100 | 4 |

Read down the code column: `000, 001, 011, 010, 110, 111, 101, 100`. Each code differs from the one above it in **exactly 1 bit**. That is what the press wants: 1 section plate changes between 2 papers. This order is famous; it is called the **reflected Gray code**, after Frank Gray, who used it in the 1940s.

**Why does the rule give "1 bit at a time"?** Inside the first half, it is the order for `n - 1` bits, which already changes 1 bit at a time. Inside the second half, it is the same order backwards, and walking a list backwards still changes 1 bit per step; adding bit `n - 1` to all of them does not change that. At the middle, the last code of the first half and the first code of the second half are the same `n - 1` bit code, one without and one with bit `n - 1`: they differ only in bit `n - 1`.

> **Note:** In an interview, ask "are seats numbered from 0 or 1?" and "how large can `n` get?" first. Here seats start at 0, and `n` goes up to 60, so seats and codes need 64-bit numbers.

The shape of the solution, before we know it:

```
read n, q -> for each question: pos i -> a formula on i; find v -> the same formula run backwards -> print q lines
```

### Questions about the input

- How many sections? **From 1 to 60.** So there can be `2^60`, about `1.15 · 10^18`, seats.
- How many questions? **From 1 to 3 · 10^4.**
- How large are `i` and `v`? **From 0 to `2^n - 1`.** At `n = 60` that is `1152921504606846975`. It does not fit in 32 bits, but it fits in a signed 64-bit `long` (up to about `9.2 · 10^18`) and in an `unsigned long long`.
- Can the questions mix the 2 kinds? **Yes,** in any order.

### Questions about the output

- How many lines? **1 per question.**
- Is every `find` possible? **Yes.** The order uses every code from 0 to `2^n - 1` exactly once, so every code has exactly 1 seat.
- How large is an answer? **Below `2^n`,** like the input.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few questions by hand.

**Example 1:** Sample 1, `n = 3`, questions `pos 5`, `find 6`, `pos 2`, `find 5`, `find 1` → `7`, `4`, `3`, `6`, `1`.

**Why this example?** It has both kinds of question, and the table above is small enough to check every answer by eye. `find 6` and `find 5` land in the reversed half, where most mistakes happen.

**Example 2:** Sample 2, `n = 60`, questions `pos 1152921504606846975`, `find 576460752303423488`, `pos 0` → `576460752303423488`, `1152921504606846975`, `0`.

**Why this example?** It is the largest case. The last seat is `2^60 - 1`, which is 60 ones in binary, and its code is `2^59`, a single 1 at the top. Any `int` breaks here, and walking the seats would never finish.

**Example 3:** Sample 3, `n = 2`, questions `pos 0` to `pos 3` and `find 2` → `0`, `1`, `3`, `2`, `3`.

**Why this example?** It lists the whole order for `n = 2` and shows the reflection plainly: `0, 1` and then `1, 0` with bit 1 added.

**Example 4:** `n = 4`, `find 8` → `15`.

**Why this example?** Code 8 is `1000`. It is the last code of the order, at the last seat `1111 = 15`. A code with a single high bit sits at the very end, far from where its value suggests.

Now let's find a rule. Look at the table again and compare each seat with its code, bit by bit, from the top:

- Seat 5 is `101`. Its code is `111`.
- Seat 6 is `110`. Its code is `101`.
- Seat 3 is `011`. Its code is `010`.

Try this: **bit `b` of the code is bit `b` of the seat XOR bit `b + 1` of the seat** (with a 0 above the top). For seat 5 = `101`: bit 2 is `1 ⊕ 0 = 1`, bit 1 is `0 ⊕ 1 = 1`, bit 0 is `1 ⊕ 0 = 1`. Code `111`. Correct. For seat 6 = `110`: bit 2 is `1 ⊕ 0 = 1`, bit 1 is `1 ⊕ 1 = 0`, bit 0 is `0 ⊕ 1 = 1`. Code `101`. Correct.

"Bit `b` XOR bit `b + 1`, for every `b` at once" is exactly `i ^ (i >> 1)`: shifting `i` right by 1 puts bit `b + 1` in position `b`. So

```
code(i) = i ^ (i >> 1)
```

Check all 8 seats: `0^0 = 0`, `1^0 = 1`, `2^1 = 3`, `3^1 = 2`, `4^2 = 6`, `5^2 = 7`, `6^3 = 5`, `7^3 = 4`. It matches the table.

**Why is the formula right for every `n`?** Use the building rule. Let `half = 2^(n - 1)`.

- **First half, `i < half`.** The top bit of `i` is 0, so the top bit of `i ^ (i >> 1)` is 0, and the lower bits are the formula for `n - 1` bits. The rule says the first half is the order for `n - 1` bits. Same thing.
- **Second half, `i ≥ half`.** The rule says: the code is `half` plus the code of the mirror seat `m = 2^n - 1 - i` in the order for `n - 1` bits. Now `2^n - 1` is `n` ones, so `m` is `i` with **every bit flipped**. Flipping 2 neighbouring bits does not change their XOR (`¬x ⊕ ¬y = x ⊕ y`), so `m ^ (m >> 1)` has the same bits 0 to `n - 2` as `i ^ (i >> 1)`. And the top bit of `i ^ (i >> 1)` is `1 ⊕ 0 = 1`, which is the added `half`. Same thing again.

So `pos i` is 1 line. Now `find v`: given the code, recover the seat. The formula says, bit by bit:

```
v_b = i_b XOR i_(b+1)      for every b, with i_n = 0
```

Read it from the top. The top bit: `v_(n-1) = i_(n-1) XOR 0`, so **`i_(n-1) = v_(n-1)`**. Then `v_b = i_b XOR i_(b+1)` gives **`i_b = v_b XOR i_(b+1)`**: each seat bit is the code bit XOR the seat bit just above it. Unrolled:

```
i_b = v_b XOR v_(b+1) XOR ... XOR v_(n-1)
```

**Bit `b` of the seat is the XOR of all the code bits from `b` up to the top.** It is a prefix XOR, taken from the high end. This is the prefix XOR of this chapter, applied to the bits of 1 number instead of the values of an array.

Hand run of `find 6` (`n = 3`, code `110`):

- `i_2 = v_2 = 1`.
- `i_1 = v_1 XOR i_2 = 1 XOR 1 = 0`.
- `i_0 = v_0 XOR i_1 = 0 XOR 0 = 0`.

The seat is `100 = 4`. The table says code 6 is at seat 4. Correct. And `find 5` (`101`): `i_2 = 1`, `i_1 = 0 ⊕ 1 = 1`, `i_0 = 1 ⊕ 1 = 0`, seat `110 = 6`. Correct.

Observations:

- **The forward map is `i ^ (i >> 1)`,** 1 shift and 1 XOR.
- **The backward map is a running XOR from the top bit down.** Each seat bit depends on all the code bits above it.
- **Every code appears once.** The forward map is a bijection on `n`-bit numbers, so `find` always has exactly 1 answer.
- **`n` never enters the formulas.** Bits above `n - 1` are 0 in both seat and code, so the same code works for every `n`.

**A wrong turn first.** XOR undoes itself: `x ^ k ^ k = x`. So it is tempting to think that the Gray step undoes itself too, and answer `find v` with `v ^ (v >> 1)`. On `find 6` that gives `6 ^ 3 = 5`. **But this gives the wrong answer!** Code 6 is at seat 4. XOR with a **fixed** `k` undoes itself, but here the thing we XOR with, `i >> 1`, is made from `i` itself, and it changes when `i` changes. Applying the step twice gives `i ^ (i >> 2)`, not `i`. **Lesson: `x ^ f(x)` is not its own inverse when `f` depends on `x`. Write the bit equations and solve them in the order they allow.**

**A second wrong turn.** Someone writes the bit equations but solves them from bit 0 upwards: "bit 0 of the seat is bit 0 of the code, bit 1 is bit 1 XOR the seat bit below...". That treats `v_b = i_b XOR i_(b-1)`, the wrong neighbour. On `find 6` (`110`) it gives `i_0 = 0`, `i_1 = 1 ⊕ 0 = 1`, `i_2 = 1 ⊕ 1 = 0`: seat `010 = 2`. **But this gives the wrong answer!** Seat 2 holds code 3. The equations link each bit to the bit **above** it, so only the top bit is known by itself. **Lesson: start a chain of equations at the end that has a known value, here the top bit.**

### Brute force

`pos i` is already 1 line. For `find v`, the plain way is to walk the seats: compute the code at seat 0, 1, 2, ... until it equals `v`.

```
i = 0
while code(i) != v: i = i + 1
print i
```

It is clearly correct, since every code appears exactly once. It is also hopeless for large `n`. The seat of `v` can be close to `2^n - 1`; at `n = 60` that is about `1.15 · 10^18` steps for 1 question. A computer does about `10^9` simple steps per second, so 1 such question takes more than 30 years. Even at `n = 34`, a seat near `1.7 · 10^10` takes several seconds.

Another slow way builds the whole list of `2^n` codes once and keeps a table from code to seat. That works for `n` up to about 20 and then runs out of memory: `2^60` entries is far beyond any machine.

Where is the waste? The walk ignores the structure of the order. The formula tells us each bit of the seat directly; we do not need to visit any other seat.

### Optimal

Use the 2 formulas.

- `pos i`: print `i ^ (i >> 1)`.
- `find v`: bit `b` of the answer is `v_b ⊕ v_(b+1) ⊕ ... ⊕ v_(n-1)`.

How do we compute the second one with whole-number operations? Look at `v >> s`: its bit `b` is `v_(b+s)`. So

```
v ^ (v >> 1) ^ (v >> 2) ^ ... ^ (v >> (n - 1))
```

has, at bit `b`, the XOR `v_b ⊕ v_(b+1) ⊕ v_(b+2) ⊕ ...`, which is exactly `i_b`. A loop builds it:

```
ans = 0, x = v
while x != 0:
    ans = ans ^ x
    x = x >> 1
```

Hand run of `find 6`: `ans = 0 ^ 6 = 6`, `x = 3`; `ans = 6 ^ 3 = 5`, `x = 1`; `ans = 5 ^ 1 = 4`, `x = 0`. The seat is 4. The loop runs once per bit of `v`, at most 60 times.

Now Example 2, the big one: `find 576460752303423488`, which is `2^59`, a 1 followed by 59 zeros. The loop XORs in `2^59`, then `2^58`, then `2^57`, and so on down to `2^0 = 1`, because each shift moves the single 1 down by 1 place. The answer collects all 60 of them: `2^59 + 2^58 + ... + 1 = 2^60 - 1 = 1152921504606846975`, the last seat. And Example 4, `find 8` with `n = 4`, is the same picture at a small size: `1000` becomes `1000 ⊕ 0100 ⊕ 0010 ⊕ 0001 = 1111 = 15`. A code with a single 1 at the top always sits at the last seat.

There is also a second O(n) way, which is how our checker works: follow the building rule 1 level at a time. If the top bit of `v` is 0, the seat is the seat of `v` in the order for `n - 1` bits. If it is 1, the seat is `2^n - 1` minus the seat of `v - 2^(n - 1)` in the order for `n - 1` bits, because the second half is reversed. This needs no formula at all, only the statement, and it agrees with the XOR loop on every test. Try it on `find 5` with `n = 3`: the top bit of `101` is 1, so the seat is `7` minus the seat of `01 = 1` in the order `0, 1, 3, 2` for 2 bits. Code 1 is at seat 1 there, so the answer is `7 - 1 = 6`, as in the table. Each level removes 1 bit, so it takes `n` steps, like the loop.

**A faster loop, for the curious.** The C version uses 6 steps instead of up to 60:

```
x ^= x >> 1;  x ^= x >> 2;  x ^= x >> 4;
x ^= x >> 8;  x ^= x >> 16; x ^= x >> 32;
```

After the first line, bit `b` holds the XOR of 2 bits, `b` and `b + 1`. After the second, of 4 bits, `b` to `b + 3`. Each line doubles the window, and after the sixth it covers 64 bits, more than enough. It is the same idea as a prefix sum built by doubling. On `x = 6 = 110`: the first line gives `110 ^ 011 = 101`, the second gives `101 ^ 001 = 100`, and the other 4 lines shift everything out and change nothing. The result is `100 = 4`, the same seat as before.

> **Note:** Keep every number in 64 bits, and every shift on 64-bit values. In Java `1 << b` is an `int` shift: Java takes the shift count mod 32, so `1 << 40` is `1 << 8` and quietly sets the wrong bit. If you build the answer bit by bit, write `1L << b`. The XOR loop above avoids single-bit shifts altogether.

**C++.**

```cpp
unsigned long long ans;
if (kind == "pos") {
    ans = i ^ (i >> 1);
} else {
    ans = 0;
    unsigned long long x = v;
    while (x) {
        ans ^= x;
        x >>= 1;
    }
}
```

`unsigned long long` holds every seat and code up to `2^64 - 1`, and `>>` on an unsigned value always shifts in zeros.

**Java.**

```java
long ans;
if (kind.equals("pos")) {
    ans = i ^ (i >> 1);
} else {
    ans = 0;
    long x = v;
    while (x != 0) {
        ans ^= x;
        x >>= 1;
    }
}
```

Java has no unsigned `long`, but every value here is below `2^60`, so it is positive, and `>>` shifts in zeros for positive numbers. With 64-bit codes you would switch to `>>>`.

**Why is it correct?** `pos` is the formula proved from the building rule. For `find`, the loop computes `v ^ (v >> 1) ^ ... ^ (v >> 59)` (the terms after the bits run out are 0), whose bit `b` is the XOR of `v_b` and all bits above it. That is exactly the solution of the bit equations, solved from the top.

**Complexity boxes.** The walk is O(2^n) per question. Could a binary search help? The codes are not sorted by seat (`3` comes before `2`), so no. A table needs O(2^n) memory. O(n) per question, 1 operation per bit, is natural: the answer has `n` bits, and each one must be decided.

## Writing The Solution

If the 2 formulas are clear, the code is short. Sanity checks first:

- Are the seat, the code and every temporary value 64-bit?
- Does `pos` use `i ^ (i >> 1)`, with `>>`, not `<<`?
- Does `find` XOR the shifted copies of the code, not of the answer?
- Does the `find` loop stop when `x` reaches 0, so it also works for `v = 0` (answer 0)?
- In Java, are there no `int` shifts like `1 << b` left in the code?
- Is the output collected in 1 string and printed once?

**About the input size.** The largest tests have `3 · 10^4` lines like `find 1152921504606846975`, about 750 KB, and about 600 KB of output. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the `In` class, and both build the output in 1 buffer.

**Test it against the brute force.** For small `n` (up to 16), build the order with the rule of the statement, literally, and compare every `pos` and `find`. A loop over `n = 1..12` and all codes checks every case, and it catches the 2 wrong turns at once. The `int` shift bug needs `n` above 31, so the hidden tests have many questions with `n` from 32 to 60.

**Why so many kinds of tests for 2 short formulas?** Because each wrong idea fails on a different kind of input. Answering `find` with `v ^ (v >> 1)` is right for codes 0 and 1, so a test with only tiny codes would let it pass. XORing from the low end happens to be right for some codes, such as 0, and `2^n - 1` when `n` is odd, so it needs many random codes. The `int` shift is right for every `n ≤ 30`, so it needs large `n`. And the slow walk is fast whenever the seat is small, so it needs seats near the top. A good test set is a list of inputs, each chosen to break 1 particular mistake.

[[code-tabs]]

The C++ and Java versions read the word, then the number, and branch. The C version uses the 6-step doubling loop. JavaScript numbers are exact only up to `2^53`, and our values reach `2^60`, so the JavaScript version reads every value as a `BigInt` and uses `^` and `>>` on `BigInt`s, which work the same way.

## Testing / Reflection

Let's run the code on Sample 1. For `pos` we see the 1 line; for `find` we see every pass of the XOR loop.

[[visual:gray-seat-dry-run]]

`pos 5` gives `5 ^ 2 = 7`. `find 6` builds `6, 5, 4`. `pos 2` gives `2 ^ 1 = 3`. `find 5` builds `5, 7, 6`. `find 1` gives 1 at once. The output is `7 4 3 6 1`.

**Time complexity:** O(1) for each `pos` and O(n) for each `find`, so O(q · n) in all, about `1.8 · 10^6` steps at the limits (or O(q · log n) with the doubling loop). The walk needs up to `10^18` steps for a single question.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **The Gray code is `i ^ (i >> 1)`.** 1 shift and 1 XOR turn a counter into a sequence that changes 1 bit at a time.
- **Its inverse is a prefix XOR of the bits from the top.** Each bit of the seat collects all code bits above it.
- **Which bit changes between seat `i` and seat `i + 1`?** The lowest set bit of `i + 1`. From seat 3 to seat 4, `i + 1 = 100`, so bit 2 changes: `010` to `110`.
- **The order is a cycle.** The last code, `2^(n - 1)`, and the first code, 0, also differ in 1 bit, the top one.
- **Mirror seats are bit complements.** Seat `2^n - 1 - i` is `i` with all bits flipped, which is why the reflection works so neatly.

How we tested it:

- The brute force follows the statement's rule level by level, and checked every small test.
- Full lists of `pos` and `find` for `n = 3` check the whole table.
- `find` on random codes catches answering with `v ^ (v >> 1)`.
- Codes in the reversed half catch solving the bit equations from the low end.
- `n` from 32 to 60, with many high bits set, catches `int` shifts and `int` variables.
- Codes whose seat is close to `2^60 - 1` catch walking the seats.

Common mistakes:

- Using `int` for seats or codes.
- Answering `find v` with `v ^ (v >> 1)`.
- Building the seat from bit 0 upwards.
- Writing `1 << b` instead of `1LL << b` (C++) or `1L << b` (Java).
- Confusing `i >> 1` with `i << 1`: `i ^ (i << 1)` is a different number, often with 1 bit more than `n`, and not this order.

Related problems in this chapter: `xor-from-l-to-r` (another XOR pattern that has a closed form), `range-xor-of-readings` (prefix XOR over an array instead of over bits) and `submask-listing` (walking masks with a bit formula).

Interview follow-ups:

- **How many seats lie between the papers with codes `a` and `b`?** `|find(a) - find(b)| - 1`. Both finds are O(n).
- **Which section plate changes when the press goes from seat `i` to seat `i + 1`?** Bit `ctz(i + 1)`, the number of trailing zeros of `i + 1`. Over all seats, section 0 changes every 2nd step, section 1 every 4th, and so on.
- **What if `n` is 10^5, given as a binary string?** The same rules work on strings: the code bit is the XOR of neighbouring seat bits, and the seat bit is a running XOR from the left end (the top). O(n) per question.
- **Can you list the whole order without the formula?** Yes: start at 0 and at step `t` flip bit `ctz(t)`. That is how a hardware counter walks it.
- **Why do machines use Gray codes?** In a rotating disc that reports its angle with `n` contacts, a reading taken between 2 positions can catch some contacts changed and some not. With Gray codes only 1 contact changes, so the reading is off by at most 1 position.

**Revision card:** `code = i ^ (i >> 1)`; `seat = v ^ (v >> 1) ^ (v >> 2) ^ ...` (loop `ans ^= x; x >>= 1`); 64-bit everywhere; O(n) per question; never undo it with `v ^ (v >> 1)`.

**When each bit is the XOR of 2 neighbours, undo it from the end whose value is known: here the top bit, and every lower bit is a running XOR from it.**
