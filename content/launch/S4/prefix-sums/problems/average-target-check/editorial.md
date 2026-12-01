## Problem

**Given the daily readings `a[1..n]` and `q` questions `(l, r, k)`, print YES when the average of `a[l..r]` is at least `k`, and NO otherwise.**

```
Input:
5 4
520 480 610 390 500
1 3 537
2 4 493
1 5 500
4 4 391

Output:
NO
YES
YES
NO
```

Days 1 to 3 collect 520 + 480 + 610 = 1610 millilitres. For an average of at least 537 over 3 days, they would need 3 · 537 = 1611. They are 1 short, so the answer is NO. Days 1 to 5 collect exactly 2500 = 5 · 500, and an average equal to the target counts, so that answer is YES.

## Understand The Problem

Let's not jump to code. A system first: it leaves fewer places for a mistake to hide.

Each question is about a **stretch of days**, from day `l` to day `r`, **both included**. For that stretch we need 2 numbers:

- **The total:** `a[l] + a[l + 1] + ... + a[r]`.
- **The length:** the number of days, which is `r - l + 1`, not `r - l`. Days 4 to 4 is 1 day.

The average is `total / length`. The question is **"is the average at least `k`?"**, so an average exactly equal to `k` is a YES. The average can be a fraction, like 536.67, and `k` is a whole number.

The shape of the solution, before we know it:

```
read a -> prepare something once -> for each question: total of days l..r, length, compare -> YES / NO
```

> **Note:** In an interview, ask before you code. "Are the days 1-based?", "Is the end day included?", "Does equal count?" Each short answer here changes one character of the code, and that one character is the bug if you guess wrong.

### Questions about the input

- How many days? **From 1 to 2 · 10^4.**
- How big is a reading? **From 0 to 10^9.** No reading is negative.
- How many questions? **From 1 to 2 · 10^4.**
- Is `l ≤ r` always? **Yes,** and both are between 1 and `n`. A stretch is never empty.
- How big is `k`? **From 0 to 10^9.** A target of 0 is always met.

### Questions about the output

- How many lines? **Exactly `q`,** one per question, in the given order.
- What is on a line? **`YES` or `NO`,** in capital letters.
- Can a total overflow? **Yes, in 32 bits.** 2 · 10^4 days of 10^9 make 2 · 10^13, and `int` stops at about 2.1 · 10^9. The product `k · length` can also reach 10^9 · 2 · 10^4 = 2 · 10^13.

That last answer decides the types. Every total and every product goes into a 64-bit integer: `long long` in C++, `long` in Java. A 64-bit signed integer holds up to about 9.2 · 10^18, far above 2 · 10^13.

We know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few questions by hand.

**Example 1:** `a = 520 480 610 390 500`, questions `(1, 3, 537)`, `(2, 4, 493)`, `(1, 5, 500)`, `(4, 4, 391)` → `NO YES YES NO`.

**Why this example?** Every question sits right at the edge. The first misses by 1 millilitre in total, the second passes by 1, the third is exactly equal, and the last is a stretch of a single day. A solution that uses `>` instead of `≥`, or a length of `r - l`, or rounds the average, gets at least one of them wrong.

**Example 2:** `a = 1000000000 1000000000 999999999`, questions `(1, 3, 1000000000)`, `(1, 2, 1000000000)`, `(2, 3, 999999999)` → `NO YES YES`.

**Why this example?** The numbers are as big as the limits allow. The first question needs 3 · 10^9, which does not fit in an `int`. Its true average is 999999999.67, so close to 10^9 that a `float` cannot tell them apart.

**Example 3:** `a = 0 0 7 0`, questions `(1, 4, 0)`, `(1, 2, 1)`, `(3, 3, 7)` → `YES NO YES`.

**Why this example?** Zeros. A target of 0 is always met. A stretch that collected nothing misses any positive target. And a single day equal to the target is a YES.

We pick Example 1 to think with. It has small numbers that we can add in our heads, 4 questions of different kinds, and 3 of them are within 1 of the line between YES and NO.

### The comparison first

Before we think about speed, let's get the comparison right, because it is where most wrong answers come from.

"The average is at least `k`" is `total / length ≥ k`. The length is positive, so we can multiply both sides by it without flipping the sign:

```
total / length >= k      <=>      total >= k * length
```

**The right side has no division at all.** Both sides are whole numbers, and the comparison is exact. For question `(1, 3, 537)` we compare 1610 with 537 · 3 = 1611. There is no 536.666... to round.

What if we divide instead? There are 3 ways to do it, and none is good:

- **Integer division**, `total / length` in C++ or Java, throws away the fraction: 1610 / 3 = 536. Here it happens to give the right answer, because for a whole number `k`, "floor of the average ≥ k" is the same as "average ≥ k". But one small change, such as a fractional target or "average strictly above `k`", and integer division breaks. It also hides the reason the answer is right.
- **`float`**, which keeps only about 7 significant digits. Near 10^9 the gap between 2 neighbouring floats is 64. So 999999999.67 becomes exactly 1000000000.0, and Example 2's first question turns into a wrong YES.
- **`double`**, which keeps about 16 digits. With our limits it happens to work: the average differs from `k` by at least `1 / length ≥ 1 / (2 · 10^4)`, and a double near 10^9 is precise to about 10^-7. But that is an argument you have to make, and with bigger limits it fails.

The lesson for the tool bag: **when you compare a ratio with a number, multiply instead of divide.** Whole numbers compare exactly.

### Brute force

Now the total. The plain way adds up the stretch for every question:

```
for each question (l, r, k):
    total = 0
    for d = l to r: total += a[d]
    print YES if total >= k * (r - l + 1) else NO
```

Let's walk it on Example 1, starting from the first question:

- `(1, 3, 537)`: total = 520 + 480 + 610 = 1610; need 537 · 3 = 1611; 1610 < 1611, so NO.
- `(2, 4, 493)`: total = 480 + 610 + 390 = 1480; need 493 · 3 = 1479; 1480 ≥ 1479, so YES.
- `(1, 5, 500)`: total = 520 + 480 + 610 + 390 + 500 = 2500; need 500 · 5 = 2500; equal, so YES.
- `(4, 4, 391)`: total = 390; need 391 · 1 = 391; 390 < 391, so NO.

It is clearly correct. But look at the work: question `(1, 5, 500)` added 5 numbers, and every one of them was already added by an earlier question. In the worst case every question covers almost all `n` days, so we make about `n · q` = 2 · 10^4 · 2 · 10^4 = 4 · 10^8 additions. Python does roughly 10^7 simple steps a second, so that is about 40 seconds. In C++ it is close to the 1 second limit, with no margin at all. The brute force is a fine checker for small tests, and that is how we use it.

### Optimal

What does the brute force repeat? **The same additions, from the start, again and again.** The fix from the lesson is to add every day once, into a **prefix array**:

```
pre[0] = 0
pre[i] = pre[i - 1] + a[i]      for i = 1 .. n
```

`pre[i]` is the total of days 1 to `i`. `pre[0] = 0` is the total of no days at all. Then the total of days `l` to `r` is everything up to `r` minus everything before `l`:

```
total(l, r) = pre[r] - pre[l - 1]
```

Let's build it on Example 1, from index 0:

- `pre[0] = 0`.
- `pre[1] = pre[0] + a[1] = 0 + 520 = 520`.
- `pre[2] = pre[1] + a[2] = 520 + 480 = 1000`.
- `pre[3] = pre[2] + a[3] = 1000 + 610 = 1610`.
- `pre[4] = pre[3] + a[4] = 1610 + 390 = 2000`.
- `pre[5] = pre[4] + a[5] = 2000 + 500 = 2500`.

Now each question is 1 subtraction, 1 multiplication and 1 comparison:

- `(1, 3, 537)`: `pre[3] - pre[0] = 1610 - 0 = 1610`; need 1611; NO.
- `(2, 4, 493)`: `pre[4] - pre[1] = 2000 - 520 = 1480`; need 1479; YES.
- `(1, 5, 500)`: `pre[5] - pre[0] = 2500`; need 2500; YES.
- `(4, 4, 391)`: `pre[4] - pre[3] = 2000 - 1610 = 390`; need 391; NO.

The same 4 answers as the brute force, with no loop inside a question. This is why `pre[0] = 0` exists: a stretch that starts on day 1 subtracts `pre[0]`, and we never need an `if (l == 1)`.

**Why is it correct?** By the way we build it, `pre[i] = a[1] + ... + a[i]`. So `pre[r] - pre[l - 1] = (a[1] + ... + a[r]) - (a[1] + ... + a[l - 1]) = a[l] + ... + a[r]`, the total of the stretch. And `total ≥ k · (r - l + 1)` is exactly "average ≥ k", because we multiplied both sides of `total / length ≥ k` by a positive length.

Now the tempting wrong turns, one by one.

**Wrong turn 1: the length `r - l`.** It looks natural, since `r - l` is "the distance from `l` to `r`". **But this gives the wrong answer!** Days 1 to 3 are 3 days, and `3 - 1 = 2`. On question `(1, 3, 537)` the wrong code needs only 537 · 2 = 1074 and says YES. And on a single day, `l = r`, the length becomes 0, so every single-day question is a YES. The rule to keep: **an inclusive range `[l, r]` has `r - l + 1` elements.** Check it on the smallest case: `[4, 4]` has 1 element.

**Wrong turn 2: `int` for `k` or for the length.** Many people make `pre` a `long long` and feel safe. Then they write

```cpp
int k, len = r - l + 1;
if (total >= k * len) ...
```

`k * len` is an `int` times an `int`, so the product is computed in `int`, **before** it is compared with the 64-bit `total`. For `k = 10^9` and 3 days, the true product 3 · 10^9 wraps around to -1294967296, and any total beats a negative number. Example 2's first question becomes YES. The fix is to make `k` a `long long` (or `long` in Java), so the product is computed in 64 bits.

> **Note:** In C++ and Java, the type of `x * y` depends only on the types of `x` and `y`, never on the variable that receives the result. `long long p = a * b;` with 2 `int`s overflows first and converts after. Make at least one factor 64-bit.

**Wrong turn 3: a `float` average.** `float avg = (float)total / len; if (avg >= k)` reads like the statement, which is why it is tempting. On Example 2 the total 2999999999 becomes the float 3000000000.0 at once, the average is exactly 1000000000.0, and the comparison says YES. The real average is 999999999.67, and the right answer is NO.

**Wrong turn 4: `>` instead of `≥`.** The statement says "at least", and equal counts. Question `(1, 5, 500)` in Example 1 has an average of exactly 500, so a strict `>` prints NO there.

Recap of what we found:

1. Add every day once into `pre`, with `pre[0] = 0`.
2. Each question: `total = pre[r] - pre[l - 1]`, `need = k · (r - l + 1)`.
3. YES if `total ≥ need`. All of it in 64-bit integers, with no division.

Let's write it in C++:

```cpp
vector<long long> pre(n + 1, 0);
for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + a[i];
while (q--) {
    int l, r;
    long long k;
    cin >> l >> r >> k;
    long long total = pre[r] - pre[l - 1];
    long long need = k * (r - l + 1);
    out += (total >= need) ? "YES\n" : "NO\n";
}
```

And the same in Java:

```java
long[] pre = new long[n + 1];
for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + a[i];
while (q-- > 0) {
    int l = in.nextInt(), r = in.nextInt();
    long k = in.nextLong();
    long total = pre[r] - pre[l - 1];
    long need = k * (r - l + 1);
    out.append(total >= need ? "YES\n" : "NO\n");
}
```

In both, `k` is 64-bit, so `k * (r - l + 1)` is a 64-bit product. Java's `long[]` starts filled with zeros, so `pre[0] = 0` comes for free. In C++ the `vector` constructor with `0` does the same.

## Writing The Solution

If the examples and the plan are clear, the code is short. Sanity checks first:

- Is `pre` of size `n + 1`, with `pre[0] = 0`?
- Does the build loop run `i = 1` to `n`, so `pre[n]` is filled?
- Is the total `pre[r] - pre[l - 1]`, not `pre[r] - pre[l]`?
- Is the length `r - l + 1`?
- Are `pre`, `k`, the total and the product all 64-bit?
- Is the comparison `≥`, not `>`?
- Is there no division and no floating point anywhere?
- Are the answers collected in 1 string and printed once, with fast input?

[[code-tabs]]

The 5 programs follow the same 3 steps: build `pre` in 1 pass, answer each question with 1 subtraction and 1 multiplication, and print. C++ reads with `cin` after `ios::sync_with_stdio(false)`, and Java uses the small `In` reader, because `Scanner` is slow on 8 · 10^4 numbers. JavaScript uses plain numbers: every value stays below 2 · 10^13, far under 2^53, so they are exact. Python's integers never overflow, but the same comparison without division keeps it exact too.

## Testing / Reflection

Let's run the code on Example 1. We watch `pre` fill up, then each question take its total and its need.

[[visual:average-dry-run]]

`pre` becomes `0 520 1000 1610 2000 2500`. The 4 questions compare 1610 with 1611, 1480 with 1479, 2500 with 2500 and 390 with 391, and print `NO YES YES NO`.

**Time complexity:** O(n) to build `pre`, then O(1) for each question, so O(n + q) in total. For n = q = 2 · 10^4 that is about 4 · 10^4 steps, against 4 · 10^8 for the brute force.

**Space complexity:** O(n) for `pre`. The readings themselves are not needed after `pre` is built, and the C reference does not even keep them.

Interesting observations:

- **The prefix array is a one-time cost.** Every question after it is O(1), however long its stretch is.
- **`pre[0] = 0` removes a special case.** A stretch starting on day 1 uses `pre[l - 1] = pre[0]`, and no `if` is needed.
- **Multiplying keeps everything whole.** `total ≥ k · len` is exact; `total / len ≥ k` needs an argument about rounding.
- **The type of a product comes from its factors.** A 64-bit `pre` does not save an `int * int`.
- **Average questions are sum questions in disguise.** Once you see `total ≥ k · len`, the problem is a range sum.

How we tested it:

- The brute force, adding each stretch directly, checked every small test.
- Totals that miss the need by exactly 1, and others that meet it exactly, catch `>` and a length of `r - l`.
- Readings and targets near 10^9 with 3 or more days make `k · len` pass 2^31, which catches the `int` product.
- Averages like 999999999.5 and 999999999.67 catch the `float` average.
- All zeros with targets 0 and 1, single days, stretches covering almost the whole list, and tests where every answer is YES or every answer is NO.

Common mistakes:

- Using `r - l` as the number of days.
- Writing `pre[r] - pre[l]`, which drops day `l` from the total.
- Keeping `k` in an `int`, so `k * len` overflows before the comparison.
- Comparing a `float` (or even a `double`) average with `k`.
- Using `>` where the statement says "at least".
- A `pre` array of size `n` instead of `n + 1`, so `pre[n]` is out of bounds.

Related problems in this chapter: `rainfall-range-totals` (the plain range sum with `pre[r] - pre[l - 1]`), `over-runs-zero-based` (the same idea when the input is 0-based) and `best-k-day-stretch` (the best total over every stretch of a fixed length).

Interview follow-ups:

- **What if the target were strictly above `k`?** Change `≥` to `>`. The multiplication trick still works: `total / len > k` is `total > k · len`.
- **What if `k` were a fraction, like 536.5?** Write it as a fraction `p / s` and compare `total · s ≥ p · len`, still with whole numbers. Watch the size of the products.
- **What if readings could be negative?** Nothing changes: the prefix array and the comparison work with any signs, as long as the length is positive.
- **What if the officer wanted the longest stretch with an average at least `k`?** Subtract `k` from every reading. Then "average ≥ k" becomes "total ≥ 0", and you look for the longest stretch with a non-negative total, a harder problem that also starts from prefix sums.
- **What if readings could change between questions?** A prefix array would need rebuilding after each change. A Fenwick tree keeps range totals in O(log n) per update and per question.

**Revision card:** `pre[i] = pre[i - 1] + a[i]` with `pre[0] = 0`; `total = pre[r] - pre[l - 1]`; YES if `total ≥ k · (r - l + 1)`; everything 64-bit, no division; O(n + q). Traps: `r - l`, `int` product, `float` average, `>`.

**An average is a total divided by a length: precompute the totals with a prefix array, and compare by multiplying, never by dividing.**
