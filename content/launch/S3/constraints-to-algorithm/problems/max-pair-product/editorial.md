## Problem

**You are given `n` whole numbers between −10^9 and 10^9. Print the largest product a_i · a_j over two different positions i < j.**

```
Input:
7
4 -9 7 -6 1 5 -11

Output:
99
```

The two largest numbers are 7 and 5, and 7 · 5 = 35. But the two smallest, −11 and −9, give (−11) · (−9) = 99, which is bigger. A minus times a minus is a plus.

## Understand The Problem

Let's not jump to a solution. Let's read the problem slowly and ask questions first; it lowers the chance of a silly mistake.

> **Note:** This problem has two separate dangers. The size of `n` decides the speed you need. The size of the values decides the type you need. Check both before you write a line.

Break the statement into parts:

- **Two different positions.** i < j. A number is not multiplied by itself, unless it appears twice.
- **Values can be negative.** So the largest product is not always made of the largest values.
- **The largest product.** It can be positive, zero, or even negative.
- **i < j or i ≠ j makes no difference here.** a_i · a_j = a_j · a_i, so each pair is counted once either way.

The shape of the solution, before we know it:

```
best_product(a) -> max over i < j of a[i] * a[j]
```

### Questions about the input

- How large is `n`? **Up to 2 · 10^5**, and at least 2.
- How large are the values? **From −10^9 to 10^9.** Each one fits in a 32-bit `int`.
- Can values repeat? **Yes.** Then a value can be used twice, once from each position.
- Can a value be 0? **Yes.**

### Questions about the output

- What is the largest answer? **10^18**: 10^9 · 10^9, or (−10^9) · (−10^9).
- What is the smallest answer? **−10^18**, when n = 2 and the two values are −10^9 and 10^9. There is no other pair, so that negative product is the answer.
- Does 10^18 fit in an `int`? **No.** An `int` stops at about 2.1 · 10^9. It fits in a 64-bit `long long` / `long`, whose largest value is about 9.2 · 10^18.
- In JavaScript, a plain number is exact only up to 2^53, about 9 · 10^15. The product needs `BigInt`.

Now turn the constraints into a speed limit, the way the lesson did.

| Idea | Steps at n = 2 · 10^5 | Time at 10^8 per second |
|---|---|---|
| every pair, O(n²) | about 2 · 10^10 | about 200 seconds |
| sort, O(n log n) | about 3.6 · 10^6 | about 36 ms |
| one pass, O(n) | 2 · 10^5 | about 2 ms |

The lesson's table says n up to 10^5 to 10^6 needs O(n log n) or better. We will find both an O(n log n) way and an O(n) way.

## Coming Up With The Solution

Let's try a few examples by hand.

**Example 1:** `4 -9 7 -6 1 5 -11` → 99.

**Why this example?** It is the sample. The two largest give 35, but the two smallest give 99. A solution that only looks at the largest values prints 35.

**Example 2:** `-10 -9 1 2` → 90.

**Why this example?** It is the smallest list that shows the same trap clearly: 2 · 1 = 2, but (−10) · (−9) = 90.

**Example 3:** `-1 -2 -3` → 6.

**Why this example?** Every value is negative. The two largest are −1 and −2, with product 2. The two smallest are −3 and −2, with product 6. It also breaks a solution that starts "the largest value so far" at 0: no value here is that large, so it never gets replaced.

**Example 4:** `-5 3` → −15.

**Why this example?** n = 2, so there is only one pair, and its product is negative. Later we will see that this is the only way to get a negative answer.

**Example 5:** `1000000000 -3 999999999` → 999999999000000000.

**Why this example?** The product is about 10^18. In 32-bit arithmetic it wraps around and prints a nonsense number, here 1808348672. It tests the type of the product, not only of the values. A 32-bit product keeps only the last 32 binary digits of the true answer, so the printed number has no visible link to the real one.

**Example 6:** `-5 0 5` → 0.

**Why this example?** The two largest give 0 · 5 = 0, and the two smallest give (−5) · 0 = 0. The pair (−5, 5) gives −25. Zero is the best we can do, and both candidates find it.

Observations:

- The largest product comes from **two big positives** or **two big negatives** (big in size).
- "Big negatives" means the **smallest** values: −11 is smaller than −9, and both are smaller than everything else.
- So only 4 values matter: the two largest and the two smallest.

### Brute force

Try every pair:

```
best = a[0] * a[1]
for i from 0 to n - 1:
    for j from i + 1 to n - 1:
        best = max(best, a[i] * a[j])
print best
```

It is correct: every pair is checked once, and starting `best` at a real product means no guessed value. Count its steps: n(n − 1) / 2, about 2 · 10^10 for n = 2 · 10^5. At 10^8 steps per second, that is about 200 seconds.

> **Note:** Even on the brute force, the product needs 64 bits. In C++ `a[i] * a[j]` with `int` values is an `int` product, and it wraps before it reaches `best`. Write `1LL * a[i] * a[j]`, or store the values as `long long`. In Java use `(long) a[i] * a[j]`, or a `long[]`.

### Better: sort first

Sort the list. The two largest values are now the last two, and the two smallest are the first two. The answer is the larger of 2 products:

```
sort a
print max(a[n-1] * a[n-2], a[0] * a[1])
```

For Example 1, sorted: −11 −9 −6 1 4 5 7. The candidates are 7 · 5 = 35 and (−11) · (−9) = 99. The answer is 99. This costs O(n log n), about 3.6 · 10^6 steps, which is fine for the time limit.

The same 2 lines handle the other examples. Example 2 sorted is −10 −9 1 2: the candidates are 2 · 1 = 2 and (−10) · (−9) = 90, so 90. Example 3 sorted is −3 −2 −1: the candidates are (−1) · (−2) = 2 and (−3) · (−2) = 6, so 6. Example 4 has n = 2, so both candidates are the same pair: (−5) · 3 = −15.

### Optimal

We do not need the whole list sorted. We only need 4 values: the two largest and the two smallest. We can keep them while reading the list once.

Keep `hi1 ≥ hi2`, the two largest values so far, and `lo1 ≤ lo2`, the two smallest. Start them from the first 2 values. Then, for each new value x:

- If x > hi1, the old `hi1` becomes `hi2`, and x becomes `hi1`.
- Otherwise, if x > hi2, x becomes `hi2`.
- If x < lo1, the old `lo1` becomes `lo2`, and x becomes `lo1`.
- Otherwise, if x < lo2, x becomes `lo2`.

At the end, the answer is max(hi1 · hi2, lo1 · lo2).

```
hi1, hi2 = max(a[0], a[1]), min(a[0], a[1])
lo1, lo2 = hi2, hi1
for each x in a[2..]:
    if x > hi1: hi2 = hi1; hi1 = x
    else if x > hi2: hi2 = x
    if x < lo1: lo2 = lo1; lo1 = x
    else if x < lo2: lo2 = x
print max(hi1 * hi2, lo1 * lo2)
```

Let's walk through Example 1, `4 -9 7 -6 1 5 -11`.

- Start from 4 and −9: hi1 = 4, hi2 = −9, lo1 = −9, lo2 = 4.
- x = 7: bigger than hi1, so hi1 = 7, hi2 = 4. Not small.
- x = −6: not big enough for hi2 (4). Smaller than lo2 (4) but not than lo1 (−9), so lo2 = −6.
- x = 1: changes nothing. 1 < 4 and 1 > −6.
- x = 5: bigger than hi2 (4), so hi2 = 5.
- x = −11: smaller than lo1, so lo2 = −9 and lo1 = −11.
- The candidates are 7 · 5 = 35 and (−11) · (−9) = 99. The answer is 99.

And Example 3, `-1 -2 -3`, where every value is negative:

- Start from −1 and −2: hi1 = −1, hi2 = −2, lo1 = −2, lo2 = −1.
- x = −3: not bigger than hi2 (−2). Smaller than lo1 (−2), so lo2 = −2 and lo1 = −3.
- The candidates are (−1) · (−2) = 2 and (−3) · (−2) = 6. The answer is 6.

Because we started from real values, hi1 and hi2 hold −1 and −2, not a made-up 0.

The order of the two moves inside "x > hi1" matters. First copy the old hi1 into hi2, then put x into hi1. If you write `hi1 = x` first, the old value is lost, and hi2 becomes a second copy of x. For Example 1 at x = 7, that would give hi1 = hi2 = 7 and a fake candidate 49.

Each value is compared at most 4 times, so this is O(n) time and O(1) extra memory.

**Why do these 2 candidates always win?** Take any pair x ≤ y from the list, and look at the signs.

- **Both 0 or more.** hi1 is at least y. hi2 is the second largest value, so it is at least the smaller of any two values, which is x. Both are 0 or more, so hi1 · hi2 ≥ y · x.
- **Both 0 or less.** lo1 is at most x, and lo2 is at most y, and all four are 0 or less. In size, |lo1| ≥ |x| and |lo2| ≥ |y|. So lo1 · lo2 = |lo1| · |lo2| ≥ |x| · |y| = x · y.
- **One negative, one positive.** Then x · y < 0. If n = 2, this is the only pair, and both candidates are this same product. If n ≥ 3, there is a third value z. If z ≥ 0, then hi1 and hi2 are both 0 or more, because y and z are, so hi1 · hi2 ≥ 0. If z ≤ 0, then lo1 and lo2 are both 0 or less, because x and z are, so lo1 · lo2 ≥ 0. Either way some candidate is at least 0, which beats x · y. For example, in `-5 3 2` the pair (−5, 3) gives −15, but z = 2 is 0 or more, so hi1 · hi2 = 3 · 2 = 6 beats it.

In every case one of the 2 candidates is at least as big as x · y. So their maximum is the answer. The third case also shows a fun fact: **the answer is negative only when n = 2.**

Now the tempting wrong turn. "The largest product comes from the largest numbers", so you take hi1 · hi2 and stop. **But this gives the wrong answer!** For Example 2, `-10 -9 1 2`, it prints 2 · 1 = 2. The correct answer is (−10) · (−9) = 90. Negative numbers flip the usual order: the smallest values can be the biggest in size.

> **Note:** Start hi1, hi2, lo1, lo2 from the first 2 real values, not from 0. With `hi1 = hi2 = 0` the all-negative list `-1 -2 -3` never updates them and prints 0. If you do use sentinels in C++ or Java, use `LLONG_MIN` / `Long.MIN_VALUE` for the largest and `LLONG_MAX` / `Long.MAX_VALUE` for the smallest, and never multiply a sentinel.

## Writing The Solution

If the examples and the pseudocode are clear, this part is easy. Sanity checks first:

- Are the values and both products **64-bit** (`long long` in C++, `long` in Java)? Is the multiplication itself done in 64 bits?
- Are `hi1, hi2, lo1, lo2` started from real values?
- When a new largest value comes, does the old `hi1` move down to `hi2` first? Same for `lo1`.
- Does the code use `else if`, so one value does not become both `hi1` and `hi2`?
- In JavaScript, is the product taken as `BigInt`?

[[code-tabs]]

A few notes on the languages:

- **C++:** `long long` values make `hi1 * hi2` a 64-bit product. If you keep the values as `int` to save memory, write `1LL * hi1 * hi2`.
- **Java:** the same with `long`. `StreamTokenizer` reads each value as a `double`, which is exact up to 2^53, so ±10^9 is safe.
- **Python:** integers never overflow, so the only thing to get right is the logic.
- **JavaScript:** the values fit in a plain number, so we track them as numbers and only turn the last 2 products into `BigInt`. `BigInt(7) * BigInt(5)` is `35n`.

> **Note:** A product of two numbers up to 10^9 in size is at most 10^18 in size, under the 64-bit limit of about 9.2 · 10^18. A product of three such numbers would be 10^27 and would not fit. Always work out the size before you pick the type.

## Testing / Reflection

Let's run the code on the sample and watch the 4 kept values change.

[[visual:product-dry-run]]

The first 2 numbers start the kept values. Of the other 5, 4 change something and only 1 changes nothing. At the end the two candidates are 35 and 99, and the two smallest win.

**Time complexity:** O(n), one pass with at most 4 comparisons per value: about 2 · 10^5 steps. The sort was O(n log n), and the pair loop was O(n²), about 2 · 10^10.

**Space complexity:** O(1) besides the input, since we keep only 4 values.

Interesting observations:

- **Negative numbers change "largest".** The biggest product can come from the bottom of the list.
- **You often need much less than a full sort.** Two largest and two smallest values cost one pass. Sorting gives you everything, but here we only needed 4 numbers.
- **The answer is negative only when n = 2.** With 3 or more values, two of them share a sign, and their product is at least 0.
- **Types are about results, not inputs.** Every value fits in `int`; the product does not.
- **Both the O(n log n) and the O(n) solution pass.** At n = 2 · 10^5 the sort costs about 36 ms. In a contest, the 2-line sort is shorter and harder to get wrong, so it is a fine choice. The one pass is worth knowing for when the numbers arrive as a stream and you cannot keep them all.

How we tested it:

- The brute force checked many small random lists, with negatives, zeros and repeats.
- Lists where two large negatives beat the two largest positives.
- All-negative lists, and lists with zeros, to catch a start value of 0.
- n = 2 with opposite signs, for the negative answer −10^18.
- Large values, so the product passes 2^31 − 1 and 32-bit arithmetic wraps.
- Large lists with no repeats, so the pair loop has to check everything.

Common mistakes:

- Taking only the two largest values.
- Multiplying in 32 bits, even when the result is stored in 64 bits.
- Starting the kept values at 0.
- Forgetting to move `hi1` down to `hi2` when a new largest value arrives.
- Checking every pair (too slow).

Related problems in this chapter: `closest-two-scores` (another pair question that sorting, or a little thinking, brings down from O(n²)) and `triple-sum-small` (where n is small enough for a triple loop).

Interview follow-ups:

- **What about the smallest product?** Mirror the cases. If the list has a negative and a positive value, the smallest product is (smallest value) · (largest value): after sorting, a[0] · a[n − 1]. For `-10 -9 1 2` that is (−10) · 2 = −20. Otherwise all values are on one side of 0, every product is 0 or more, and the smallest product uses the two values closest to 0: a[0] · a[1] when all are 0 or more, a[n − 2] · a[n − 1] when all are 0 or less.
- **What about the largest product of three values?** Keep the three largest and the two smallest. The answer is the larger of hi1 · hi2 · hi3 and lo1 · lo2 · hi1. For `-10 -9 1 2 3` that is max(6, 270) = 270. With values up to 10^9 the product reaches 10^27, so you would need `__int128` in C++ or `BigInteger` in Java.
- **What if you must print the two positions?** Store the position next to each kept value, and move it along whenever the value moves.
- **What if one value could be used twice, as a_i · a_i?** Then the squares join the candidates. The largest square is the larger of hi1 · hi1 and lo1 · lo1, and it is never smaller than the pair answer. For `-10 -9 1 2` it is (−10) · (−10) = 100.
- **What if n were at most 3000?** Then the pair loop makes about 4.5 · 10^6 checks and passes easily. The constraint, not the problem, decides which idea you need.

**Revision card:** answer = max(hi1 · hi2, lo1 · lo2), with the two largest and the two smallest values; one pass, O(n); products reach 10^18, so 64-bit and a 64-bit multiplication; negative only when n = 2.

**A minus times a minus is a plus: when signs can flip, look at both ends of the list.**
