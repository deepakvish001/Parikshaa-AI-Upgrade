## Problem

**Each locker code is a number below `2^63`, and its bit `i` is switch `i` of the lock (bits are numbered from 0, the lowest bit). For each pair of codes `a` and `b`, print how many switches must be flipped to turn `a` into `b`, and the lowest switch that must be flipped, or -1 when the codes are equal.**

```
Input:
3
10 12
7 7
5 26

Output:
2 1
0 -1
5 0
```

`10` is `1010` and `12` is `1100`. They differ at bits 1 and 2, so 2 switches flip, and the lowest is switch 1. `7` and `7` are equal, so 0 switches flip and there is no lowest one: `0 -1`. `5 = 00101` and `26 = 11010` differ at every one of bits 0 to 4: `5 0`.

## Understand The Problem

Let's not jump to code. Let's first pin down what "a switch must be flipped" means in terms of bits.

A code is a row of 63 switches written as 1 number. Switch `i` is up when **bit `i`** of the code is 1 and down when it is 0, and bits are counted **from 0 at the right end** of the binary text. To change the old code `a` into the new code `b`, the warden flips exactly the switches where `a` and `b` **disagree**. A switch that is up in both, or down in both, is left alone.

So for each pair we print 2 numbers:

- **The count** of bit positions where `a` and `b` differ. This number has a name: the **Hamming distance** of `a` and `b`.
- **The lowest such position**, counted from 0. If `a = b`, no position differs, and we print **-1**.

Now the details that decide the code:

- **Codes can be 0.** A code of 0 has every switch down. `0 0` is a valid pair, and its answer is `0 -1`.
- **Codes can be as large as `2^63 - 1`.** That is 63 bits. A 32-bit `int` holds only 31 of them (plus a sign). We need `long long` in C++ and `long` in Java.
- **The count is at most 63,** because there are 63 switches.
- **The 2 codes can have very different lengths.** `a = 8` has 4 bits in binary, `b` can have 63. The switches above the top of `a` still count, because there `a` has 0s.
- **One line per pair,** in the input order.

The shape of the solution, before we know it:

```
read q -> for each a, b: mark the bits where they differ -> count the marks, find the lowest -> print
```

> **Note:** A "how many positions differ" question about 2 numbers almost always becomes 1 XOR and 1 count. Before you write a loop, ask: is there one operation that marks exactly the positions I care about?

### Questions about the input

- How many pairs? **From 1 to 10^4.**
- How small can a code be? **0.** Every switch is down.
- How large? **`2^63 - 1`,** which is `9223372036854775807`. It fits in a signed 64-bit type.
- Can `a` equal `b`? **Yes.** Then the answer is `0 -1`.
- Can `a` be larger than `b`? **Yes.** The order does not matter; flipping from `a` to `b` needs the same switches as from `b` to `a`.

### Questions about the output

- How large can the count be? **63,** when `a` and `b` differ everywhere, like `2^63 - 1` and 0.
- When is the second number -1? **Exactly when `a = b`.**
- Is the answer unique? **Yes.** Both numbers are fixed by `a` and `b`.

Short questions, but each one changes the code: the 64-bit type, the -1 case, and the bits above the shorter code.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `10 12`, `7 7`, `5 26` → `2 1`, `0 -1`, `5 0`.

**Why this example?** The codes are short, so we can write them in binary and compare by eye. It has a normal pair, an equal pair (the -1 case), and a pair where every bit up to the top differs. In `5 26` the second code is longer, so it also checks that we look past the top bit of `a`.

**Example 2:** `4611686018427387904 0`, `9223372036854775807 0`, `1108101562368 8589934592` → `1 62`, `63 0`, `1 40`.

**Why this example?** These are the pairs that break 32-bit code. `2^62` and 0 differ only at the top switch, 62. `2^63 - 1` and 0 differ everywhere: 63 switches, the largest count. The third pair is `2^40 + 2^33` and `2^33`; they share bit 33 and differ only at bit 40. All their differences live above bit 31, where a 32-bit count sees nothing.

**Example 3:** `9223372036854775807 9223372032559808512`, `8 0`, `0 0` → `32 0`, `1 3`, `0 -1`.

**Why this example?** The first pair is `2^63 - 1` (all 1s) and `2^63 - 2^32` (1s only from bit 32 up). They differ in the low 32 bits, bits 0 to 31, so 32 switches flip. `8 0` is a single switch, 3. `0 0` is the smallest equal pair.

Let's start from bit 0 on the pair `10 12` and compare switch by switch.

```
bit:   3 2 1 0
a=10:  1 0 1 0
b=12:  1 1 0 0
```

- Bit 0: `a` has 0, `b` has 0. Same.
- Bit 1: `a` has 1, `b` has 0. **Differ.** This is the first difference, so the lowest is 1.
- Bit 2: `a` has 0, `b` has 1. **Differ.**
- Bit 3: both 1. Same.
- Bits 4 and up: both 0. Same.

2 differences, the lowest at bit 1: `2 1`.

To read bit `i` of a code, we use **`(a >> i) & 1`**: shift right so bit `i` moves to position 0, then keep only position 0.

Observations:

- **We only care where the bits disagree.** Where they agree, the value does not matter.
- **There is an operator for "disagree":** XOR. A bit of `a ^ b` is 1 exactly when the bits of `a` and `b` at that place are different.
- **So the count is the number of 1s in `a ^ b`,** and the lowest differing switch is the lowest 1 of `a ^ b`.
- **`a ^ b = 0` exactly when `a = b`.** That is the -1 case.

### Brute force

The plain way is a direct loop over the 63 bit positions.

```
for each pair a, b:
    count = 0, lowest = -1
    for i = 0 to 62:
        if bit i of a != bit i of b:
            count = count + 1
            if lowest == -1: lowest = i
    print count, lowest
```

This is clearly correct: it looks at every switch exactly once, from the bottom, so the first difference it finds is the lowest one. It also handles codes of different lengths, because it always goes up to bit 62, whatever the codes look like.

How slow is it? 63 steps per pair, so at most `10^4 · 63`, about 6.3 · 10^5 steps in all. **That is fast enough for this problem**, and it is our `brute.py`. We still want the better idea, because it is 2 instructions instead of 63 steps, and because the same XOR-and-count step appears inside bigger algorithms: comparing bitmasks of features, error-detecting codes, and the bitmask problems in the next chapter.

There is one tempting way to write the brute force that is wrong. Instead of going up to bit 62, a learner loops **while `a > 0`**, shifting `a` and `b` right each round. It looks natural: "keep going while there are bits left". On `10 12` it works. **But this gives the wrong answer!** On `5 26` the loop stops after 3 rounds, when `a` becomes 0, and it never compares bits 3 and 4, where `26` still has 1s. It prints `3 0` instead of `5 0`. The fix is to loop while **either** code has bits left, or simply over all 63 positions. The lesson: **a loop over bits must cover the longer of the 2 numbers, not the first one.**

> **Note:** When a loop walks 2 numbers at the same time, check the case where the second one is much longer. A stop condition that looks at only 1 of them is a classic way to drop data.

### Optimal

The XOR idea turns the whole question into 2 builtin operations:

1. **`x = a ^ b`.** Now `x` has a 1 exactly at each switch that must flip.
2. **The count is the popcount of `x`,** the number of 1 bits in it.
3. **The lowest switch is the number of trailing zeros of `x`,** if `x ≠ 0`; otherwise -1.

Let's check it on the examples.

- `10 ^ 12 = 1010 ^ 1100 = 0110 = 6`. `6` has 2 ones, and its lowest 1 is at bit 1. Answer `2 1`. Correct.
- `7 ^ 7 = 0`. No ones: answer `0 -1`. Correct.
- `5 ^ 26 = 00101 ^ 11010 = 11111 = 31`. 5 ones, the lowest at bit 0. Answer `5 0`. Correct.
- `(2^40 + 2^33) ^ 2^33 = 2^40`. Bit 33 cancels, because `1 ^ 1 = 0`. 1 one, at bit 40. Answer `1 40`. Correct.

**Why is it correct?** XOR works bit by bit, and for 1 bit, `p ^ q` is 1 when `p ≠ q` and 0 when `p = q`. So bit `i` of `a ^ b` is 1 exactly when switch `i` must flip. Counting the 1s counts the flips, and the lowest 1 is the lowest flip. If no bit is 1, then `a ^ b = 0`, which happens only when every bit agrees, that is `a = b`.

Both steps have builtins:

- **Popcount:** `__builtin_popcountll(x)` in C++, `Long.bitCount(x)` in Java, `bin(x).count("1")` in Python.
- **Trailing zeros:** `__builtin_ctzll(x)` in C++, `Long.numberOfTrailingZeros(x)` in Java. In Python, `(x & -x).bit_length() - 1`, because `x & -x` keeps only the lowest 1.

Now the wrong turns that the tests are built to catch.

The first is the **32-bit popcount**. `__builtin_popcount` (without `ll`) takes an `unsigned int`. If you pass a `long long`, C++ quietly cuts it to the low 32 bits. The code compiles without a warning and passes Example 1. **But this gives the wrong answer!** On Example 2, `2^62 ^ 0 = 2^62`, and its low 32 bits are all 0, so the count is 0 instead of 1. The same trap exists in Java if you write `Integer.bitCount((int) x)`. The fix: `__builtin_popcountll` and `Long.bitCount`. **For 64-bit values, every builtin needs its 64-bit name.**

The second is **forgetting the equal case**. If `a = b`, then `x = 0`, and the trailing-zero count of 0 is a problem. In C++, `__builtin_ctzll(0)` is undefined behaviour. In Java, `Long.numberOfTrailingZeros(0)` is defined, but it returns 64, so the program prints `0 64`, a switch that does not exist. Check `x == 0` first and print -1.

The third is the **direction or meaning of the second number**. Some learners print the **highest** differing bit, or the count of equal bits. Read the output format again: it is the lowest differing switch.

If you build masks yourself, for example in the brute force with `a & (1 << i)`, there is a fourth trap: `1 << i` is an `int` shift. In C++ a shift of an `int` by 32 or more is undefined, and in Java it is taken modulo 32. Write **`1LL << i` in C++ and `1L << i` in Java**, so the shift happens in 64 bits. Shifting the 64-bit code itself, `(a >> i) & 1`, is safe, because there the left side is already 64-bit.

Is signed 64-bit safe for XOR? Yes. Both codes are below `2^63`, so their sign bit, bit 63, is 0, and so is the sign bit of `a ^ b`. The result is never negative.

**C++: XOR, then 2 builtins in 64 bits.**

```cpp
long long a, b;
cin >> a >> b;
long long x = a ^ b;                       // 1 where the codes differ
int d = __builtin_popcountll(x);           // ll: count all 64 bits
int j = x == 0 ? -1 : __builtin_ctzll(x);  // ctzll(0) is undefined
cout << d << " " << j << "\n";
// A mask you build yourself must be 1LL << i, not 1 << i.
```

**Java: the same with `long`.**

```java
long a = in.nextLong(), b = in.nextLong();
long x = a ^ b;                                          // 1 where the codes differ
int d = Long.bitCount(x);                                // all 64 bits
int j = x == 0 ? -1 : Long.numberOfTrailingZeros(x);     // it returns 64 for 0
out.append(d).append(' ').append(j).append('\n');
// A mask you build yourself must be 1L << i, not 1 << i.
```

## Writing The Solution

If the XOR picture is clear, this part is short. Sanity checks first:

- Are `a`, `b` and `a ^ b` all 64-bit?
- Is the count the 64-bit popcount (`popcountll`, `Long.bitCount`)?
- Is the equal case, `x == 0`, handled before the trailing-zero count?
- Does the second number count from 0?
- Is there 1 line per pair, in input order?

[[code-tabs]]

All 5 programs do 1 XOR, 1 popcount and 1 trailing-zero count per pair. C++, Java and C use signed 64-bit integers. JavaScript numbers are exact only up to 2^53, so the JavaScript program uses BigInt and counts the 1s of the binary text. Python integers never overflow; it counts the 1s of the binary text and uses `x & -x` for the lowest one. The C++ and Java programs build the output in memory and print it once.

## Testing / Reflection

Let's run the code on Example 1 and watch XOR mark the switches.

[[visual:flip-count-dry-run]]

For `10 12` the XOR is `110`, 2 ones, the lowest at bit 1. For `7 7` the XOR is 0, so the answer is `0 -1`. For `5 26` the XOR is `11111`, 5 ones, the lowest at bit 0.

**Time complexity:** O(1) per pair, O(q) in all: 1 XOR, 1 popcount and 1 trailing-zero count, each a single machine instruction on modern computers. The brute force is O(63) per pair, also fine here.

**Space complexity:** O(1) besides the output text.

Interesting observations:

- **XOR is "not equal", bit by bit.** `a ^ b` marks every difference with a 1.
- **Same bits cancel.** `1 ^ 1 = 0`, so shared switches disappear, even high ones.
- **The Hamming distance is `popcount(a ^ b)`.** 1 line, no loop.
- **Builtins come in 32-bit and 64-bit names.** `popcount` cuts to 32 bits; `popcountll` does not.
- **The trailing-zero count of 0 is not an answer.** Undefined in C++, 64 in Java. Handle 0 first.

How we tested it:

- The brute force, comparing all 63 positions, checked every small test.
- Pairs that differ only in bits 32 to 62 catch the 32-bit popcount.
- Pairs with `a = b`, including `0 0`, catch a missing -1 case.
- Pairs where `a` is short and `b` is long catch a loop that stops when `a` runs out.
- Pairs that differ in 1 to 3 random bits test the count on small answers.
- Edge pairs: `2^63 - 1` with 0 (count 63), `2^62` with 0 (only the top switch), and codes that share their high bits.

Common mistakes:

- `__builtin_popcount` or `Integer.bitCount` on a 64-bit value.
- Printing 64, or crashing, when `a = b`.
- A bit loop that stops at the top of `a` and misses the rest of `b`.
- Masks built with `1 << i` in a 32-bit `int`.
- Printing the highest differing bit instead of the lowest.

Related problems in this chapter: `lowest-lit-bulb` (`x & -x` and the trailing-zero count on its own), `highest-bit-of-ids` (the highest set bit and how many bits a value needs), and `flip-bit-range-mask` (flipping a block of switches with 1 XOR mask).

Interview follow-ups:

- **What if you need the sum of Hamming distances over all pairs in a list?** Do not try all pairs. Count, for each bit, how many numbers have it set; that bit adds `ones · zeros` to the total. That per-bit counting is a topic of the next chapter.
- **How do you count bits without a builtin?** Kernighan's loop: `while (x) { x &= x - 1; count++; }`. Each round removes the lowest 1, so it runs once per set bit.
- **What if the codes are strings of `0` and `1` of length 10^5?** The same idea: compare position by position, or pack them into 64-bit words and XOR word by word, counting each word with popcount.
- **Which codes are at distance exactly 1 from `a`?** The 63 values `a ^ (1LL << i)`. That is how "neighbour" codes are listed in a search over bit patterns.
- **What if you also need the highest differing switch?** It is the highest set bit of `a ^ b`: `63 - __builtin_clzll(x)` for `x ≠ 0`.

**Revision card:** count `= popcount(a ^ b)` (`__builtin_popcountll`, `Long.bitCount`); lowest `= ctz(a ^ b)` (`__builtin_ctzll`, `Long.numberOfTrailingZeros`), and -1 when `a ^ b = 0`; masks with `1LL << i` / `1L << i`; O(1) per pair.

**XOR turns "where do these 2 codes differ?" into 1 number, and every question about the differences becomes a question about the 1s of that number: count them, find the lowest, and use the 64-bit builtin each time.**
