## Problem

**Meena's society lights a diya at every flat whose number is a multiple of 3 or a multiple of 5. For each question `n`, print how many of the numbers 1, 2, ..., `n` are divisible by 3 or by 5.**

```
Input:
2
15
10

Output:
7
5
```

For `n = 15` the marked numbers are 3, 5, 6, 9, 10, 12 and 15. That is 7 numbers. The number 15 is a multiple of both 3 and 5, but it is still 1 flat and gets 1 diya. For `n = 10` the marked numbers are 3, 5, 6, 9 and 10, so the answer is 5.

This problem is about a loop that cannot finish. The obvious solution walks from 1 to `n` and checks each number. But `n` can be 10^18. No computer walks 10^18 steps in a second, or in a lifetime. So we need an answer that does not depend on the size of `n` at all: a formula that takes the same tiny time for `n = 15` and for `n = 10^18`.

## Understand The Problem

Let's not jump to a solution. Let's read the problem slowly and ask questions first; it lowers the chance of a silly mistake.

> **Note:** In an interview, the constraint `n ≤ 10^18` is a strong hint. It says "you are not allowed to loop up to `n`". It also says "check your type, and check how you read the number".

Break the statement into parts:

- **"Divisible by 3 or by 5"** means at least one of the two. A number divisible by both, like 15 or 30, counts once, not twice.
- **We count numbers from 1 to `n`, both ends included.** If `n` itself is a multiple of 3 or 5, it counts.
- **Many questions.** Each question is separate, and each gets its own line.

The shape of the solution, before we know it:

```
answer(n) = how many x in 1..n have x % 3 == 0 or x % 5 == 0
```

### Questions about the input

- How large can `n` be? **Up to 10^18.** That is above the 32-bit limit 2147483647, so `n` needs `long long` in C++ and `long` in Java. It is also above 2^53, which matters for Java's `StreamTokenizer` and for JavaScript, as we will see.
- How many questions? **Up to 10^5.** So each answer must be very cheap, and the output should be built in one string.
- Can `n` be 1 or 2? **Yes.** Then nothing is marked, and the answer is 0.

### Questions about the size of the answer

The answer is at most `n`, so if `n` fits in 64 bits, the answer fits too. In fact it is a bit less than half of `n`. For `n = 10^18` it is 466666666666666667. A signed 64-bit type holds up to about 9.2·10^18, so there is plenty of room.

## Coming Up With The Solution

Let's try a few examples by hand.

**Example 1:** `n = 15` → 7.

**Why this example?** It is the first `n` that contains a number divisible by both 3 and 5. A solution that counts 15 twice prints 8 here.

**Example 2:** `n = 10` → 5.

**Why this example?** Here no number is divisible by both, so the simple sum of multiples of 3 (3 of them) and multiples of 5 (2 of them) happens to be right. A wrong solution can pass this one. That is why we never test with one example only.

**Example 3:** `n = 1` → 0.

**Why this example?** It is the smallest input. No number from 1 to 1 is a multiple of 3 or 5. The output must be 0, not an empty line.

**Example 4:** `n = 30` → 14.

**Why this example?** It has two numbers divisible by both, 15 and 30. Count by hand: 3, 5, 6, 9, 10, 12, 15, 18, 20, 21, 24, 25, 27 and 30. That is 14. Notice that 30 is twice 15 and 14 is twice 7. Keep that in mind; it will come back.

**Example 5:** `n = 10^18` → 466666666666666667, and `n = 10^18 − 1` → 466666666666666666.

**Why this example?** These two values differ by 1, and so do their answers. A program that reads `n` with rounding, through a `double`, sees two almost equal numbers as the same number, or as some other number nearby. Only exact reading gets both right.

### Brute force

The direct way follows the statement:

```
count = 0
for x = 1 to n:
    if x % 3 == 0 or x % 5 == 0:
        count = count + 1
```

It is correct. It is also the program we use to check our formula on small `n`. But let's count its steps. The loop runs `n` times for one question.

- For `n = 10^6`: 10^6 steps. Instant.
- For `n = 10^9`: 10^9 steps. About 10 seconds at about 10^8 simple steps per second.
- For `n = 10^18`: 10^18 steps. That is 10^10 seconds, more than 300 years.

And there can be 10^5 questions. Even if every `n` were only 10^9, the total would be 10^14 steps, about 10 days. This is not a little too slow. It is hopeless, and no faster computer can save it.

> **Note:** When `n` can be as large as 10^18, even O(n) is too slow. The only choices are O(1), O(log n) or O(√n) per question, and √(10^18) = 10^9 is already too slow for 10^5 questions. So the intended solution is almost surely O(1) or O(log n). The constraint tells you the complexity before you start.

So we need to count the marked numbers without visiting them.

### Optimal

**Step 1: count the multiples of one number.** How many multiples of 3 are there in 1..`n`? They are 3, 6, 9, ..., 3k, where 3k is the largest multiple that is at most `n`. So `k` is the largest whole number with `3k ≤ n`. That is exactly `floor(n / 3)`, which is what integer division `n / 3` gives in C++ and Java and `n // 3` gives in Python.

Check on `n = 10`: the multiples of 3 are 3, 6 and 9, and 10 / 3 = 3 (rounded down). The multiples of 5 are 5 and 10, and 10 / 5 = 2. Both match.

The same rule works for any `d`: there are `floor(n / d)` multiples of `d` in 1..`n`.

**Attempt: add the two counts.**

The first idea is: multiples of 3, plus multiples of 5. So `n / 3 + n / 5`.

**But this gives the wrong answer!** On `n = 15` it gives 5 + 3 = 8, but the true answer is 7. The number 15 is in both lists: it is the 5th multiple of 3 and the 3rd multiple of 5. So it was counted twice. On `n = 30` the same thing happens with 15 and 30, and the sum 10 + 6 = 16 is 2 too many. On `n = 10^18` it prints 533333333333333333, which is wrong by 66666666666666666.

Notice that the sample with `n = 10` does not catch this bug, because no number up to 10 is in both lists. That is exactly why a good test set has `n = 15`.

**Step 2: fix the double count.** Call `A` the set of multiples of 3 in 1..`n`, and `B` the set of multiples of 5. We want the size of "A or B". When we add the size of `A` and the size of `B`, every number in both sets is counted twice. So we subtract the numbers in both sets once:

`|A or B| = |A| + |B| − |A and B|`

This is called inclusion–exclusion: include both, then exclude the overlap.

**Which numbers are in both?** A number divisible by 3 and by 5 is divisible by 15, and the other way round. Why? If 3 divides `x` and 5 divides `x`, then `x = 3m`, and 5 divides `3m`. Since 5 shares no factor with 3, 5 must divide `m`. So `m = 5r` and `x = 15r`. So the overlap is exactly the multiples of 15, and there are `floor(n / 15)` of them.

The answer is:

`answer = n / 3 + n / 5 − n / 15`

Check on our examples:

- `n = 15`: 5 + 3 − 1 = 7. Right.
- `n = 10`: 3 + 2 − 0 = 5. Right.
- `n = 1`: 0 + 0 − 0 = 0. Right.
- `n = 30`: 10 + 6 − 2 = 14. Right.
- `n = 10^18`: 333333333333333333 + 200000000000000000 − 66666666666666666 = 466666666666666667. Right.

Let's also look at the numbers around 15, where the overlap first appears. For `n = 14`: 4 + 2 − 0 = 6. For `n = 15`: 5 + 3 − 1 = 7. For `n = 16`: 5 + 3 − 1 = 7. Going from 14 to 15, two of the three counts grow at the same moment: `n / 3` goes from 4 to 5 and `n / 5` goes from 2 to 3. Without the third count, the answer would jump by 2, as if 2 new flats got a diya. The term `n / 15` grows from 0 to 1 at the same moment and takes 1 of them back. So the answer grows by exactly 1, for the 1 new flat. Then from 15 to 16 none of the three counts change, and neither does the answer, because 16 is not marked.

> **Note:** The overlap of "multiple of `a`" and "multiple of `b`" is the multiples of the least common multiple of `a` and `b`, not always of `a · b`. For 3 and 5 they are the same, 15, because 3 and 5 share no factor. For 4 and 6 the overlap is the multiples of 12, not 24: the number 12 is a multiple of both 4 and 6.

**Why is 30 twice 15, and 14 twice 7?** The pattern of marked numbers repeats every 15. If `x` is marked, then `x + 15` is marked too, because adding 15 keeps both the remainder mod 3 and the remainder mod 5. So every full block of 15 numbers has exactly 7 marked numbers. This gives a second correct way: `7 · (n / 15)` plus a hand count of the last at most 14 numbers. Our brute solution uses exactly this idea, so that it can still check the huge tests. It is good to have two different correct methods that agree.

**Is there any overflow?** Every value we compute is at most `n`. The quotients `n / 3`, `n / 5` and `n / 15` are all smaller than `n`. Their sum before the subtraction is at most `n / 3 + n / 5`, which is about 0.53 · `n`. So with `n` in a 64-bit type, nothing overflows. The danger in this problem is not the arithmetic. It is the reading.

### Reading 10^18 exactly

The number has to get into the program without being changed.

- **C++:** read into `long long` with `cin` (with `ios::sync_with_stdio(false)` for speed) or `scanf("%lld")`. Reading into `int` would overflow at once.
- **Java:** read each line and use `Long.parseLong`. `Integer.parseInt` throws a `NumberFormatException` for any `n` above 2147483647, so the program crashes with a runtime error. `StreamTokenizer` is the other trap. It stores every number as a `double`, and a `double` has only 53 bits for its digits. Above 2^53, about 9·10^15, it cannot hold every whole number. When we fed 999999999999999999 to a `StreamTokenizer` program, it printed 466666666666666726 instead of 466666666666666666.
- **JavaScript:** `Number("999999999999999999")` is 10^18, for the same reason. Use `BigInt` for `n` and do the divisions with `3n`, `5n` and `15n`. BigInt division rounds toward zero, which for positive numbers is the same as rounding down.
- **Python:** `int` is exact for any size. Nothing to do.

## Writing The Solution

If the formula and the reading are clear, this part is easy. Sanity checks first:

- Is `n` read as **64-bit** and **exactly**? `long long` in C++; `Long.parseLong` in Java (never `Integer.parseInt`, never `StreamTokenizer` for these values); `BigInt` in JavaScript.
- Is the formula `n / 3 + n / 5 − n / 15`, with the minus?
- Is the division integer division, rounding down? In C++ and Java, `/` on whole numbers already does this for positive values. In Python use `//`, not `/`, because `/` gives a float.
- Is the output built in one string and printed once? With 10^5 lines that matters.

[[code-tabs]]

The output needs a little care as well. With 10^5 questions there are 10^5 lines to print. Printing each line on its own, with `endl` in C++ or `System.out.println` in Java, flushes the output again and again and can cost more than all the arithmetic. So each reference appends to one string (`string` in C++, `StringBuilder` in Java, a list joined at the end in Python and JavaScript) and prints it once.

In the C++ and Java references the formula sits in a small function `countMarked`. Each question calls it once, so each question costs 3 divisions, 1 addition and 1 subtraction.

## Testing / Reflection

Let's run the code on the sample, `n = 15` and then `n = 10`, and watch the three counts.

[[visual:fizz-dry-run]]

For `n = 15` the code finds 5 multiples of 3, then 3 multiples of 5, then 1 multiple of 15. It returns 5 + 3 − 1 = 7. For `n = 10` it finds 3, then 2, then 0, and returns 5. The output is 7 and 5, one per line.

Now think about the largest question, `n = 10^18`, without the visual. The function does the same 3 divisions: 333333333333333333, 200000000000000000 and 66666666666666666. It returns 466666666666666667 in the same tiny time as for `n = 15`. The brute force would have needed 10^18 steps.

What the hidden tests look at, so you can test your own code the same way:

- `n` = 14, 15 and 16, where the overlap first appears.
- `n` = 2147483647 and 2147483648, on both sides of the 32-bit limit. The answer for 2147483647 is 1002159035, which still fits in an `int`, but `n` = 2147483648 itself does not.
- `n` = 9007199254740993, which is 2^53 + 1, the first whole number a `double` cannot hold.
- Many values close to 10^18, and many questions in one test, to catch slow loops and slow input.

**Time complexity:** O(1) per question, so O(t) for all questions. Reading the input and building the output take more time than the arithmetic.

**Space complexity:** O(1) per question, besides the output string.

Interesting observations:

- **Count, do not visit.** `floor(n / d)` counts the multiples of `d` in 1..`n` without listing them. That one fact turns an O(n) loop into a single division.
- **"Or" means subtract the overlap.** Whenever you add two counts for "A or B", ask what is counted twice. Here it is the multiples of 15.
- **The constraint picked the method.** `n ≤ 10^18` rules out every loop up to `n`, and even up to √n for 10^5 questions. A formula was the only way.

Common mistakes:

- Looping from 1 to `n`: TLE for any large `n`.
- Forgetting `− n / 15`: wrong for every `n ≥ 15`.
- Using the product rule for the overlap with numbers that share a factor (for 4 and 6, it is 12, not 24).
- Reading `n` as `int`, or with `Integer.parseInt` in Java: overflow or a crash.
- Reading `n` with `StreamTokenizer` in Java or as a plain `Number` in JavaScript: silent rounding near 10^18.

Related problems in this chapter: `stacked-cups-total` (another loop replaced by a formula that takes the same time for any `n`) and `even-sum-pairs` (counting by groups instead of visiting every pair).

Interview follow-ups:

- **Divisible by 3, 5 or 7?** Inclusion–exclusion with three sets: add `n / 3 + n / 5 + n / 7`, subtract the pairs `n / 15 + n / 21 + n / 35`, then add back the triple `n / 105`. For `n = 105` that is 35 + 21 + 15 − 7 − 5 − 3 + 1 = 57.
- **Divisible by exactly one of 3 and 5, not both?** Take the "or" count and remove the overlap once more: `n / 3 + n / 5 − 2 · (n / 15)`. For `n = 15` that is 5 + 3 − 2 = 6: the 7 marked numbers without 15.
- **Count in a range `l..r` instead of `1..n`?** Use the same function twice: `answer(r) − answer(l − 1)`. The numbers up to `l − 1` are removed, and the rest are exactly `l..r`.
- **The sum of the marked numbers, not their count?** The multiples of 3 up to `n` add up to `3 · k(k + 1)/2` with `k = n / 3`. Do the same for 5 and 15 and use inclusion–exclusion again. For `n = 10^18` the sum is about 2.3·10^35, far beyond 64 bits, so it needs big integers or a modulus.

**Revision card:** the multiples of `d` in 1..`n` number `n / d` (rounded down). "Divisible by 3 or 5" is `n / 3 + n / 5 − n / 15` by inclusion–exclusion, O(1) per question. Read `n ≤ 10^18` as `long long` / `Long.parseLong` / `BigInt`, never `int`, `Integer.parseInt`, `StreamTokenizer` or a plain JS `Number`.

**When `n` is too large to walk through, count with division and correct the overlap.**
