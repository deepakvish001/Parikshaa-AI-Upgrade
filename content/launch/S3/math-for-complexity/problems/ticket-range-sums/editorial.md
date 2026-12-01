## Problem

**A ticket strip has every whole number printed on it in order, negative numbers too. For each piece cut from number `l` to number `r`, print the total l + (l + 1) + … + r.**

```
Input:
3
1 5
-3 4
7 7

Output:
15
4
7
```

The piece from 1 to 5 holds 1, 2, 3, 4, 5, and they add up to 15. The piece from −3 to 4 holds −3, −2, −1, 0, 1, 2, 3, 4. The negative numbers cancel the matching positive ones, and only 4 is left. The piece from 7 to 7 holds a single number, so its total is 7.

## Understand The Problem

Let's not jump to a solution. Let's read the problem slowly and ask questions first. Most mistakes in this problem come from not asking them.

> **Note:** In an interview, the first question here is "how wide can one piece be?" The second is "how big can the total get?" The first decides the speed of your idea. The second decides the type of your variables.

Break the statement into parts:

- **Every whole number, in order.** The strip goes …, −2, −1, 0, 1, 2, … with no gaps and no repeats.
- **A piece from `l` to `r`.** It holds every whole number x with l ≤ x ≤ r. Both ends are inside the piece.
- **The total of the piece.** Negative numbers take away from the total. So the total can be negative, zero or positive.
- **Many pieces.** There are `q` pieces, and each one gets its own line of output.

The shape of the solution, before we know it:

```
strip_total(l, r) -> l + (l + 1) + ... + r
```

### Questions about the input

- How many pieces? **From 1 to 10^5.**
- How far can `l` and `r` go? **From −10^9 to 10^9.** Both fit in a 32-bit `int`, since an `int` reaches about 2.1 · 10^9.
- Can `l` be equal to `r`? **Yes.** The piece then holds one number.
- Can `l` be greater than `r`? **No.** The statement promises l ≤ r, so a piece is never empty.
- How many numbers can one piece hold? **r − l + 1 of them.** For l = −10^9 and r = 10^9 that is 2 · 10^9 + 1 numbers.

### Questions about the output

- Can the total be negative? **Yes.** The piece from −4 to −1 has total −10.
- Can it be 0? **Yes.** Any piece from −a to a has total 0.
- How big can it get? Let's guess first. A piece from 1 to 10^9 holds 10^9 numbers, and on average a number there is about 5 · 10^8. So the total is about 10^9 · 5 · 10^8 = 5 · 10^17. We will make this exact later. It is far above an `int`, but below the 64-bit limit of about 9.2 · 10^18.

Now we know the two dangers: pieces can be very wide, and totals can be very large. Let's find the solution.

## Coming Up With The Solution

Let's try a few pieces by hand.

**Example 1:** `l = 1, r = 5` → 1 + 2 + 3 + 4 + 5 = 15.

**Why this example?** It is small enough to add in your head. We will use it to check every formula we find.

**Example 2:** `l = −3, r = 4` → −3 − 2 − 1 + 0 + 1 + 2 + 3 + 4 = 4.

**Why this example?** It crosses zero. The pairs (−3, 3), (−2, 2) and (−1, 1) cancel, and so does 0. A formula that only works for positive numbers fails here.

**Example 3:** `l = −4, r = −1` → −4 − 3 − 2 − 1 = −10.

**Why this example?** Every number is negative, so the total is negative. Also l + r = −5 is odd. Keep this one in mind; it will catch a wrong turn below.

**Example 4:** `l = 7, r = 7` → 7.

**Why this example?** The piece holds one number. A formula with a stray "+ 1" or "− 1" breaks here first.

**Example 5:** `l = 1, r = 10^9` → 500000000500000000.

**Why this example?** It is one of the two largest totals. It tells us which type we need.

Let's look at Example 1 closely, because it hides the whole idea. Write the numbers forwards, and under them write the same numbers backwards:

```
forwards:   1   2   3   4   5
backwards:  5   4   3   2   1
column sum: 6   6   6   6   6
```

Every column adds up to 6. That is no accident. Going right, the top row grows by 1 and the bottom row shrinks by 1, so each column sum stays the same. And 6 is just the first number plus the last number: 1 + 5.

There are 5 columns. So both rows together add up to 5 · 6 = 30. Each row is our total, and there are 2 rows. So the total is 30 / 2 = 15. That matches Example 1.

Observations:

- In every column, the two numbers add up to **l + r**.
- The number of columns is the number of numbers in the piece: **r − l + 1**.
- Both rows together give (l + r) · (r − l + 1). One row is half of that.

Does the trick survive negative numbers? Let's try Example 3, where every number is below zero:

```
forwards:   -4  -3  -2  -1
backwards:  -1  -2  -3  -4
column sum: -5  -5  -5  -5
```

Every column gives −5, which is again the first number plus the last. There are 4 columns, so both rows give 4 · (−5) = −20, and one row gives −10. The sign changed nothing. The trick only needs the numbers to go up by 1 each time.

### Brute force

The plain way is to add the numbers one by one:

```
for each piece (l, r):
    total = 0
    for x from l to r:
        total = total + x
    print total
```

This is clearly correct. The question is speed. Let's count the steps, as this chapter teaches.

One piece holds r − l + 1 numbers, so the inner loop runs r − l + 1 times. In the worst case that is 2 · 10^9 + 1 steps for a single piece. With 10^5 pieces it is about 2 · 10^14 steps.

A computer does roughly 10^8 to 10^9 simple steps per second. At 10^9 steps per second, 2 · 10^14 steps take 2 · 10^5 seconds. That is more than 2 days. Even one wide piece alone takes about 2 seconds in C++ and far longer in Python. The time limit is 1 second.

> **Note:** Count steps before you code. "r − l + 1 steps per piece, times q pieces" is a 5-second calculation, and it tells you the loop is dead before you write it.

You might try to speed the loop up. For example, add from both ends at once, two numbers per step. That halves the steps, but 10^14 steps is still far too many. A constant factor does not help when the count of steps grows with the width of the piece. We need a method whose work does not depend on the width at all.

So the brute force is right but hopeless. It is still useful: on small pieces it gives answers we can trust, and we use it to test the fast idea.

### Optimal

The forwards-and-backwards trick works for any piece, not only for 1 to 5. Let's prove it in general.

Let n = r − l + 1 be the number of numbers in the piece, and let T be the total. Write the piece forwards and backwards:

```
T = l       + (l + 1) + (l + 2) + ... + r
T = r       + (r - 1) + (r - 2) + ... + l
```

Add the two lines column by column. Column number i (counting from 0) holds l + i on top and r − i below. Their sum is (l + i) + (r − i) = l + r. The i cancels, so every column gives l + r. There are n columns, so:

```
2T = (l + r) * (r - l + 1)
T  = (l + r) * (r - l + 1) / 2
```

Nothing in this proof needs the numbers to be positive. Let's check it on our examples:

- Example 1: (1 + 5) · (5 − 1 + 1) / 2 = 6 · 5 / 2 = 15. Correct.
- Example 2: (−3 + 4) · (4 + 3 + 1) / 2 = 1 · 8 / 2 = 4. Correct.
- Example 3: (−4 − 1) · (−1 + 4 + 1) / 2 = −5 · 4 / 2 = −10. Correct.
- Example 4: (7 + 7) · 1 / 2 = 7. Correct.
- Example 5: (1 + 10^9) · 10^9 / 2 = 500000000500000000. Correct.

Each piece now takes a few arithmetic steps, whatever its width. That is O(1) per piece and O(q) for the whole input.

**Is the division by 2 always exact?** It must be, because T is a whole number. But let's see why directly, because it matters for the code. Call the two factors A = l + r and B = r − l + 1. Their sum is A + B = 2r + 1, which is odd. Two whole numbers with an odd sum can't both be even and can't both be odd. So exactly one of A and B is even, and the product A · B is always even. Dividing it by 2 leaves no remainder.

Let's see the rule on our examples:

```
 l    r    A = l + r   B = r - l + 1   the even one
 1    5        6             5              A
-3    4        1             8              B
-4   -1       -5             4              B
 7    7       14             1              A
```

Sometimes the even factor is A and sometimes it is B. We can't know in advance which one, and that is exactly why the order of the operations matters.

Now the tempting wrong turn. The product A · B is large, so you may want to make it smaller first and write `(l + r) / 2 * (r - l + 1)`. It looks the same on paper. **But this gives the wrong answer!** In C++ and Java, `/` on whole numbers throws away the fraction. When l + r is odd, (l + r) / 2 loses one half, and that half is then multiplied by the width:

- Example 1 survives by luck: 6 / 2 · 5 = 15, because 6 is even.
- Example 2 breaks: 1 / 2 = 0, so it prints 0 instead of 4.
- Example 3 breaks too: −5 / 2 is −2 in C++ and Java, because they round toward zero. So it prints −2 · 4 = −8 instead of −10.

Python's `//` rounds down instead, so −5 // 2 is −3, and it prints −12. That is a different wrong answer, but still wrong. The rule is simple: **multiply first, divide last.** Since the product is even, the last division is exact in every language and for every sign.

> **Note:** Dividing first is safe only when you know which factor is even. You could test `if A % 2 == 0`, but multiplying first in a 64-bit type is shorter and has no special case.

**Why not use `double`?** It is tempting to write the formula with floating point numbers. But a `double` keeps only 53 bits of a number, which is about 16 exact digits. Our totals have up to 18 digits. So a `double` would round 500000000500000000 to a nearby value, and the last digits would be wrong. Whole-number types keep every digit, so we stay with them.

**How big does the product get?** If we multiply first, we must be sure A · B fits. Here is a clean bound. Look at A + B = 2r + 1 ≤ 2 · 10^9 + 1. For a fixed sum, a product is largest when the two numbers are as close as possible. So A · B is at most about (10^9)^2 = 10^18. The exact worst piece is l = 0, r = 10^9 (or l = 1, r = 10^9). There A · B = 10^9 · (10^9 + 1) = 1000000001000000000, and the total is half of that, 500000000500000000. Negative totals mirror this: the piece from −10^9 to 0 gives −500000000500000000.

A signed 64-bit type holds up to 2^63 − 1 ≈ 9.2 · 10^18. So `long long` in C++ and `long` in Java are enough, with room to spare. An `int` is not: it overflows on the product, and even l + r = 2 · 10^9 is already above its limit of 2147483647.

There is one more trap in C++ and Java. If you read `l` and `r` as `int`, then `(l + r) * (r - l + 1)` is computed in `int`, even when you store it in a `long long`. Either read them as 64-bit numbers, or write `(long long)(l + r)`, or `1LL * (l + r) * (r - l + 1)`. The reference code reads them straight into 64-bit variables.

**A second way to see the formula.** Let S(n) = n(n + 1) / 2 be the total of 1, 2, …, n. Then the total from l to r is S(r) − S(l − 1). This works even for negative l, because S(n) − S(n − 1) = n holds for every whole number n. Both ways give the same answer. We use the first one because it needs one multiplication, not two.

## Writing The Solution

If the examples and the proof are clear, the code is short. Sanity checks first:

- Is the width **r − l + 1**, not r − l? (Example 4 has width 1.)
- Is every value **64-bit** before the multiplication (`long long`, `long`)? In JavaScript, is it a `BigInt`? The product can reach about 10^18, far above 2^53.
- Do you **multiply first and divide last**?
- Is the input read fast? There can be 10^5 lines. In C++ turn off sync with `ios::sync_with_stdio(false)`. In Java avoid `Scanner`; the reference reads bytes by hand, because `StreamTokenizer` turns numbers into `double`.
- Is the output built in one string and printed once?

[[code-tabs]]

The C++ and Java code is the same line by line. The only real choice is the type: `long long` in C++, `long` in Java. In Python, integers never overflow, and `//` is exact here because the product is even. In JavaScript, `Number` is exact only up to 2^53, so the reference turns `l` and `r` into `BigInt` before it multiplies.

> **Note:** A wrong type does not crash. It prints a confident, wrong number. Overflow bugs only show up on large tests, so always ask "how big?" before you pick a type.

## Testing / Reflection

Let's run the code on two pieces, −2 to 3 and 4 to 9, and watch the width, the pair sum and the total.

[[visual:strip-dry-run]]

The piece from −2 to 3 has width 6 and pair sum 1, so the total is 1 · 6 / 2 = 3. Dividing first would give 0. The piece from 4 to 9 has width 6 and pair sum 13, so the total is 13 · 6 / 2 = 39. Dividing first would give 6 · 6 = 36. In both pieces the pair sum is odd and the width is even. That is the parity rule from above at work.

**Time complexity:** O(1) per piece, O(q) in all, which is at most 10^5 short calculations. The loop was O(r − l + 1) per piece, up to 2 · 10^14 steps in all.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **The width of a piece did not matter at all.** A piece of 1 number and a piece of 2 · 10^9 + 1 numbers cost the same.
- **The answer was huge, but the work was tiny.** Small work does not mean small values. Check both, separately.
- **One of two neighbours is always even.** A and B differ by an odd number, so one of them is even. This is why the division is exact.

How we tested it:

- The brute force checked every small piece, including pieces with only negative numbers and pieces that cross zero.
- Tests with odd l + r catch dividing first. Tests with numbers near 10^9 catch `int`. Many wide pieces catch the loop.
- The two largest totals, 500000000500000000 and −500000000500000000, are tested on their own.

Common mistakes:

- Adding the numbers in a loop (too slow).
- Using `int` for the product, or reading `l` and `r` as `int` and multiplying them without a cast.
- Writing `(l + r) / 2 * (r - l + 1)`.
- Using r − l as the width.

Related problems in this chapter: `stair-sum-queries` (another sum of consecutive numbers that a formula answers in one step) and `divisor-multiples-sum` (where counting the steps of a double loop is the whole problem).

Interview follow-ups:

- **What if only the even numbers of the piece count?** Those numbers form a list with step 2. The same proof works for any list with a fixed step d: the total is (first + last) · (how many) / 2, where how many = (last − first) / d + 1.
  For example, the even numbers from 4 to 12 are 4, 6, 8, 10, 12. Here how many = (12 − 4) / 2 + 1 = 5, and the total is (4 + 12) · 5 / 2 = 40. Add them by hand to check: 4 + 6 + 8 + 10 + 12 = 40.
- **What if the total must be printed modulo 10^9 + 7?** Then divide first, safely: whichever of A and B is even, halve it, take both factors modulo 10^9 + 7 and multiply. Or multiply by the inverse of 2.
- **What if a piece could be empty, with l = r + 1?** Then B = 0 and the formula gives 0, which is the right total for no numbers. The formula needs no special case.
- **What about the total of the squares, l^2 + … + r^2?** The same idea works with a different base formula. The squares from 1 to n add up to n(n + 1)(2n + 1) / 6, and the total from l to r is that value at r minus that value at l − 1.
- **What if `l` and `r` could reach 10^18?** Then the product reaches about 10^36. Use `__int128` in C++, `BigInteger` in Java, or plain integers in Python.

**Revision card:** l + … + r = (l + r) · (r − l + 1) / 2; one factor is always even; multiply first in 64-bit, then divide; the largest total is 500000000500000000.

**A loop counts the work. A formula skips it. Count the steps first, and you will know which one you need.**
