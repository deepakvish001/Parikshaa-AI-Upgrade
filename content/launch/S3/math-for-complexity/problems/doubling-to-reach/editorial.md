## Problem

**A sapling is `a` cm tall today, and its height doubles every year. For each question, print the smallest number of years `k` after which the sapling is at least `b` cm tall, that is, the smallest k ≥ 0 with a · 2^k ≥ b.**

```
Input:
4
3 20
5 5
10 4
1 64

Output:
3
0
0
6
```

A sapling of 3 cm grows 3 → 6 → 12 → 24. After 2 years it is 12 cm, still short of 20. After 3 years it is 24 cm, so the answer is 3. A sapling of 5 cm is already 5 cm tall, so it needs 0 years. A sapling of 10 cm is already taller than 4 cm: again 0 years. A sapling of 1 cm needs 6 years, because 2^6 = 64 is exactly the target.

## Understand The Problem

Let's not jump to a solution. Let's read the problem slowly and ask questions first. This problem is short, but every word in it matters.

> **Note:** In an interview, read the stopping rule twice. "At least `b`" and "more than `b`" give different answers exactly when the sapling lands on `b`.

Break the statement into parts:

- **Height `a` today.** Year 0 is today. If a is already at least b, nothing has to grow and the answer is 0.
- **Doubles every year.** After k years the height is a · 2^k.
- **At least `b`.** We stop as soon as the height is equal to b or above it.
- **The smallest `k`.** Once the height reaches b it stays above b, because it only grows. So the first year that works is the answer.

The shape of the solution, before we know it:

```
years_needed(a, b) -> smallest k >= 0 with a * 2^k >= b
```

### Questions about the input

- How many questions? **From 1 to 10^5.**
- How large are `a` and `b`? **From 1 to 10^18.** That is above a 32-bit `int` (about 2.1 · 10^9) but below the signed 64-bit limit of about 9.2 · 10^18. So we need `long long` in C++ and `long` in Java.
- Can `a` be larger than `b`? **Yes.** Then the answer is 0.
- Can `a` be equal to `b`? **Yes.** The answer is 0 too, because "at least" includes "equal".
- Can `a` be 0? **No.** It is at least 1, so the height really grows and we always reach `b`.

### Questions about the output

- How large can the answer be? The worst case is the smallest sapling and the tallest target: a = 1 and b = 10^18. We know 2^10 = 1024 ≈ 10^3, so 2^60 ≈ 10^18. More exactly, 2^59 = 576460752303423488 is below 10^18, and 2^60 = 1152921504606846976 is above it. **So the answer is at most 60.**
- Is the answer ever "impossible"? **No.** Since a ≥ 1, the height keeps doubling and passes any `b`.

It helps to remember a few landmarks. Each one comes from 2^10 ≈ 10^3:

```
2^10 = 1024                  about 10^3
2^20 = 1048576               about 10^6
2^30 = 1073741824            about 10^9
2^40 = 1099511627776         about 10^12
2^50 = 1125899906842624      about 10^15
2^60 = 1152921504606846976   about 10^18
```

The answer is small, but the numbers inside are huge. Keep both facts in mind.

## Coming Up With The Solution

Let's try a few questions by hand.

**Example 1:** `a = 3, b = 20` → 3, 6, 12, 24 → 3 years.

**Why this example?** It is the normal case. The target is not a power of two times `a`, so the height jumps over it.

**Example 2:** `a = 5, b = 5` → 0 years.

**Why this example?** The sapling starts exactly at the target. A program that always grows at least once prints 1 here.

**Example 3:** `a = 10, b = 4` → 0 years.

**Why this example?** The sapling is already taller than the target. The loop must not run at all.

**Example 4:** `a = 1, b = 64` → 1, 2, 4, 8, 16, 32, 64 → 6 years.

**Why this example?** The height lands exactly on `b`. This is where "at least" and "more than" give different answers: 6 or 7.

**Example 5:** `a = 1, b = 576460752303423489` → 60 years.

**Why this example?** Here b = 2^59 + 1. After 59 years the height is 2^59, which is exactly 1 below the target. So we need one more year. A method that rounds numbers gets this wrong, as we will see.

Let's walk Example 1 slowly, year by year:

- Year 0: height = 3. Is 3 ≥ 20? No.
- Year 1: height = 6. Is 6 ≥ 20? No.
- Year 2: height = 12. Is 12 ≥ 20? No.
- Year 3: height = 24. Is 24 ≥ 20? Yes. Answer 3.

Now walk Example 4, where the height lands on the target:

- Year 0: height = 1. Is 1 ≥ 64? No.
- Years 1 to 5: height = 2, 4, 8, 16, 32. All below 64.
- Year 6: height = 64. Is 64 ≥ 64? Yes. Answer 6.

The test "≥" said yes at 64 itself. A test "greater than" would have said no and gone on to 128 in year 7.

Observations:

- We only ever compare the current height with `b`. We never need anything else.
- Each year the height doubles, so the number of years is about log2(b / a). From 1 cm to 10^18 cm takes only 60 years.
- Compare this with a plant that grows 1 cm a year. It would need b − a years, which can be about 10^18. Doubling turns a huge count into a tiny one. This is the main lesson of this chapter: **repeated doubling reaches any 64-bit number in at most about 60 steps.**

### Brute force

The most direct idea is to try k = 0, 1, 2, … in turn. For each k, compute a · 2^k from scratch and test it:

```
for each question (a, b):
    k = 0
    while a * 2^k < b:
        k = k + 1
    print k
```

How much work is this? There are at most 61 values of k to try. Computing 2^k from scratch takes up to k multiplications, so one question costs at most about 60 · 60 / 2 = 1800 multiplications. For 10^5 questions that is about 1.8 · 10^8 steps. It would pass in C++, but it does a lot of work again and again: 2^k is rebuilt from nothing every time, even though we just had 2^(k − 1).

There is also a hidden danger in C++ and Java. If you compute a · 2^k with `a * (1LL << k)` and keep going, you may compute a value above 9.2 · 10^18 before you stop. For example a = 10^18 and k = 4 gives 1.6 · 10^19, which overflows. As long as you stop at the first k with a · 2^k ≥ b, you never get that far. But the code has to be written with care.

In Python there is no overflow, so the brute force there is simple and safe. We use it to check the fast solution on small tests.

### Optimal

Don't rebuild the height every year. Keep it, and double it:

```
for each question (a, b):
    k = 0
    while a < b:
        a = a * 2
        k = k + 1
    print k
```

Each year costs 1 multiplication and 1 comparison. One question takes at most 60 rounds, so 10^5 questions take at most 6 · 10^6 rounds. That is tiny.

**Why is this correct?** After the loop has run j times, `a` holds the starting height times 2^j, and `k` equals j. The loop stops the first time `a` is at least `b`. So `k` is the first j with height · 2^j ≥ b, which is exactly what we want. If the height starts at b or above, the loop never runs and k = 0.

**How many rounds, at most?** Every round doubles `a`, and `a` starts at 1 or more. So after 60 rounds a ≥ 2^60 > 10^18 ≥ b, and the loop must have stopped by then. That bound does not depend on how many questions there are or on how far apart `a` and `b` are.

**Can `a * 2` overflow?** We only double when a < b. Since b ≤ 10^18, at that moment a < 10^18, so 2a < 2 · 10^18. That is far below the 64-bit limit of about 9.2 · 10^18. So the loop is safe in `long long` and `long` with no extra checks. Note that this works only because we test `a < b` before we double. The order of the test and the doubling matters.

Now the first tempting wrong turn. The answer is "the number of doublings from a to b", which sounds like a logarithm. So why not compute it in one line?

```
k = ceil(log2((double)b / a))
```

**But this gives the wrong answer!** A `double` stores only 53 bits of a number, about 16 exact digits. Our numbers have up to 19 digits. Take Example 5: b = 576460752303423489 = 2^59 + 1. The nearest `double` to b is exactly 2^59, because the "+ 1" is far below what 53 bits can keep. So the program sees b / a = 2^59, log2 gives exactly 59, and ceil gives 59. The true answer is 60.

The same thing happens with bigger `a`. Take a = 3 and b = 3 · 2^50 + 1 = 3377699720527873. The ratio b / a is a tiny bit above 2^50. The difference is lost when the division and the logarithm round their results, so the program prints 50 instead of 51. And even when the inputs fit exactly, `log2` itself may round a value just below a whole number up to that whole number.

Java makes this worse. It has no `log2`, so people write `Math.log(x) / Math.log(2)`. That is 2 roundings and a division. For x = 2^29 = 536870912 it gives 29.000000000000004, not 29. Then `Math.ceil` gives 30, but the right answer is 29. Each extra floating step is one more chance to land on the wrong side of a whole number.

> **Note:** Floating point is fine for estimates, like "about 60 doublings". It is not fine for exact answers near a boundary. When an answer must be exact, stay with whole numbers.

The second tempting wrong turn is the stopping test. It is easy to write `while (a <= b)`, thinking "keep growing until we pass b". That stops only when a is strictly above b. When the height lands exactly on b, it doubles once more:

- Example 2, a = 5, b = 5: it doubles to 10 and prints 1 instead of 0.
- Example 4, a = 1, b = 64: it goes up to 128 and prints 7 instead of 6.

On every other input it prints the right answer. That is why this bug hides so well: random tests rarely land exactly on b. Our tests include many questions with b = a · 2^k on purpose.

A third idea is to shrink the target instead of growing the sapling: halve `b` until it is at most `a`, and count the halvings. With floor division this is wrong too. Take a = 3 and b = 7. The halving goes 7 → 3 and stops after 1 step. But 3 · 2 = 6 is still below 7. The real answer is 2. Floor division threw away the remainder 1, and that remainder was exactly what made the target too far. The fix is to round up: a · 2^k ≥ b is the same as a · 2^(k − 1) ≥ ⌈b / 2⌉ when k ≥ 1. So halving with `(b + 1) / 2` gives the right answer. Check it on a = 3, b = 7: ⌈7 / 2⌉ = 4, still above 3, so 1 step. Then ⌈4 / 2⌉ = 2, now at most 3, so 2 steps. Answer 2, which is right. Doubling `a` needs no such care, which is why the reference doubles.

**The bit-length way.** There is also an exact one-step method that uses only whole numbers. First, a · 2^k ≥ b means 2^k ≥ b / a. Since 2^k is a whole number, this is the same as 2^k ≥ c, where c = ⌈b / a⌉ = (b + a − 1) / a in integer division. Now, the smallest k with 2^k ≥ c is the number of bits of c − 1. For example:

```
c = 1  ->  c - 1 = 0    = 0b0     ->  0 bits  ->  k = 0
c = 2  ->  c - 1 = 1    = 0b1     ->  1 bit   ->  k = 1
c = 7  ->  c - 1 = 6    = 0b110   ->  3 bits  ->  k = 3
c = 8  ->  c - 1 = 7    = 0b111   ->  3 bits  ->  k = 3
c = 9  ->  c - 1 = 8    = 0b1000  ->  4 bits  ->  k = 4
```

For Example 1, c = ⌈20 / 3⌉ = 7, so k = 3. That matches. In Python this is `(c - 1).bit_length()`. In C++ it is `c == 1 ? 0 : 64 - __builtin_clzll(c - 1)`, or `__lg(c - 1) + 1`. In Java it is `64 - Long.numberOfLeadingZeros(c - 1)`. These are O(1) and exact. Note that b + a − 1 can reach 2 · 10^18 − 1, which still fits in 64 bits. The loop is easier to read and fast enough, so the reference uses the loop.

## Writing The Solution

If the examples and the loop are clear, the code is short. Sanity checks first:

- Is the loop test **`a < b`**, not `a <= b`? (Examples 2 and 4.)
- Does the loop start with **k = 0**, so that a ≥ b prints 0?
- Are `a` and `b` **64-bit** (`long long`, `long`)? In JavaScript, are they `BigInt`? 10^18 is far above 2^53.
- Is there **no floating point** anywhere?
- Is the input read fast and exactly? In Java, `StreamTokenizer` reads numbers as `double`, which would turn 10^18 + 1 into a different number. The reference reads digits by hand. In C++, `ios::sync_with_stdio(false)` is enough.

[[code-tabs]]

The C++ and Java code is the same line by line, with `long long` in C++ and `long` in Java. The answer itself is at most 60, so it fits in an `int`. Python needs no care with sizes. JavaScript reads `a` and `b` as `BigInt`, since `Number` is exact only up to 2^53.

> **Note:** Here two different sizes live side by side: the answer is at most 60, but the heights reach 10^18. Pick a type for each value on its own.

## Testing / Reflection

Let's run the code on two questions, a = 3, b = 20 and a = 6, b = 6, and watch the height and the years.

[[visual:sapling-dry-run]]

The first question doubles 3 times: 3 → 6 → 12 → 24, and prints 3. The second question starts at the target, so the loop never runs and it prints 0.

**Time complexity:** O(log(b / a)) per question, which is at most 60 rounds. So O(60 · t) in all, about 6 · 10^6 simple steps for the largest input. The bit-length way is O(1) per question. A plant that grows by a fixed amount each year would need O(b − a) steps, up to 10^18.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **Doubling is fast.** From 1 to 10^18 is only 60 doublings. Any loop that doubles or halves a 64-bit value runs at most about 64 times.
- **The answer is tiny, the values are huge.** You need both an `int` (for k) and a 64-bit type (for the height).
- **Exact boundaries break floating point.** The log2 formula fails only when b is within a tiny distance of a · 2^k. That is exactly the kind of test a judge contains.

How we tested it:

- The brute force checked every small question.
- Questions with b = a · 2^k catch `a <= b`. Questions with b = a · 2^k + 1 and huge numbers catch `log2`. Targets that are odd catch floor halving.
- Why not just use random tests? A random `b` between 1 and 10^18 lands exactly on a · 2^k with a chance of about 60 in 10^18, which is never. Random tests alone would let 2 of our 3 wrong programs pass. Every special value has to be put in by hand or by a generator mode made for it.
- The largest answer, 60, is tested with a = 1 and b near 10^18, and the answer 0 with a = b and with a > b.

Common mistakes:

- Using `log2` with `double`, or `pow(2, k)` with `double`.
- Writing `a <= b` in the loop.
- Halving `b` with floor division.
- Reading 10^18 into an `int`, or into a `double` in Java.

Related problems in this chapter: `halving-steps` (counting halvings instead of doublings) and `knockout-rounds` (another count of how many times something doubles or halves).

Interview follow-ups:

- **What if the sapling triples every year?** The same loop works with `a = a * 3`. Now the overflow check needs care: 3a < 3 · 10^18 still fits in 64 bits, so the loop stays safe.
- **What if b could be 10^19?** Then b does not fit in a signed 64-bit type. Use `unsigned long long` in C++ (up to about 1.8 · 10^19), and then 2a can overflow even that. Instead of doubling, compare a with b / 2 rounded up: stop doubling when a ≥ ⌈b / 2⌉, then do the last check.
- **What if the question asks for the first year the sapling is strictly taller than `b`?** Then the loop test becomes `a <= b`. The bug from above is the right code for a different question. That is why reading the stopping rule carefully matters so much.
- **What if the sapling also loses 1 cm every year, so the height becomes 2a − 1?** For a = 1 it never grows, so the answer may not exist. Ask about the "no answer" case first, then loop with a limit.

**Revision card:** smallest k with a · 2^k ≥ b: loop `while (a < b) { a *= 2; k++; }` in 64-bit; at most 60 rounds; 2a < 2 · 10^18 is safe; never `ceil(log2(b / a))` in `double`; bit-length way: k = bits of ⌈b / a⌉ − 1.

**Doubling reaches 10^18 in 60 steps. Count the steps, keep the numbers whole, and stop exactly at the target.**
