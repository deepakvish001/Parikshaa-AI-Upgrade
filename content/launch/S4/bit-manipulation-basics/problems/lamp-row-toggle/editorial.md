## Problem

**A row of 63 lamps is stored as 1 number `x`: lamp `i` is on exactly when bit `i` of `x` is 1 (bits are numbered from 0, the lowest bit). Apply `q` operations `set i`, `clear i` or `flip i`, and print `x` after each one.**

```
Input:
5 6
set 1
clear 0
flip 3
flip 1
set 2
clear 4

Output:
7
6
14
12
12
12
```

5 is `101`: lamps 0 and 2 are on. `set 1` gives `111` = 7. `clear 0` gives `110` = 6. `flip 3` gives `1110` = 14. `flip 1` gives `1100` = 12. `set 2` changes nothing, lamp 2 is already on. `clear 4` changes nothing either, lamp 4 is already off.

## Understand The Problem

Let's not jump to code. First, let's pin down the 3 operations.

- **`set i`:** lamp `i` must be **on** afterwards, whatever it was.
- **`clear i`:** lamp `i` must be **off** afterwards, whatever it was.
- **`flip i`:** lamp `i` changes: on becomes off, off becomes on.
- **Every other lamp stays as it is.**
- After each operation we print the whole number `x`, not just the lamp.

The words "whatever it was" are the important part. `set` on a lamp that is already on, or `clear` on a lamp that is already off, must change nothing. The last 2 operations of the example are there to test exactly that.

> **Note:** Before coding an operation, ask what it should do in both starting states, bit 0 and bit 1. `set`: 0 → 1, 1 → 1. `clear`: 0 → 0, 1 → 0. `flip`: 0 → 1, 1 → 0. Each of these 3 tables is one bitwise operator.

### Questions about the input

- How big is `x`? **From 0 to `2^63 - 1`.** It needs `long long` in C++ and `long` in Java.
- Which lamps? **0 to 62.** So `x` stays below `2^63` after every operation and never turns negative.
- How many operations? **From 1 to 4 · 10^4.** The same lamp can come again.

### Questions about the output

- What do we print? **`q` lines, the value of `x` after each operation.** It can be 0.

## Coming Up With The Solution

**Example 1:** `x = 5` with `set 1, clear 0, flip 3, flip 1, set 2, clear 4` → `7 6 14 12 12 12`.

**Why this example?** Each operation is used, both on a lamp that changes and on one that does not. A `clear` done by flipping prints 28 at the end instead of 12.

**Example 2:** `x = 0` with `set 62, set 40, flip 62, clear 40, set 31` → `4611686018427387904`, `4611687117939015680`, `1099511627776`, `0`, `2147483648`.

**Why this example?** The lamps are high: 62, 40 and 31. A mask made from a 32-bit `1` breaks on every one of them.

**Example 3:** `x = 2^63 - 1` with `clear 62, flip 0, set 62, clear 5` → `4611686018427387903`, `4611686018427387902`, `9223372036854775806`, `9223372036854775774`.

**Why this example?** It starts with every lamp on, the largest allowed `x`, and `set 62` brings back the top bit.

### Brute force

The direct way is to keep the lamps as a list of 63 numbers, each 0 or 1, where `bits[i]` is lamp `i`. We fill the list from `x` (bit `i` is `(x / 2^i) % 2`), change `bits[i]` for each operation, and rebuild the number by adding `2^b` for every lamp `b` that is on. This is our `brute.py`. It is honest and correct, but each operation costs a loop over all 63 lamps to rebuild `x`.

### Optimal

The bitwise operators do the same work on all 64 bits at once. First make a **mask**, a number with only bit `i` set: `mask = 1 << i`. Then:

- **set:** `x | mask`. OR with 1 gives 1; OR with 0 keeps the bit. So only bit `i` is forced on.
- **clear:** `x & ~mask`. `~mask` has every bit 1 except bit `i`. AND with 0 gives 0; AND with 1 keeps the bit.
- **flip:** `x ^ mask`. XOR with 1 swaps the bit; XOR with 0 keeps it.

Let's run Example 1: `5 | 2 = 7`, `7 & ~1 = 6`, `6 ^ 8 = 14`, `14 ^ 2 = 12`, `12 | 4 = 12`, `12 & ~16 = 12`.

**Here is the first wrong turn.** "Clear means turn it off, and XOR turns a lamp off." On `clear 0` with `x = 7` it works: `7 ^ 1 = 6`. **But this gives the wrong answer!** On `clear 4` with `x = 12`, lamp 4 is already off, and `12 ^ 16 = 28` turns it on. The lesson: XOR does not know the old state; only `& ~mask` forces a 0.

**The second wrong turn is the mask itself.** In C++ and Java the literal `1` is a 32-bit `int`. In C++, `1 << 40` is **undefined behaviour**. In Java it is defined but surprising: the shift count is taken mod 32, so `1 << 40` is `1 << 8`, and `1 << 31` is a negative `int` that turns into a `long` with bits 31 to 63 all set. On Example 2, `set 62` sets bit 30 instead. **The mask must be a 64-bit 1:** `1LL << i` in C++ and `1L << i` in Java.

**C++:**

```cpp
long long x;
int q;
cin >> x >> q;
for (int t = 0; t < q; t++) {
    string op;
    int i;
    cin >> op >> i;
    long long mask = 1LL << i;           // 1LL, not 1
    if (op == "set") x = x | mask;
    else if (op == "clear") x = x & ~mask;
    else x = x ^ mask;
    cout << x << "\n";
}
```

**Java:**

```java
long x = in.nextLong();
int q = in.nextInt();
for (int t = 0; t < q; t++) {
    String op = in.next();
    int i = in.nextInt();
    long mask = 1L << i;                 // 1L, not 1
    if (op.equals("set")) x = x | mask;
    else if (op.equals("clear")) x = x & ~mask;
    else x = x ^ mask;
    out.append(x).append('\n');
}
```

> **Note:** In Java, compare strings with `op.equals("set")`, not `op == "set"`. `==` compares references, and a word read from the input is a new `String`.

## Writing The Solution

Sanity checks first:

- Is `x` 64-bit, and is the mask `1LL << i` / `1L << i`?
- Is `clear` done with `& ~mask`, not `^ mask`?
- Do you print `x` after every operation, not only at the end?
- Is the output collected in 1 buffer?

[[code-tabs]]

All 5 programs build `mask` once per operation and apply `|`, `& ~` or `^`. Python integers have no size limit, and `~mask` works there too. The JavaScript program uses `BigInt`, because numbers above `2^53` are not exact in a plain JavaScript number.

## Testing / Reflection

Let's run the code on Example 1 and watch each operation change 1 bit.

[[visual:lamp-toggle-dry-run]]

`5 → 7 → 6 → 14 → 12 → 12 → 12`. The last 2 operations hit a lamp that is already in the wanted state, and `x` stays 12.

**Time complexity:** O(1) per operation, O(q) in all. **Space complexity:** O(1) besides the output.

How we tested it:

- Tests that clear lamps that are already off catch the XOR clear.
- Tests with only lamps 31 to 62 catch the 32-bit mask.
- Tests that set, then clear, then flip every lamp in turn walk through all 63 bits.

Common mistakes:

- `1 << i` instead of `1LL << i` or `1L << i`.
- `x ^ mask` for `clear`, or `x | ~mask` instead of `x & ~mask`.
- `op == "set"` in Java.

Interview follow-ups:

- **How do you check lamp `i`?** `(x >> i) & 1`, from `switch-panel-bit-check`.
- **How do you flip a whole range of lamps `l` to `r`?** Build the mask `((1LL << (r - l + 1)) - 1) << l` and XOR once: that is `flip-bit-range-mask`.

**Set is OR, clear is AND with the inverted mask, flip is XOR, and every mask for a 64-bit number starts with a 64-bit 1.**
