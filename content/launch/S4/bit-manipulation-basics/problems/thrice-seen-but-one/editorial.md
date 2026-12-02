## Problem

**Given `n` signed 64-bit amounts where every amount appears exactly 3 times except one amount that appears exactly once, print the amount that appears once.**

```
Input:
7
22 11 22 25 11 22 11

Output:
25
```

22 is on 3 slips, 11 is on 3 slips, and 25 is on only 1 slip. So the answer is 25.

## Understand The Problem

Let's not jump to code. The problem is short, and that makes it easy to grab the first trick that comes to mind. So let's read it slowly.

- **The input is a pile of numbers in any order.** Nothing is sorted, and the 3 copies of an amount need not sit together.
- **Every amount but one is there exactly 3 times.** Not "at least 3", not "an odd number of times". Exactly 3.
- **One amount is there exactly once.** That is the answer.
- **The amounts are signed 64-bit.** They can be negative, and they can be as small as `-2^63` or as large as `2^63 - 1`.

The last point is the one that changes the code. A 64-bit amount does not fit in an `int`. A negative amount has its top bit set. Any idea that looks at bits must handle all 64 of them, the sign bit included.

> **Note:** In an interview, ask "is every other value there exactly 3 times, or could some be there 6 times?" before you design anything. The answer decides which tricks are allowed. Here it is exactly 3, so every other value adds a multiple of 3 to any count we make.

The shape of the solution, before we know it:

```
read n and a[1..n] -> look at the numbers in some clever way -> print 1 number
```

### Questions about the input

- How many slips? **From 1 to 10^5.** And `n` leaves remainder 1 when divided by 3, because `n = 3k + 1`.
- Can `n` be 1? **Yes.** Then the only slip is the answer.
- Can an amount be negative? **Yes.** A refund is a negative amount.
- Can an amount be 0? **Yes.** The single amount can be 0 too.
- How large? **Anything a `long long` (C++) or `long` (Java) can hold:** from `-9223372036854775808` to `9223372036854775807`.
- Can 2 different amounts look alike in some bits? **Yes, of course.** Two amounts can share many bits. That will matter.

### Questions about the output

- How many numbers? **Exactly 1.**
- Is there always an answer? **Yes,** the statement promises exactly 1 amount seen once.
- Can the answer be negative? **Yes,** and then we print it with its minus sign, as a normal signed number.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples by hand.

**Example 1:** `22 11 22 25 11 22 11` → `25`.

**Why this example?** It is small, all amounts are positive and fit in 5 bits, so we can write every number in binary and see what happens bit by bit. It also has 2 tripled amounts that share some bits, which is the interesting case.

**Example 2:** `-5 7 -5 7 0 -5 7 0 0 -12` → `-12`.

**Why this example?** Negative amounts. Their two's-complement form has the sign bit (bit 63) set and many other high bits set too. Any idea we find must still work here. The single amount 0 shows up as a tripled value, so 0 is in the pile but it is not the answer.

**Example 3:** `9223372036854775807 5 -9223372036854775808 9223372036854775807 5 5 9223372036854775807` → `-9223372036854775808`.

**Why this example?** It sits at the edges of the 64-bit range. `2^63 - 1` has bits 0 to 62 set, and `-2^63` has only bit 63 set. If a solution uses a 32-bit shift or forgets the sign, this example shows it.

**Example 4:** `3 1 3 2 3 1 1` → `2`.

**Why this example?** It is the trap for the most famous trick. We will come back to it.

Before any cleverness, let's solve Example 1 the plain way, starting from index 0. We take each slip and count its amount in the whole pile.

- Slip 0 has 22. Scanning the pile: 22 is at positions 0, 2 and 5. Count 3. Not the answer.
- Slip 1 has 11. 11 is at positions 1, 4 and 6. Count 3. Not the answer.
- Slip 2 has 22 again. Count 3 again.
- Slip 3 has 25. 25 is only at position 3. Count 1. **This is the answer: 25.**

That works, and it is our brute force. Let's write it down and see what it costs.

### Brute force

For each slip `i`, scan all `n` slips and count how many carry the same amount. The first amount with count 1 is the answer.

```
for i = 0 .. n - 1:
    c = 0
    for j = 0 .. n - 1:
        if a[j] == a[i]: c = c + 1
    if c == 1: print a[i], stop
```

It is clearly correct: the count of a tripled amount is 3, the count of the single amount is 1, and we stop at the first count 1.

How slow is it? Each slip costs a scan of `n` slips. If the single slip happens to be near the end of the pile, we do almost `n` scans before we find it: about `n^2 = 10^10` comparisons for `n = 10^5`. On our machine the C++ version takes about 4 seconds on such a test, against a 1 second limit. So it is fine as a checker on small piles, and far too slow for the real ones.

There are 2 quicker ideas that need no bit tricks at all, and they are worth naming:

- **Sort, then walk in groups.** After sorting, equal amounts sit together. Walk in steps of 3: if `a[i] != a[i + 1]`, then `a[i]` is the single one. That is `O(n log n)` and it works. It changes the order of the pile and needs a sort, but it is a fine answer.
- **A hash map of counts.** Count every amount in a map, then print the one with count 1. That is `O(n)` on average, and it is what our `brute.py` checker does. It needs memory for up to `n / 3` keys.

Both are correct. But this chapter is about bits, and the bit idea is both short and a famous interview question, because it uses only `O(1)` extra memory beyond the input. So let's find it.

**A wrong turn first.** The best known trick for "every value twice except one" is XOR. We know `v ^ v = 0` and `v ^ 0 = v`, and XOR does not care about order. So in a pile of pairs, every pair cancels, and the XOR of everything is the single value. The hand moves by itself: XOR all the slips.

Try it on Example 4: `3 1 3 2 3 1 1`. The XOR is `3 ^ 1 ^ 3 ^ 2 ^ 3 ^ 1 ^ 1`. The three 3s give `3 ^ 3 ^ 3 = 3`. The three 1s give `1 ^ 1 ^ 1 = 1`. So the total is `3 ^ 1 ^ 2 = 0`. **But this gives the wrong answer!** The answer is 2. An amount seen 3 times does not cancel: `v ^ v ^ v = (v ^ v) ^ v = 0 ^ v = v`. So the XOR of the pile is the XOR of every distinct amount, which mixes the single amount with all the others. **Lesson: XOR counts each bit modulo 2. It cancels values that appear an even number of times. For values that appear 3 times, we need a count modulo 3.**

That lesson is the whole idea. Let's look at what "XOR counts each bit modulo 2" means, and then do the same with 3.

**Look at 1 bit at a time.** Bits are numbered from 0, the lowest bit. Write Example 1 in binary, 5 bits each, bit 4 on the left and bit 0 on the right:

| amount | bit 4 | bit 3 | bit 2 | bit 1 | bit 0 |
|---|---|---|---|---|---|
| 22 | 1 | 0 | 1 | 1 | 0 |
| 11 | 0 | 1 | 0 | 1 | 1 |
| 22 | 1 | 0 | 1 | 1 | 0 |
| 25 | 1 | 1 | 0 | 0 | 1 |
| 11 | 0 | 1 | 0 | 1 | 1 |
| 22 | 1 | 0 | 1 | 1 | 0 |
| 11 | 0 | 1 | 0 | 1 | 1 |
| **count** | 4 | 4 | 3 | 6 | 4 |
| **count % 3** | 1 | 1 | 0 | 0 | 1 |

Now read the last row as a binary number: `11001`. That is `16 + 8 + 1 = 25`. The answer!

Why does it work? Take any one bit position `b`. Each tripled amount either has bit `b` set or not. If it has it, its 3 copies add exactly 3 to the count of bit `b`. If not, they add 0. Either way they add a multiple of 3. So the count of bit `b` is

```
count[b] = (a multiple of 3) + (bit b of the single amount)
```

and the single amount adds only 0 or 1. Taking `count[b] % 3` removes the multiple of 3 and leaves exactly bit `b` of the single amount. We do not need to know which amounts are tripled, where they are, or how many there are.

Observations:

- **Each bit position can be solved alone.** The count of bit 3 does not depend on bit 2 at all.
- **The tripled amounts can share bits freely.** In Example 1, bit 1 is set in both 22 and 11, so its count is 6. That is still a multiple of 3, so it still vanishes.
- **The count of any bit is at most `n`,** so it fits in an `int`.
- **The XOR trick is the same idea with `% 2`.** XOR of a column of bits is the count of 1s modulo 2. This is why XOR solves pairs and our count solves triples. The same proof works for any `k`: if every other value appears `k` times, take each count modulo `k`.

### Optimal

Do the column count for every bit from 0 to 63.

```
ans = 0
for b = 0 .. 63:
    cnt = number of slips with bit b set
    ans = ans with bit b set to (cnt % 3)
print ans as a signed 64-bit number
```

**How do we read bit `b` of an amount?** Shift it right by `b` and keep the lowest bit: `(x >> b) & 1`. **How do we set bit `b` of the answer?** OR in a 1 shifted left by `b`: `ans |= 1 << b`. Both are the basic moves of this chapter. But here the amounts are 64-bit, and that turns 2 small details into traps.

**Trap 1: the literal in the shift.** In C++ and Java the literal `1` is an `int`, 32 bits. So `1 << b` is an `int` shift.

- In C++, shifting a 32-bit `int` by 32 or more is undefined behaviour, and `1 << 31` already overflows a signed `int`. Anything can come out. We must write `1ULL << b` (an `unsigned long long`, 64 bits) or `1LL << b`.
- In Java, the result is defined but wrong: an `int` shift uses only the lowest 5 bits of `b`, so `1 << 40` is the same as `1 << 8`, which is 256. And `1 << 31` is the negative `int` `-2147483648`; when it is ORed into a `long`, Java widens it with its sign, so it turns on every bit from 31 to 63 at once. We must write `1L << b`.

In our code we never shift the literal `1` at all: we shift `rem`, the remainder `cnt % 3`, which is 0 or 1. So `rem` itself must be 64-bit: `unsigned long long rem` in C++ and `long rem` in Java. An `int rem` would bring back the same trap.

**Trap 2: the sign.** A negative amount is stored in two's complement. In 64 bits, `-1` is all 64 bits set, `-12` is `...11110100`, and `-2^63` is only bit 63 set. Bit 63 is the sign bit: it is worth `-2^63`, not `+2^63`. Our column count works on these patterns with no change, because the 3 copies of a negative amount have identical patterns too, so they still add a multiple of 3 to every column, the sign column included. What changes is how we read and write the bits in each language.

- **C++:** read the amount into a `long long`, then convert it to `unsigned long long`. The conversion from signed to unsigned is well defined: it keeps the same 64-bit pattern. On an `unsigned` value, `>>` is a plain logical shift, so `(u >> 63) & 1` is the sign bit. (A right shift of a negative signed value is arithmetic on GCC and Clang and has been defined that way since C++20, so `(x >> b) & 1` on a `long long` gives the same bit; the unsigned form simply avoids the question.) At the end, convert the pattern back with `(long long)ans`: bit 63 becomes the sign again.
- **Java:** a `long` already is the 64-bit pattern. Use `>>>`, the unsigned right shift, so `(x >>> 63) & 1` is the sign bit as 0 or 1. (`(x >> b) & 1L` gives the same bit too, because `& 1` keeps only the lowest bit, but `>>>` says what we mean.) Setting bit 63 with `1L << 63` gives `Long.MIN_VALUE`, which is `-2^63`, so `ans` is already the right signed number. No conversion is needed.
- **Python:** integers have no fixed size. A negative number acts as if it had infinitely many 1s on the left. So we first take `x & (2^64 - 1)`, the 64-bit pattern as a number from `0` to `2^64 - 1`. After building `ans` the same way, its bit 63 tells the sign: if it is set, the real value is `ans - 2^64`.

Let's run Example 2 to see the sign at work: `-5 7 -5 7 0 -5 7 0 0 -12`. Every negative number here has all its bits from 4 to 63 set, because `-5` is `...11111011` and `-12` is `...11110100`. 7 and 0 have none of those bits.

| bit | -5 (×3) | 7 (×3) | 0 (×3) | -12 (×1) | count | count % 3 |
|---|---|---|---|---|---|---|
| 0 | 1 | 1 | 0 | 0 | 6 | 0 |
| 1 | 1 | 1 | 0 | 0 | 6 | 0 |
| 2 | 0 | 1 | 0 | 1 | 4 | 1 |
| 3 | 1 | 0 | 0 | 0 | 3 | 0 |
| 4 to 63 | 1 | 0 | 0 | 1 | 4 | 1 |

The result pattern has bit 2 set, bit 3 clear and every bit from 4 to 63 set: that is `...11110100`, the pattern of `-12`. In C++ and Java the cast or the `long` reads it as `-12` directly. In Python, the pattern is the number `2^64 - 12`, its bit 63 is set, so we subtract `2^64` and get `-12`.

And Example 3: `2^63 - 1` (bits 0 to 62) three times, 5 three times, and `-2^63` (only bit 63) once. Bits 0 and 2 have count `3 + 3 = 6`, the other bits from 1 to 62 have count 3, and bit 63 has count 1. Only bit 63 survives, so the answer is `-2^63 = -9223372036854775808`. A solution that prints the unsigned pattern would print `9223372036854775808` instead, which is not even a valid `long long`.

> **Note:** "Count each bit modulo `k`" needs every other value to appear a multiple of `k` times. If the statement said "every other value appears 3 or 6 times", it still works. If it said "at least 2 times", it breaks. Always check what the counts are before you use a modulo trick.

**C++.**

```cpp
vector<unsigned long long> u(n);   // u[i] = (unsigned long long)a[i], the same 64-bit pattern
unsigned long long ans = 0;
for (int b = 0; b < 64; b++) {
    int cnt = 0;
    for (int i = 0; i < n; i++) cnt += (int)((u[i] >> b) & 1ULL);
    if (cnt == 0) continue;
    unsigned long long rem = cnt % 3;   // 0 or 1: bit b of the answer
    ans |= rem << b;                    // a 64-bit shift, never 1 << b on an int
}
long long res = (long long)ans;   // bit 63 becomes the sign bit again
```

**Java.**

```java
long ans = 0;
for (int b = 0; b < 64; b++) {
    int cnt = 0;
    for (int i = 0; i < n; i++) cnt += (int) ((a[i] >>> b) & 1L);
    if (cnt == 0) continue;
    long rem = cnt % 3;   // 0 or 1: bit b of the answer
    ans |= rem << b;      // a long shift, never 1 << b on an int
}
// ans is already signed: 1L << 63 is Long.MIN_VALUE
```

The `if (cnt == 0) continue;` line is not needed for correctness, because `0 % 3 = 0` sets nothing. It only skips the empty bits, which keeps the dry run below short.

**Why is it correct?** For each bit `b`, every tripled amount adds 0 or 3 to `cnt`, and the single amount adds its own bit `b`, 0 or 1. So `cnt % 3` is exactly bit `b` of the single amount. Doing it for all 64 bits rebuilds its full 64-bit pattern, and reading that pattern as two's complement gives back the signed amount.

**A neat follow-up you may meet: 2 variables instead of 64 counts.** Instead of counting each column separately, we can count all 64 columns at once, modulo 3, with 2 bit masks: `ones` holds the bits whose count so far is 1 mod 3, and `twos` the bits whose count is 2 mod 3. For each `x`: `ones = (ones ^ x) & ~twos; twos = (twos ^ x) & ~ones;`. At the end `ones` is the answer. It is one pass with `O(1)` memory, but it is hard to invent under pressure and easy to get wrong. The column count says the same thing in plain words, and it is fast enough here: `64 · 10^5 = 6.4 · 10^6` steps.

**Complexity boxes.** The brute force is `O(n^2)`. Sorting gives `O(n log n)`. A hash map gives `O(n)` average with `O(n)` extra memory. The column count is `O(64 · n)`, which is `O(n)` with a constant of 64, and it needs no map. We cannot beat `O(n)`, because the single amount can be anywhere and we must read every slip.

## Writing The Solution

If the column table is clear, the code is short. Sanity checks first:

- Is the loop over all 64 bits, `b = 0` to `63`, and not only 32?
- Is every shift that can reach bit 32 or more done on a 64-bit value (`1ULL`, `1L`, or a 64-bit `rem`)?
- Is the bit read with a shift that does not drag the sign in? (`unsigned` in C++, `>>>` in Java, the 64-bit mask in Python.)
- Is the count an `int`, started at 0 for every bit?
- Is the final pattern turned back into a signed number? (The cast in C++; nothing in Java; `ans - 2^64` in Python when bit 63 is set.)
- Is the input read fast? The largest piles have `10^5` numbers.

**Test it against a simple checker.** The hash map brute force is a perfect partner for a stress test: make random piles of 4 to 30 slips, with random signed amounts that include negatives and huge values, run both, and stop at the first difference. Make sure the random amounts reach past `2^32` and below 0; otherwise a 32-bit loop or an `int` shift passes every random test and fails the hidden ones.

**What the int shift looks like when it goes wrong.** Take the pile `7 2147483648 7 7`. The answer is `2^31 = 2147483648`. The Java line `ans |= 1 << b` reaches `b = 31` and ORs in the `int` `1 << 31 = -2147483648`. Widened to `long`, that is `0xFFFFFFFF80000000`, so it prints `-2147483648`. With the pile `0 4294967297 0 0` the answer is `2^32 + 1`; at `b = 32` the `int` shift `1 << 32` is `1 << 0 = 1`, so bit 32 is lost and it prints `1`. Nothing crashes and nothing warns.

[[code-tabs]]

The C++ and Java code match step by step: read the pile, then for each bit count the slips that have it, take the count modulo 3, and OR it into the answer at position `b`. Python does the same on the masked 64-bit patterns and fixes the sign at the end. The C version is the C++ program with `scanf` and `printf`. JavaScript has a special problem: a `Number` holds whole numbers exactly only up to `2^53`, so a 64-bit amount cannot be a `Number`. Our JavaScript reads each amount once as a `BigInt`, takes its 64-bit pattern with `BigInt.asUintN(64, x)`, and splits it into a low and a high 32-bit half stored in `Uint32Array`s. The counting then runs on plain 32-bit numbers with `>>>`, which is fast, and the 2 halves of the answer are joined back into a `BigInt` and read as signed with `BigInt.asIntN(64, ...)`.

## Testing / Reflection

Let's run the code on Sample 1. We watch each bit that is set on at least 1 slip: its count, the remainder, and the answer growing 1 bit at a time.

[[visual:thrice-seen-dry-run]]

Bit 0 has count 4, bit 1 has 6, bit 2 has 3, bit 3 has 4 and bit 4 has 4. The remainders 1, 0, 0, 1, 1 build the answer 1, 1, 1, 9, 25. Bits 5 to 63 are 0 on every slip, so they are skipped, and 25 is printed.

**Time complexity:** `O(64 · n)`: 64 passes over the pile, each `O(n)`. For `n = 10^5` that is `6.4 · 10^6` simple steps, against up to `10^10` for the brute force.

**Space complexity:** `O(n)` to hold the pile, because we read it once and scan it 64 times, and `O(1)` beyond that: 1 count and 1 answer. The 2-mask version reads each amount once and needs no array at all.

Interesting observations:

- **XOR is a count modulo 2.** Seeing it that way turns one trick into a family: modulo 3 for triples, modulo `k` for values that appear `k` times.
- **Bits are independent columns.** Many bit problems become easy once you stop looking at whole numbers and look at one column at a time.
- **Two's complement needs no special case.** The 3 copies of a negative amount have identical patterns, so the sign bit is counted like any other bit. Only the printing needs care.
- **The shift literal decides the width.** `1 << b`, `1LL << b` and `1L << b` look almost the same, and only the last 2 are safe for `b ≥ 31`.

How we tested it:

- The hash map brute force checked every small test, and every sample has an explanation you can follow by hand.
- Piles of 1 slip, including `0`, `-2^63` and `2^63 - 1`, check that the loop works when nothing is tripled.
- A pile where the answer is `2^31` and one where it is `2^32 + 1` catch the Java `int` shift.
- Piles with negative answers, `-1` and `-2^63` among them, catch printing the unsigned pattern.
- Piles where 2 tripled amounts share bits (Example 4 and most random tests) catch the XOR of everything.
- Piles of `10^5` slips with the single slip near the end catch the `O(n^2)` scan, which takes about 4 seconds on them.

Common mistakes:

- XORing everything, the trick for pairs.
- Looping over 32 bits instead of 64.
- Writing `1 << b` with an `int` literal, in C++ (undefined) or Java (wraps by `b % 32` and sign-extends at 31).
- Printing the unsigned pattern, so a negative answer comes out as `answer + 2^64`.
- In Python, testing bits of negative numbers without the 64-bit mask, then forgetting that the result has no sign.

Related problems in this chapter: `extra-parcel-code` (the XOR trick for a value that is extra once among pairs), `common-feature-flags` (per-bit counts over many masks, and why XOR cannot say "exactly one") and `signed-pattern-reader` (reading a bit pattern as a two's-complement signed value).

Interview follow-ups:

- **What if every other value appears `k` times?** Take each bit count modulo `k`. The proof is the same.
- **What if 2 values appear once and the rest twice?** XOR everything to get `x ^ y`, pick any set bit of it (for example the lowest, `d & -d`), and split the pile by that bit; each half is a "pairs plus one" pile.
- **Can you do it in one pass with `O(1)` memory?** Yes, with the `ones` and `twos` masks described above.
- **What if the single value appears twice and the rest 3 times?** Then the count modulo 3 is 2 for its bits: set bit `b` when `cnt % 3 == 2`.
- **What if the amounts were 128-bit?** Loop over 128 bits, with a 128-bit type for the answer (`__int128` in C++), or split each amount into two 64-bit halves.

**Revision card:** for each bit `b = 0..63`, count the values with bit `b` set; `count % 3` is bit `b` of the answer; set it with a 64-bit shift; bit 63 is the sign; XOR works only for pairs.

**When every value but one repeats `k` times, stop looking at whole numbers: count each bit column modulo `k`, and the single value is what is left.**
