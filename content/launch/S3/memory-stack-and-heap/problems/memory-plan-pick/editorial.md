## Problem

**We must store `n` yes/no flags in at most `M` MB, with 1 MB = 2^20 bytes. Three plans exist: an int array (4 bytes per flag), a byte array (1 byte per flag) and a bit array (8 flags per byte, so ceil(n / 8) bytes). For each question, print the first plan in the order INT, BYTE, BIT that fits, or NONE.**

```
Input:
4
1000000 256
100000000 256
1000000000 256
10000000000 256

Output:
INT
BYTE
BIT
NONE
```

256 MB is 268435456 bytes. 10^6 flags as `int` need 4 · 10^6 bytes: INT fits. 10^8 flags as `int` need 4 · 10^8 bytes, too many, but as bytes they need 10^8: BYTE. 10^9 flags need 10^9 bytes, too many, but as bits they need 125000000 bytes: BIT. 10^10 flags need 1250000000 bytes even as bits: NONE.

## Understand The Problem

Let's not jump to code. Let's read the problem slowly and ask questions first.

> **Note:** "Which layout fits?" is a real design question. Before you write `int seen[N]`, ask whether `char` or a bitset would do, and how much memory each one costs. This problem turns that habit into arithmetic.

Break the statement into parts:

- **Flags.** Each flag is yes or no, so 1 bit of information is enough. The plans differ only in how much space they waste.
- **INT.** 4n bytes. The simplest code: `int seen[n]`, or `int[] seen` in Java.
- **BYTE.** n bytes. `char` or `bool` in C++, `byte[]` or `boolean[]` in Java.
- **BIT.** ceil(n / 8) bytes. 8 flags share one byte. If n is not a multiple of 8, the last byte is only partly used, but it still costs a whole byte.
- **The limit.** L = M · 2^20 bytes. A plan fits if it needs **at most** L bytes.
- **The order.** Prefer INT, then BYTE, then BIT. A simpler plan wins whenever it fits.

The shape of the solution, before we know it:

```
pick(n, M) -> INT, BYTE, BIT or NONE
```

### Questions about the input

- How many questions? **From 1 to 10^4.**
- How large is `n`? **From 1 to 10^10.** That is more than 2^31 − 1 = 2147483647, so `n` itself does not fit in an `int`.
- How large is `M`? **From 1 to 1024.** So L is at most 1024 · 2^20 = 2^30 = 1073741824 bytes.
- Why would anyone need 10^10 flags? A classic case is a sieve that marks which numbers up to some bound are prime: one flag per number. Bounds of 10^8 or 10^9 are common, and then the layout decides everything.

### Questions about the output

- One word per question: `INT`, `BYTE`, `BIT` or `NONE`.
- Can NONE really happen? **Yes.** Even with M = 1024, a bit array holds at most 8 · 2^30 = 8589934592 flags, which is less than 10^10.
- What if a plan needs exactly L bytes? **It fits.**
- What if several plans fit? **Print the first one in the order.** For n = 10 and M = 1 all three plans fit easily, and the answer is INT, not BIT. The task is not "the smallest plan" but "the simplest plan that fits".

## Coming Up With The Solution

Let's try a few questions by hand. Take M = 256 first, so L = 268435456.

**Example 1:** `n = 10^6` → INT needs 4000000 bytes ≤ L → **INT**.

**Why this example?** It is the common case. A million flags as `int` take only about 4 MB.

**Example 2:** `n = 67108864` (that is 2^26) → INT needs 4 · 2^26 = 2^28 = L bytes → **INT**, exactly at the limit.

**Why this example?** It is the largest `n` for which INT fits with M = 256. A program that uses `<` instead of `≤` says BYTE here.

**Example 3:** `n = 268435456` (2^28) → INT needs 2^30, too many. BYTE needs 2^28 = L → **BYTE**.

**Why this example?** Again exactly at a border, this time the border of BYTE.

**Example 4:** `n = 2147483649` (2^31 + 1) → INT and BYTE are far too big. BIT needs ceil((2^31 + 1) / 8) = 2^28 + 1 bytes, one byte more than L → **NONE**.

**Why this example?** If you divide by 8 and round down, you get 2^28, which fits, and you print BIT. But the last flag needs its own byte. This is the most tempting wrong turn of the problem.

**Example 5:** `n = 10^10, M = 1024` → BIT needs 1250000000 bytes, more than 2^30 → **NONE**.

**Why this example?** It is the largest input. It shows that NONE happens even with the largest memory, and that every number here is far above an `int`.

Observations:

- Each plan fits up to a certain `n`. INT fits while 4n ≤ L, so while n ≤ L / 4. BYTE fits while n ≤ L. BIT fits while ceil(n / 8) ≤ L.
- These three borders grow: L / 4 < L < 8L. So as `n` grows, the answer moves from INT to BYTE to BIT to NONE, and never back.
- For M = 256 the borders are 67108864, 268435456 and 2147483648 flags.

Let's check this claim of "never back" properly, because the code relies on it. Suppose INT does not fit, so 4n > L. Could BIT fail while a later, bigger n makes it fit? No: ceil(n / 8) only grows when n grows. Each plan's size grows with n, so once a plan stops fitting, it never fits again for a bigger n. And because the plans are tried from the most expensive to the cheapest, the first plan that fits is the simplest one that fits.

Here is that picture for M = 256 as a number line:

```
n:   1 ........ 67108864 ........ 268435456 ........ 2147483648 ........ 10^10
     |---- INT ----|------- BYTE ------|-------- BIT --------|---- NONE ----|
```

### Brute force

What would a "real" brute force be? You could try to allocate each array and see whether the program crashes. Of course, that is not a method: a judge gives you one run, and a crash ends it. Memory must be planned with arithmetic before the program runs.

So our brute force is the safest arithmetic we can think of. For each plan, compute its size in bytes, turn it into MB as an exact fraction, size / 2^20, and compare it with M. For BIT, compute ceil(n / 8) with an exact fraction too. Python's `Fraction` and big integers never round and never overflow. This takes a few steps per question, it is plainly correct, and it is our checker.

### Optimal

We don't need fractions. Every size is a whole number of bytes, and L is a whole number too. So we compare whole numbers:

```
L = M * 1048576
if 4 * n <= L:           INT
else if n <= L:          BYTE
else if (n + 7) / 8 <= L: BIT
else:                    NONE
```

That is O(1) per question. Two details make it correct.

**Detail 1: ceil(n / 8) with whole numbers.** In C++ and Java, `n / 8` rounds down. To round up, we add 7 first. Why does `(n + 7) / 8` work? Write n = 8q + r with 0 ≤ r ≤ 7.

- If r = 0, then n + 7 = 8q + 7, and (8q + 7) / 8 rounds down to q. Correct: 8q flags need exactly q bytes.
- If r is 1 to 7, then n + 7 = 8q + (r + 7), and r + 7 is between 8 and 14. So (n + 7) / 8 rounds down to q + 1. Correct: the last r flags need one more byte.

Now the tempting wrong turn, from Example 4. You write `n / 8 <= L` for BIT, because "8 flags per byte" sounds like a division. **But this gives the wrong answer!** For n = 2147483649 and M = 256 it gives 268435456 ≤ 268435456, true, and prints BIT. The real bit array needs 268435457 bytes, one too many. Floor and ceil differ only when n is not a multiple of 8, and only at the border, but that is exactly where the judge tests.

> **Note:** "How many boxes of 8 do I need for n things?" is always ceil(n / 8). The whole-number form is (n + 7) / 8 in C++ and Java. In Python, write (n + 7) // 8 or -(-n // 8).

**Detail 2: 64-bit numbers.** n can be 10^10 and 4n can be 4 · 10^10. Both are far above an `int`. In C++ read `n` as `long long`, in Java as `long`. But it is not enough for `n` to be 64-bit. Every byte count must be 64-bit too.

Reading is the first place where it can go wrong. If you read 10^10 into an `int` with `cin`, the read fails. The variable becomes 2147483647, the stream stops reading, and every later question is read as garbage. In Java, `Integer.parseInt` throws an exception instead. Either way the program is wrong before it computes anything.

Here is how a half-careful program breaks. It reads `long long n`, then writes `int intBytes = 4 * n;`. The product is computed in 64 bits, but storing it in an `int` cuts it to its last 32 bits. For n = 2^30 and M = 1, 4n = 2^32, and its last 32 bits are all zero. So `intBytes` is 0, which is ≤ L, and the program prints INT for a plan that needs 4 GB. The correct answer is NONE: even the bit array needs 2^27 bytes, and L is only 2^20.

What makes this bug nasty is that it does not show on every test. Take the largest input, n = 10^10 and M = 1024. Cut to 32 bits, 4n becomes 1345294336 and n becomes 1410065408. Both are still above L = 1073741824, so INT and BYTE are rejected, as they should be. The bit count 1250000000 fits in an `int` unchanged and is above L too. So the buggy program prints NONE, which is correct, by luck. Only some values of n land on a small remainder. A test set with only "the largest input" would let this bug pass, which is why we test n = 2^30 on purpose.

> **Note:** A value is only as wide as the narrowest variable it passes through. Check the type of every variable that holds a byte count, not only the first one.

**A cleaner view: compare n with three borders.** We can turn every test into a test on `n` alone.

- 4n ≤ L is the same as n ≤ L / 4. L = M · 2^20 is a multiple of 4, so L / 4 is a whole number and nothing is lost.
- ceil(n / 8) ≤ L is the same as n ≤ 8L. Why? If n ≤ 8L, then n / 8 ≤ L, and since L is a whole number, rounding n / 8 up cannot pass L. If n > 8L, then n / 8 > L, and ceil(n / 8) ≥ n / 8 > L.

So the whole problem is:

```
if n <= L / 4:   INT
else if n <= L:  BYTE
else if n <= 8L: BIT
else:            NONE
```

Let's test it on our examples with M = 256, where L / 4 = 67108864, L = 268435456 and 8L = 2147483648. Example 2 has n = 67108864 = L / 4: INT. Example 3 has n = 268435456 = L: BYTE. Example 4 has n = 2147483649, one more than 8L: NONE. The borders give the same answers as the byte counts, as the proof says they must.

This form avoids the ceiling completely, which is a nice way to sidestep the trap. The reference code uses the byte counts instead, because they say what each plan costs, and that is the lesson of this problem.

**How is a bit array really stored?** Flag i lives in byte i / 8, at bit position i % 8. To set it: `a[i >> 3] |= 1 << (i & 7)`. To test it: `(a[i >> 3] >> (i & 7)) & 1`. You rarely write this by hand:

- C++ has `bitset<N>` (N fixed when you compile) and `vector<bool>`, which packs 8 flags per byte.
- Java has `java.util.BitSet`. It stores the bits in an array of `long`, so it uses ceil(n / 64) · 8 bytes: up to 7 bytes more than our BIT plan, which does not matter here.
- Java's `boolean[]` uses 1 byte per flag, so it is our BYTE plan, not BIT.

Why not always pick BIT, since it is the smallest? Because each read or write needs a shift and a mask, so it is a little slower, and the code is harder to read. The rule "use the simplest plan that fits" is how real code is written: spend memory you have, save memory only when you must.

## Writing The Solution

Sanity checks first:

- Are `n`, `M`, the limit and **every** byte count 64-bit (`long long`, `long`)?
- Is the limit `M * (1LL << 20)` in C++ or `M * (1L << 20)` in Java?
- Is the bit plan `(n + 7) / 8`, not `n / 8`?
- Are all three comparisons `<=`?
- Are the plans tried in the order INT, BYTE, BIT?
- Is the output built in one string and printed once? There can be 10^4 lines, which is not many, but it is a good habit.
- In JavaScript, 4n ≤ 4 · 10^10 is below 2^53, so `Number` is exact; `Math.ceil(n / 8)` is exact as well, because dividing by 8 never rounds a `Number` of this size.

[[code-tabs]]

> **Note:** The C++ and Java code is the same line by line. Only the 64-bit type differs: `long long` in C++, `long` in Java.

## Testing / Reflection

Let's run the code on the first sample and watch the limit and the three sizes. In all 4 questions the limit is the same, 268435456 bytes, so watch how the three sizes move past it one by one as n grows by a factor of 10 each time.

[[visual:flag-plan-dry-run]]

**Time complexity:** O(1) per question, O(t) in all.

**Space complexity:** O(1) besides the output. We never build any of the arrays.

Here are the three borders for a few limits:

```
M      INT up to     BYTE up to     BIT up to
1         262144        1048576        8388608
256     67108864      268435456     2147483648
1024   268435456     1073741824     8589934592
```

Let's also replay Example 4 the way the code does it. The limit is 268435456. The sizes are 8589934596 for INT, 2147483649 for BYTE and 268435457 for BIT. The first two are far above the limit, and the third is above it by exactly 1 byte. So all three tests fail, and the answer is NONE.

Interesting observations:

- **The bit array is 32 times smaller than the int array.** For yes/no data, `int` wastes 31 of its 32 bits.
- **Memory borders are powers of two.** With 1 MB = 2^20, every border here is M times a power of two. That makes good test cases easy to write.
- **The answer changes only 3 times.** As n goes from 1 to 10^10 for a fixed M, the answer is INT, then BYTE, then BIT, then NONE. All the difficulty sits at the 3 borders, so that is where the tests are.
- **Counting memory is counting.** No program here allocates anything. The skill is the arithmetic, done before you write the array.

How we tested it:

- The brute force checked every question with exact fractions.
- n exactly at L / 4, L and 8L, and one past each, for many M.
- n = 8L + 1 to 8L + 7, where floor and ceil disagree.
- n near 10^10 and n = 2^30, to catch 32-bit byte counts.

Common mistakes:

- Using n / 8 instead of (n + 7) / 8.
- Storing a byte count in an `int` after computing it in 64 bits.
- Using `<` instead of `≤`.
- Reading `n` into an `int`.

Related problems in this chapter: `grid-memory-check` (the byte count of one array) and `max-elements-in-limit` (the largest array that fits).

Interview follow-ups:

- **What if each flag had 3 states, not 2?** Then 1 bit is not enough. 2 bits per value gives 4 states, so 4 values per byte: ceil(n / 4) bytes. A tighter trick packs 5 values with 3 states into one byte, since 3^5 = 243 ≤ 256.
- **Which plan does `vector<bool>` use?** BIT: it packs 8 flags per byte. `vector<char>` is BYTE, and `vector<int>` is INT.
- **A prime sieve up to 10^9 in 256 MB.** As `int` it needs 4 · 10^9 bytes, almost 4 GB. As bytes it needs 10^9, almost 1 GB. As bits it needs 125000000 bytes, about 119 MB, and fits. This is exactly the BIT answer for n = 10^9, M = 256 from the sample. Store only the odd numbers and it halves again, to about 60 MB.
- **What if we also needed a count of the "yes" flags?** Keep one extra 64-bit counter. 8 bytes more does not change any answer here.
- **What if a judge counted 1 MB as 10^6 bytes?** Then L = M · 10^6. The method does not change at all; only the constant does. L / 4 is still a whole number, since 10^6 is a multiple of 4.
- **How large can n be for each plan with M = 256?** Read it from the table: 67108864, 268435456 and 2147483648 flags.

**Revision card:** L = M · 2^20; INT if 4n ≤ L, BYTE if n ≤ L, BIT if (n + 7) / 8 ≤ L, else NONE; every byte count in 64-bit.

**Spend the memory you have on simple code. Pack bits only when the simple plan does not fit, and count the last partial byte.**
