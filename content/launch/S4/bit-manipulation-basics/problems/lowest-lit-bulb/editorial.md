## Problem

**Each state `x` of the jhalar is a 64-bit number, and bulb `i` is lit when bit `i` of `x` is 1 (bits are numbered from 0, the lowest bit). For each `x`, print the value `x & -x`, the number that keeps only the lowest lit bulb, and the index of that bulb.**

```
Input:
4
12
7
40
96

Output:
4 2
1 0
8 3
32 5
```

`12` is `1100` in binary. Bits 0 and 1 are 0, bit 2 is 1. So the lowest lit bulb is bulb 2, and the number with only that bulb lit is `100` in binary, which is 4. We print `4 2`. In the same way, `7 = 111` gives `1 0`, `40 = 101000` gives `8 3`, and `96 = 1100000` gives `32 5`.

## Understand The Problem

Let's not jump to code. Let's first pin down what the 2 numbers on each line mean, because they are 2 views of the same bulb.

The state `x` is a row of 63 switches written as 1 number. Bulb `i` is on exactly when **bit `i`** of `x` is 1, and bits are counted **from 0 at the bottom** (the right end of the binary text). The electrician climbs from bulb 0 upward and stops at the first lit bulb. That bulb is the **lowest set bit** of `x`.

For that bulb we print 2 things:

- **The value** `x & -x`. It is the number that has only that 1 bit and nothing else. If the lowest lit bulb is bulb `i`, this value is `2^i`.
- **The index** `i`, the position of that bulb, counted from 0.

So the 2 numbers are tied: the value is always `2^i`. With the example, `4 = 2^2` and the index is 2; `32 = 2^5` and the index is 5. If you print a value that is not a power of two, or an index that does not match the value, something is wrong.

Now the details that decide the code:

- **`x` is at least 1.** At least 1 bulb is lit, so the answer always exists. We never have to handle `x = 0`.
- **`x` can be as large as `2^63 - 1`.** That is 63 bits, all 1. It does not fit in a 32-bit `int`. It does fit in a signed 64-bit type: `long long` in C++, `long` in Java.
- **The index can be as large as 62.** For `x = 2^62` only the top bulb is lit, and the value printed is `2^62 = 4611686018427387904`, a 19-digit number.
- **One line per query,** in the input order.

The shape of the solution, before we know it:

```
read q -> for each x: find the lowest bit that is 1 -> print 2^i and i
```

> **Note:** Before coding, decide the type of every value. Here `x`, the value `x & -x`, and any mask you build all need 64 bits. Only the index, at most 62, fits in an `int`. Most wrong answers in bit problems are a 32-bit value hiding in a 64-bit task.

### Questions about the input

- How many queries? **From 1 to 2 · 10^4.**
- How small can `x` be? **1.** Then only bulb 0 is lit.
- How large can `x` be? **`2^63 - 1`,** which is `9223372036854775807`. A 64-bit signed type holds it.
- Can `x` be 0 or negative? **No.** At least 1 bulb is lit.
- Can several bulbs be lit? **Yes.** We want the lowest of them, not the highest and not the count.

### Questions about the output

- Is there always an answer? **Yes,** because `x ≥ 1`.
- Can the value be large? **Yes,** up to `2^62`. Print it as a 64-bit number.
- Is the answer unique? **Yes.** There is exactly 1 lowest set bit.

Short questions, but each one changes the code: the 64-bit type, no special case for 0, and the direction we search in.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `12, 7, 40, 96` → `4 2`, `1 0`, `8 3`, `32 5`.

**Why this example?** The numbers are small, so you can write their binary in your head. The lowest lit bulb lands at a different place each time: 2, 0, 3 and 5. `7` has bulb 0 lit, the easiest case. `96` has 2 lit bulbs side by side, and we must pick the lower one.

**Example 2:** `6442450944, 4611686018427387904, 9223372036854775807` → `2147483648 31`, `4611686018427387904 62`, `1 0`.

**Why this example?** These are the values that break 32-bit code. `6442450944` is `3 · 2^31`, so its lowest lit bulb is bulb 31, and the value `2^31` is 1 more than the largest `int`. `2^62` has only the top bulb lit. `2^63 - 1` has all 63 bulbs lit, and the answer is the smallest possible, `1 0`.

**Example 3:** `64, 1536, 42949672960` → `64 6`, `512 9`, `8589934592 33`.

**Why this example?** `64` is a power of two, so it has 1 lit bulb, and the value is `x` itself. `1536 = 1024 + 512`, so bits 9 and 10 are lit and the answer is the lower one, 512. `42949672960 = 5 · 2^33` has its lowest bulb above bit 31, where every 32-bit shortcut fails.

Let's start from bulb 0 on `40`, the way the electrician climbs. `40` in binary is `101000`.

- Bulb 0: bit 0 of `40` is 0. Off, climb on.
- Bulb 1: bit 1 is 0. Off.
- Bulb 2: bit 2 is 0. Off.
- Bulb 3: bit 3 is 1. Lit! Stop.

The index is 3 and the value is `2^3 = 8`. We print `8 3`.

To read bit `i` of `x`, we shift `x` right by `i` places, so bit `i` moves to position 0, and keep only position 0 with `& 1`: **`(x >> i) & 1`**. For `40 >> 3 = 5 = 101`, and `5 & 1 = 1`. Lit.

Observations:

- **The answer is the first 1 from the right** of the binary text of `x`.
- **Everything below that bit is 0,** by definition. Everything above it can be anything.
- **The value and the index say the same thing:** value `= 2^index`.
- **There are at most 63 bits,** so any loop over the bits ends within 63 steps.

### Brute force

The plain way is exactly the electrician's climb: a direct loop over the bits from 0 upward.

```
for each x:
    i = 0
    while bit i of x is 0:
        i = i + 1
    print 2^i, i
```

This is clearly correct: it checks the bits in order from the bottom and stops at the first 1. The loop always stops, because `x ≥ 1` has at least 1 bit set.

How slow is it? At most 63 steps per query, so at most `2 · 10^4 · 63`, about 1.3 · 10^6 steps in all. That is fast. Let's be honest: **for this problem the brute force is already quick enough.** It is our `brute.py`. So why learn anything else?

Because the loop is not the idea this chapter is about, and it is not what you will use later. In a Fenwick tree, a structure you will meet soon, `x & -x` is computed millions of times inside other loops, and a 63-step loop each time would multiply the cost. There is a 1-step formula. Learning why it works teaches two's complement, which is the most useful single fact about how integers live in memory.

There is also a trap in the brute force that the faster way avoids. To build `2^i` for printing, many people write `1 << i`. In C++ and Java, `1` is an `int`, so `1 << i` is computed in 32 bits. We come back to this below, because it is the most common wrong answer here.

> **Note:** When the brute force is fast enough, still learn the better idea when it is a building block. Here `x & -x` is 1 operation, and it appears again in Fenwick trees and in many bit tricks. Small tools that you understand well are worth more than big tools you only copy.

### Optimal

The 1-step idea is **`x & -x`**. To see why it works, we need to know what `-x` looks like in binary.

Computers store negative integers in **two's complement**. The rule is: `-x = ~x + 1`. Here `~x` flips every bit of `x`: each 0 becomes 1 and each 1 becomes 0.

Let's take `x = 40` and work in 8 bits so the picture is short. (In 64 bits, the extra bits on the left behave the same way.)

```
x      = 0010 1000      (40)
~x     = 1101 0111      (flip every bit)
~x + 1 = 1101 1000      (add 1: the 1s at the bottom carry)
x & -x = 0000 1000      (8)
```

Look at what happened, part by part:

1. **Below the lowest 1 of `x`**, `x` has zeros: bits 0, 1, 2. In `~x` they are ones. Adding 1 to a run of ones at the bottom turns them all into zeros and carries 1 upward.
2. **The carry lands on the lowest 1 of `x`.** In `~x` that bit was 0 (because it was 1 in `x`). The carry turns it into 1, and the carry stops there.
3. **Above it, nothing changes:** those bits stay flipped, the opposite of `x`.

So `-x` agrees with `x` at the lowest 1 (both are 1), agrees below it (both 0), and is the exact opposite above it. **The AND of `x` and `-x` is 1 only where both are 1, and that is only the lowest 1.** That proves it for every `x ≥ 1`.

Let's check the other examples:

- `x = 12 = 1100`. `~x` ends in `0011`, plus 1 is `0100`. The bits above are opposite. `x & -x = 0100 = 4`. Correct.
- `x = 7 = 0111`. `~x` ends in `1000`, plus 1 is `1001`. `x & -x = 0001 = 1`. Correct.
- `x = 96 = 0110 0000`. `-x` ends in `1010 0000`. `x & -x = 0010 0000 = 32`. Correct.

Now the index. The value `low = x & -x` is `2^i`, and we want `i`. That is the number of zeros below the lowest 1, called **trailing zeros**. Every language has it built in:

- C++: `__builtin_ctzll(x)` ("count trailing zeros", `ll` for 64-bit).
- Java: `Long.numberOfTrailingZeros(x)`.
- Python: `low.bit_length() - 1`, because `2^i` needs `i + 1` bits.

These are 1 machine instruction on most computers, not a loop.

Now the tempting wrong turns.

The first is the **32-bit shift**. A learner writes the brute force like this:

```
for (int i = 0; i < 63; i++)
    if (x & (1 << i)) { print (1 << i), i; break; }
```

It passes Example 1. **But this gives the wrong answer!** In C++, `1` is an `int`, and shifting an `int` by 32 or more is **undefined behaviour**: the compiler may produce anything. In Java the shift count of an `int` is taken modulo 32, so `1 << 40` is quietly `1 << 8 = 256`, and `1 << 31` is the negative number `-2147483648`. On Example 2, the first number has its lowest bulb at 31, and the Java loop prints `-2147483648 31`. The fix is to make the `1` a 64-bit value: **`1LL << i` in C++, `1L << i` in Java.** Then the shift happens in 64 bits, and every `i` from 0 to 62 is safe.

The lesson: **the type of a shift is the type of its left side.** `x` being 64-bit does not help; it is the `1` that must be 64-bit.

The second wrong turn is the **32-bit trailing-zero count**. `__builtin_ctz` takes an `unsigned int`. If you pass a `long long`, it is cut to the low 32 bits. For `42949672960 = 5 · 2^33` those 32 bits are all 0, and `__builtin_ctz(0)` is undefined. Use **`__builtin_ctzll`** for 64-bit values. The same goes for `__builtin_popcount` vs `__builtin_popcountll` and `__builtin_clz` vs `__builtin_clzll`.

The third wrong turn is the **direction**. Some learners scan from bulb 62 down to 0 and stop at the first lit bulb. That finds the **highest** lit bulb. On `12 = 1100` it prints `8 3` instead of `4 2`. It is right only when exactly 1 bulb is lit, like `64`. The question asks for the lowest, so climb from the bottom, or use `x & -x`, which has no direction to get wrong.

A related trick, worth knowing next to this one: **`x & (x - 1)`** removes the lowest 1 instead of keeping it. `12 & 11 = 1100 & 1011 = 1000 = 8`. Together: `x & -x` is the lowest bulb, `x & (x - 1)` is everything except the lowest bulb, and their sum is `x`. Do not mix them up: on `12`, `x & (x - 1)` gives 8, not 4.

Is `-x` safe in a signed type? Yes, here. `x` is at most `2^63 - 1`, and `-(2^63 - 1)` fits in a signed 64-bit type. The only value whose negation overflows is `-2^63`, and it is not an input.

**C++: the value and the index in 64 bits.**

```cpp
long long x;
cin >> x;
long long low = x & -x;          // only the lowest 1 of x
int i = __builtin_ctzll(x);      // zeros below it; ll = 64-bit
cout << low << " " << i << "\n";
// If you build 2^i yourself, write 1LL << i, never 1 << i.
```

**Java: the same with `long`.**

```java
long x = in.nextLong();
long low = x & -x;                       // only the lowest 1 of x
int i = Long.numberOfTrailingZeros(x);   // zeros below it, in 64 bits
out.append(low).append(' ').append(i).append('\n');
// If you build 2^i yourself, write 1L << i, never 1 << i.
```

Java also has `Long.lowestOneBit(x)`, which returns exactly `x & -x`. It is fine to use, as long as you know what it does inside.

## Writing The Solution

If the two's complement picture is clear, this part is short. Sanity checks first:

- Is `x` read into a 64-bit type (`long long`, `long`, or BigInt in JavaScript)?
- Is the value `x & -x`, and not `x & (x - 1)`?
- Is the index counted with the 64-bit builtin (`ctzll`, `Long.numberOfTrailingZeros`)?
- If any mask is built with a shift, is its left side `1LL` or `1L`?
- Is there 1 output line per query, in input order?

[[code-tabs]]

All 5 programs do 1 AND and 1 trailing-zero count per query. C++, Java and C use signed 64-bit integers, which hold every `x` below `2^63`. JavaScript numbers are exact only up to 2^53, so the JavaScript program uses BigInt; BigInt acts like two's complement with endless bits, so `x & -x` works there too. Python integers never overflow, and `bit_length` gives the index. The C++ and Java programs collect the output in a string and print it once, because 2 · 10^4 separate prints are slower.

## Testing / Reflection

Let's run the code on Example 1 and watch `x & -x` pick the lowest 1 each time.

[[visual:lowest-bulb-dry-run]]

For `12 = 1100` the AND keeps 4, which is `2^2`. For `7 = 111` it keeps 1. For `40 = 101000` it keeps 8, and for `96 = 1100000` it keeps 32. Each time the index is the power that 2 is raised to in the value.

**Time complexity:** O(1) per query, O(q) in all. 1 negation, 1 AND and 1 trailing-zero instruction each. The brute force is O(63) per query, which is also fine at these limits; the point of the formula is that it stays 1 step inside bigger algorithms.

**Space complexity:** O(1) besides the output text.

Interesting observations:

- **`-x = ~x + 1`.** The +1 carries through the trailing ones of `~x` and stops at the lowest 1 of `x`.
- **`x & -x` keeps the lowest 1; `x & (x - 1)` removes it.** 2 sides of the same fact.
- **A shift has the type of its left side.** `1 << 40` is an `int` shift; `1LL << 40` (C++) and `1L << 40` (Java) are 64-bit.
- **Builtins have 32-bit and 64-bit names.** `ctz` vs `ctzll`, `popcount` vs `popcountll`.
- **The value is `2^index`.** A quick self-check of any output line.

How we tested it:

- The brute force, climbing from bit 0, checked every small test.
- Tests with the lowest lit bulb at 31 or higher catch the `int` shift in Java, which prints a negative value or a wrong index.
- Tests with the lowest lit bulb at 32 or higher catch `__builtin_ctz` on a 64-bit value.
- Tests with many lit bulbs, like `2^62 + 1`, catch a scan from the top.
- Tests at the edges: `x = 1`, `x = 2^62`, `x = 2^63 - 1`, and powers of two near 2^31 and 2^32.
- Random tests of 2 · 10^4 queries with the lowest bit spread evenly over 0 to 62, since plain random numbers almost always end in bit 0, 1 or 2.

Common mistakes:

- Building the mask with `1 << i` in a 32-bit `int`.
- Using `__builtin_ctz` instead of `__builtin_ctzll`.
- Scanning from the top, which finds the highest lit bulb.
- Printing `x & (x - 1)` instead of `x & -x`.
- Reading `x` into an `int` and losing the top bits.

Related problems in this chapter: `switch-panel-bit-check` (read bit `i` with `(x >> i) & 1`), `highest-bit-of-ids` (the other end: the highest lit bit), and `flip-count-between-codes` (counting the bits where 2 codes differ, with the lowest one as a bonus).

Interview follow-ups:

- **How do you visit every lit bulb, lowest first?** Repeat: `low = x & -x`, use it, then `x = x - low` (or `x &= x - 1`). The loop runs once per set bit, not once per bit.
- **How do you count the set bits that way?** Count the rounds of that loop. That is Kernighan's popcount, and it is fast when few bits are set.
- **What is `x | (x - 1)`?** It turns on every bit below the lowest 1. And `x ^ (x - 1)` gives the lowest 1 together with all the zeros below it as ones, which is `2 · low - 1`.
- **Why does a Fenwick tree use `x & -x`?** Each index `x` is responsible for a block of length `x & -x` ending at `x`, so jumping by `x & -x` moves between blocks in O(log n) steps.
- **What if `x` could be 0?** `0 & -0 = 0` and the trailing-zero builtins are undefined at 0, so handle 0 first and say "no bulb is lit".

**Revision card:** lowest set bit value `x & -x`, index `__builtin_ctzll(x)` / `Long.numberOfTrailingZeros(x)`; `-x = ~x + 1`; shifts use `1LL << i` (C++) and `1L << i` (Java); value `= 2^index`.

**`-x` is `x` with every bit above the lowest 1 flipped, so `x & -x` is that lowest 1 alone: learn the picture once, and every 64-bit shift with a `1LL` or `1L` on the left.**
