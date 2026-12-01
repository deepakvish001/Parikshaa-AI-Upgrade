## Problem

**For each question `n e`, print the largest side `x` with `x^e ≤ n`, where `e` is 1, 2 or 3 and `n` can be as large as 9223372036854775807.**

```
Input:
6
10 2
16 2
27 3
26 3
1 3
7 1

Output:
3
4
3
2
1
7
```

10 blocks make a square of side 3, which uses 9 of them. Side 4 would need 16. With 16 blocks the square of side 4 fits exactly. 27 blocks make a cube of side 3, and 26 blocks are 1 short of it, so they only make a cube of side 2. 1 block is always a side of 1, and a row of 7 blocks has side 7.

The idea is an old friend: binary search on the answer. This problem is in this chapter because of the numbers. `n` goes up to 2^63 - 1, the very last value a signed 64-bit integer can hold. At that size the binary search you write without thinking breaks in 3 different ways. A product overflows, a midpoint overflows, and a `double` rounds. Each one gives a wrong answer or an endless loop, and none of them shows up on small tests.

## Understand The Problem

Let's not jump to code. First let's be sure what is asked.

Break the statement into parts:

- **A shape of side `x` needs `x^e` blocks.** A row needs `x`, a square `x · x`, a cube `x · x · x`.
- **We want the largest side that fits,** so `x^e ≤ n` and `(x + 1)^e > n`.
- **Every question is separate.** Nothing is carried from 1 question to the next.
- **The answer is never 0.** `n ≥ 1`, and a side of 1 needs only 1 block.

The shape of the solution, before we know it:

```
read q -> for each question: find the largest x with x^e <= n, without ever leaving 64 bits -> print all answers
```

> **Note:** In C++, `x^e` is not a power. The `^` operator is bitwise XOR, so `3^2` is 1. The statement uses `^` in the maths sense. In code, write the multiplication out, or better, avoid it, as we will see.

### Questions about the input

- How many questions? **From 1 to 10^4.** So each question may take about 100 steps, but not 10^9.
- How big is `n`? **From 1 to 9223372036854775807, which is 2^63 - 1.** It fits in `long long` in C++ and `long` in Java, with nothing to spare. Adding even 1 to the largest `n` overflows.
- What is `e`? **1, 2 or 3.** For `e = 1` the answer is `n` itself. That looks too easy to matter, but it is the case that breaks the midpoint, as we will see.
- How big is an answer? For a cube, at most 2097151, because 2097152^3 is exactly 2^63. For a square, at most 3037000499. For a row, the answer is `n`, so up to 9223372036854775807. The answer must be 64-bit too.

### Questions about the output

- How many lines? **Exactly `q`,** 1 side per question, in the input order.
- Is the output unique? **Yes.** `x^e` grows with `x`, so exactly 1 side is the largest that fits.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at small cases by hand and see what happens.

**Example 1:** the sample above, with the answers 3, 4, 3, 2, 1 and 7.

**Why this example?** It has a square just past a perfect square (10), a perfect square (16), a perfect cube (27) and a number just below one (26). The "exactly fits" cases check that we use `≤` and not `<`. The case 26 checks that we do not round up. 1 block checks the smallest answer.

**Example 2:**

```
4
999999999999999999 2
9223372036854775807 2
9223372036854775807 3
9223372036854775807 1
```

The answers are 999999999, 3037000499, 2097151 and 9223372036854775807.

**Why this example?** It is built to break the 3 traps. 999999999999999999 is 10^18 - 1, 1 less than the square of 1000000000. A `double` cannot hold it and rounds it to 10^18, so `sqrt` returns exactly 1000000000, which is 1 too many. The largest `n` makes the first middle of a search about 4.6 · 10^18, whose square is far past 64 bits. Its cube root as a `double` is exactly 2097152, again 1 too many. And for `e = 1` the answer is `n` itself, so `lo` climbs to the top of the range, where `lo + hi` overflows.

**Example 3:** `n = 1152921504606846975`, `e = 2`.

The answer is 1073741823.

**Why this example?** This `n` is 2^60 - 1. The square of 1073741824 = 2^30 is 2^60, 1 more than `n`. As a `double`, `n` becomes 2^60, the square root becomes exactly 2^30, and the cast prints 1073741824. Powers of 2 give clean, easy-to-check failures for floating-point roots.

**Example 4:** `n = 4611686018427387905`, `e = 1`.

The answer is 4611686018427387905.

**Why this example?** It is 2^62 + 1. A search for a row ends at `n`, so `lo` must climb past 2^62. Then `lo + hi` passes 2^63 - 1. With any `n` up to 2^62, `lo + hi` stays inside 64 bits, so the bug stays hidden. This is why the limit on `n` is the whole 64-bit range.

What do we notice?

- **The sides that fit form a prefix.** If `x` fits, every side below `x` fits too, since a smaller shape uses fewer blocks. So the sides are "fits, fits, ..., fits, does not fit, ..., does not fit". We want the last "fits".
- **The range of sides is huge.** For a row the answer can be about 9 · 10^18, so we cannot walk the sides 1 by 1.
- **The test "does `x` fit?" is where the danger is.** The search itself is simple. The danger is in computing `x^e` and the middle of the range.

But first let's build a slow solution that we fully trust.

### Brute force

Walk the sides from 1 upwards. Stop at the first side whose next side does not fit:

```
x = 1
while (x + 1)^e <= n:
    x = x + 1
print x
```

Why is it correct? `x = 1` always fits. The loop moves to `x + 1` only when `x + 1` fits, and it stops exactly when the next side does not fit. So `x` is the last side that fits.

How fast is it? It takes about `x` steps, where `x` is the answer. For a cube that is at most 2097151 steps, which is fine. For a square with `n = 2^63 - 1` it is about 3 · 10^9 steps, and for a row about 9 · 10^18. Our C++ version took about 10 seconds for just 1 square question with the largest `n`, against a limit of 1 second.

This walk still needs a safe "fits" test, the same one the fast solution uses. We write a different brute force as the Python checker: `math.isqrt` for squares, and a rounded `float` guess fixed by exact integer steps for cubes. Python integers never overflow, so it is plainly correct.

### Optimal

The sides that fit form a prefix, so we binary search the end of that prefix.

We keep 2 numbers, `lo` and `hi`, with this promise: **the answer is in `[lo, hi]`**. At the start `lo = 1`, because side 1 always fits, and `hi = n`, because `n^e ≥ n` and the answer is never above `n`. In each step we try a side `mid` strictly above `lo`:

- if `mid` fits, the answer is at least `mid`, so `lo = mid`;
- if it does not fit, the answer is below `mid`, so `hi = mid - 1`.

When `lo == hi`, the range holds 1 side, and that side is the answer.

Since we set `lo = mid` when `mid` fits, `mid` must be the **upper** middle, which is above `lo` whenever `lo < hi`. With the lower middle and `lo = 4`, `hi = 5`, the middle is 4. If 4 fits, `lo` stays 4 forever, and the loop never ends.

Let's run `n = 10`, `e = 2`:

| `lo` | `hi` | `mid` | does `mid` fit? | next |
|---|---|---|---|---|
| 1 | 10 | 6 | 36 > 10, no | `hi = 5` |
| 1 | 5 | 3 | 9 ≤ 10, yes | `lo = 3` |
| 3 | 5 | 4 | 16 > 10, no | `hi = 3` |
| 3 | 3 | | | answer 3 |

And `n = 27`, `e = 3`. The middles are 14, 7 and 4, and none fits: 64 is already past 27. Then `hi = 3`, the middle 2 fits (8 ≤ 27), and the middle 3 fits (27 ≤ 27). The answer is 3.

**Why is it correct?** The promise holds at the start. Each step keeps it: if `mid` fits, the answer is `mid` or larger, and it is still at most `hi`; if `mid` does not fit, no side from `mid` up fits, so the answer is at most `mid - 1`. Each step makes the range smaller, because `lo < mid ≤ hi`. So the loop ends with 1 side, and the promise says it is the answer.

**How fast is it?** Each step about halves the range, and the range starts with fewer than 2^63 sides. So there are at most 63 steps per question, and 6.3 · 10^5 steps for all 10^4 questions.

That is the algorithm. Now the 3 traps, each with its safe form.

### Trap 1: the product overflows

The natural test is `mid * mid <= n`. Take Example 2's first question, `n = 999999999999999999`. The first middle is 500000000000000000. Its square is 2.5 · 10^35, but a 64-bit integer holds only up to about 9.2 · 10^18. In Java the product wraps around to some meaningless value. In C++ it is undefined behaviour, and in practice it also wraps. The search then makes wrong moves. Our Java version of this ended at 52636401108727944 instead of 999999999.

`long long` does not save us here. The variables are already 64-bit. The true value simply does not fit in 64 bits.

**The safe form: divide instead of multiply.** For positive integers `x` and `n`, with `/` meaning integer division that rounds down:

```
x * x <= n       exactly when   x <= n / x
x * x * x <= n   exactly when   x <= n / x / x
```

Why is the first line true? If `x ≤ n / x`, multiply both sides by `x`: `x · x ≤ x · (n / x) ≤ n`, since rounding down only makes `n / x` smaller. In the other direction, if `x · x ≤ n`, then `x ≤ n / x` as real numbers. `x` is a whole number, and the largest whole number not above the real `n / x` is the rounded-down `n / x`, so `x ≤ n / x` holds for integer division too. For the cube, apply the same rule twice: `x^3 ≤ n` means `x^2 ≤ n / x`, which means `x ≤ (n / x) / x`. A division never makes a number bigger, so nothing can overflow.

Let's check it on the dangerous middle. For `mid = 500000000000000000` and `n = 999999999999999999`, `n / mid` is 1, and 500000000000000000 ≤ 1 is false. So `mid` does not fit, which is right.

There are 3 other safe forms, and each is good to know:

- **Bound `hi` first.** For a square, the answer is at most 3037000499, and the square of that fits in 64 bits. So with `hi = min(n, 3037000499)` the product `mid * mid` never overflows. For a cube use 2097151. It works, but you must get the bound exactly right, and the bound changes with every problem.
- **A wider type in C++.** `(__int128)mid * mid <= n` computes the product in 128 bits. GCC and Clang have it; MSVC does not.
- **A checked product in Java.** `Math.multiplyExact(mid, mid)` throws an `ArithmeticException` on overflow instead of wrapping. You catch it and treat it as "does not fit". It is clear, but slow if it throws often.

> **Note:** Overflow in a comparison is the worst kind of bug. The program does not crash. It just compares the wrong numbers and keeps going, so the answer is wrong only on the largest tests.

### Trap 2: the midpoint overflows

The textbook middle is `(lo + hi) / 2`, or `(lo + hi + 1) / 2` for the upper middle. Both form `lo + hi` first. When both are large, that sum passes 2^63 - 1.

For a square or a cube, `lo` stays small, below about 3 · 10^9, so `lo + hi` fits. But for a row, `e = 1`, the answer is `n`, and the search must push `lo` all the way up to it. Take `n = 9223372036854775807`. At the very first step, `lo + hi + 1` is 2^63 + 1. That wraps to -9223372036854775807, and the middle becomes -4611686018427387903. A negative middle is at most `n`, so it "fits", and `lo` becomes negative. From there `lo` jumps between a positive and a negative number, coming closer to about 3.07 · 10^18 from both sides, but it never meets `hi`. The loop never ends. Our Java version ran until the time limit.

**The safe form:** `lo + (hi - lo + 1) / 2`. Here `hi - lo + 1` is at most `n`, because `lo ≥ 1`, and adding half of it to `lo` gives a number at most `hi`. No step can pass `hi`, so no step can overflow. For the lower middle, write `lo + (hi - lo) / 2`.

In Java there is one more safe form for non-negative values: `(lo + hi) >>> 1`. The sum may wrap into the sign bit, but `>>>` shifts in a 0 from the left, so it reads the 64 bits as an unsigned number. That gives the right middle. C++ has no `>>>`, so use the subtraction form there.

> **Note:** The midpoint bug sat for years in a famous library's binary search, on arrays of more than 2^30 elements. It shows up only when both ends of the range are large, and that is exactly when the tests are hardest to write by hand.

### Trap 3: the root in a `double`

Why search at all? `sqrt(n)` and `cbrt(n)` exist. The problem is the type. A `double` has 53 bits for its digits, and `n` has up to 63. So a large `n` is rounded **before** the root is taken.

- `n = 999999999999999999` becomes exactly 10^18 as a `double`. Its square root is exactly 1000000000. The cast prints 1000000000, and the right answer is 999999999.
- `n = 2^60 - 1` becomes 2^60, and `sqrt` gives exactly 2^30 = 1073741824, again 1 too many.
- `n = 2^63 - 1` becomes 2^63, and `cbrt` gives exactly 2097152, 1 too many.

The errors are always near perfect powers, and always by 1. That makes them easy to miss in a few random tests.

**The safe form:** use the `double` only as a guess, then fix the guess with exact integer steps:

```
x = (long long) sqrtl(n)          // a guess, maybe off by 1
while (x > 0 && x > n / x) x--;   // too big: step down
while (x + 1 <= n / (x + 1)) x++; // too small: step up
```

The 2 loops use the safe division test, so they are exact, and they run at most a couple of times. This is fast and correct, but it has 3 lines that are easy to get subtly wrong. The binary search with safe forms is easier to trust.

> **Note:** `long double` in C++ on x86 Linux has 64 bits of digits, so `sqrtl` is often exact for 63-bit numbers. But the size of `long double` depends on the compiler and the machine, and Java has nothing like it. Do not lean on it without the fix-up loops.

### The safe search in C++ and Java

Here is the core, the same in both languages apart from the names of the types:

```cpp
long long side(long long n, int e) {
    long long lo = 1, hi = n;
    while (lo < hi) {
        long long mid = lo + (hi - lo + 1) / 2;
        bool fits = mid <= (e == 1 ? n : e == 2 ? n / mid : n / mid / mid);
        if (fits) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}
```

In Java, `long` replaces `long long` and `boolean` replaces `bool`. Read the input with `Long.parseLong`, which reads 9223372036854775807 exactly. `Integer.parseInt` would throw a `NumberFormatException` on it. In C++, `cin >> n` into a `long long` reads it exactly too.

In JavaScript a `Number` is exact only up to 2^53, about 9 · 10^15. `Number("999999999999999999")` gives 1000000000000000000, the same rounding as the `double`. So read every `n` with `BigInt(...)` and do the whole search in `BigInt`. `BigInt` never overflows, and its division rounds down for positive values, so the same safe forms work. Python integers also never overflow, but we keep the same forms there too, so the code matches the other languages line by line.

### Testing the search on your own machine

Random tests are weak here. A random `n` between 1 and 2^63 - 1 is almost never next to a perfect square, so the `double` root passes it. And it is above 2^62 only half the time, and with `e = 1` only a third of that. So build the hard cases on purpose. 3 small habits catch all 3 traps.

**Test the edges of the type.** Always run the largest value the type can hold, with every shape. For this problem that is 1 line each: `9223372036854775807 1`, `9223372036854775807 2` and `9223372036854775807 3`. This single input catches the overflowing product and the overflowing middle.

**Test around perfect powers.** For a few large `x`, print `x^e - 1`, `x^e` and `x^e + 1`, computed in Python, where nothing overflows. The answers must be `x - 1`, `x` and `x`. A rounded root fails on the first of the 3.

**Compare against an exact checker.** Python's `math.isqrt` is exact for any size. Run your program and the checker on a few thousand such numbers and stop at the first difference:

```
for i in $(seq 1 300); do
    python3 gen.py $i > in.txt
    ./main < in.txt > a.txt
    python3 brute.py < in.txt > b.txt
    cmp -s a.txt b.txt || { echo "differs on seed $i"; break; }
done
```

If your search loops forever on some input, the stress loop stops there too, and that seed is your test case.

### The tempting wrong turns

**Wrong turn 1: `mid * mid <= n` with `hi = n`.** It is the most natural line to write, and it passes every small test.

**But this gives the wrong answer!** For `n = 999999999999999999` the first middle is 5 · 10^17, and its square wraps around. The search ends at 52636401108727944 instead of 999999999.

**Wrong turn 2: the safe test with `(lo + hi + 1) / 2`.** It looks like only the test was dangerous. But for `e = 1` and `n = 2^63 - 1`, `lo + hi + 1` wraps, the middle turns negative, and the loop never ends. Any `n` above 2^62 with `e = 1` does this.

**Wrong turn 3: `(long long) sqrt((double) n)` and `cbrt`.** No search, 1 line. It prints 1000000000 for `n = 10^18 - 1`, and 2097152 for the cube root of `2^63 - 1`.

**Wrong turn 4: walk the sides 1 by 1.** Correct, but about 3 · 10^9 steps for 1 square question with the largest `n`, and 9 · 10^18 for a row.

**Wrong turn 5: `pow(mid, e) <= n`.** `pow` works in `double`, so it has the rounding of trap 3. And `mid^e` in C++ is XOR, which compiles and gives nonsense.

**Wrong turn 6: `hi = n + 1` as an exclusive end.** For `n = 2^63 - 1`, `n + 1` itself overflows to the most negative number, the loop `while (lo < hi)` never runs, and the program prints a tiny wrong side.

## Writing The Solution

The plan is clear, so the code is short. Sanity checks first:

- Are `n`, `lo`, `hi`, `mid` and the answer all 64-bit?
- Is the middle `lo + (hi - lo + 1) / 2`, the upper middle with no `lo + hi`?
- Does the test divide, and never multiply?
- Is it `lo = mid` when `mid` fits, and `hi = mid - 1` when it does not?
- Is `n` read with `Long.parseLong` in Java and `BigInt` in JavaScript?
- Are all answers printed once at the end?

[[code-tabs]]

The C++ and Java code match line by line: a `side` function with `lo = 1` and `hi = n`, the safe middle, the division test, and a `main` that reads `q` and the questions and prints all answers once. C++ collects the answers in a `string`, and Java in a `StringBuilder`. Python does the same search on its own integers. JavaScript does it in `BigInt`. C reads with `scanf("%lld")` and writes into 1 buffer.

## Testing / Reflection

Let's run the Python reference on 2 small questions, 10 blocks for a square and 27 blocks for a cube, and watch the range shrink.

[[visual:side-search-dry-run]]

For 10 blocks the search tries 6, which does not fit, then 3, which fits, then 4, which does not. The range closes on 3. For 27 blocks it tries 14, 7 and 4, which are all too big, then 2 and 3, which both fit. The range closes on 3 again. In every frame the test is a division, so no value in the search is larger than `n`.

**Time complexity:** O(q · log n), at most 63 steps per question, so about 6.3 · 10^5 steps in all. The walk 1 by 1 is O(answer) per question, up to 9 · 10^18 steps.

**Space complexity:** O(1) per question, plus the output.

Interesting observations:

- **"The answer is a prefix" is the whole reason binary search works.** Find the monotone yes/no question first, and the search is mechanical.
- **Keep every value between the ends of the range.** `lo + (hi - lo + 1) / 2` and `n / mid` never form a number bigger than `n`. That is the general rule for staying inside 64 bits.
- **A trivial case can be the dangerous one.** `e = 1` has an obvious answer, yet it is the only shape that drives `lo` high enough to overflow the middle.
- **Floating point and large integers do not mix.** Above 2^53, a `double` cannot even store the input exactly.

How we tested it:

- The brute force, with `math.isqrt` and exact cube fix-ups, checked every test.
- The largest `n`, 2^63 - 1, with all 3 shapes, catches the overflowing product and the overflowing middle.
- Rows with `n` just above 2^62 and near the top run the textbook middle into an endless loop.
- Perfect squares and cubes, each with its neighbours 1 below and 1 above, near the top and near 10^18 and 2^60, catch the `double` root and any `<` written instead of `≤`.
- 10^4 questions with `n` in the last 10^6 values below the top make the walk 1 by 1 run out of time.
- Small random tests compare every shape against the checker.

Common mistakes:

- `mid * mid <= n` or `mid * mid * mid <= n` with a large `hi`.
- `(lo + hi) / 2` when both ends can be near 2^63.
- `hi = n + 1` for the largest `n`.
- `sqrt`, `cbrt` or `pow` on a `double`, with no fix-up.
- `x^e` in C++, which is XOR.
- The lower middle with `lo = mid`, which loops forever on a range of 2.
- `Integer.parseInt` in Java, or `Number` in JavaScript, for `n`.

Related problems in this chapter: `product-limit-check` (deciding whether a product passes a limit without computing it) and `epsilon-price-match` (comparing values that a `double` stores only roughly).

Interview follow-ups:

- **What if `e` can be any number from 1 to 63?** The test becomes "divide `n` by `mid`, `e - 1` times, and compare `mid` with what is left". Stop early once the quotient is 0. The search is the same, at most 63 · 63 divisions per question.
- **What if we want the smallest `x` with `x^e ≥ n`?** Find the largest `y` with `y^e ≤ n`. If `y^e == n`, the answer is `y`; otherwise it is `y + 1`. Check `y^e == n` with the same divisions: `n % y == 0`, and so on.
- **What if `n` were unsigned, up to 2^64 - 1?** Use `unsigned long long` in C++. Java has no unsigned `long`, but `Long.divideUnsigned` and `Long.compareUnsigned` read a `long` as unsigned.
- **Why not just use `__int128` everywhere?** It works in C++ with GCC, but it is not standard C++, and it does not help in Java. The division form works in every language.

**Revision card:** binary search the side in `[1, n]`, because the sides that fit form a prefix; the middle is `lo + (hi - lo + 1) / 2` with `lo = mid` on a fit, never `(lo + hi + 1) / 2`, since for `e = 1` `lo` climbs near `n`; the test is `mid ≤ n / mid` or `mid ≤ n / mid / mid`, never `mid * mid`, since the first middle is about `n / 2`; no `sqrt` or `cbrt` on a `double`, since 10^18 - 1 rounds to 10^18; `^` in C++ is XOR; `BigInt` in JavaScript; O(q · log n).

**Keep every number you form between 1 and `n`: divide instead of multiply, add half the gap instead of both ends, and a binary search stays correct all the way to 2^63 - 1.**
