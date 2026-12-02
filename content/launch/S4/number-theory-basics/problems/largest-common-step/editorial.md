## Problem

**Given `n` token numbers `a[1..n]`, each up to `10^18`, find the largest `d ≥ 1` such that every token leaves the same remainder when divided by `d`. If all the tokens are equal, print `-1`.**

```
Input:
5
10 22 34 4 46

Output:
6
```

Divide each token by 6: `10 = 1 · 6 + 4`, `22 = 3 · 6 + 4`, `34 = 5 · 6 + 4`, `4 = 0 · 6 + 4`, `46 = 7 · 6 + 4`. Every remainder is 4, so the whole family stands at counter 4. With `d = 7` the remainders are 3, 1, 6, 4 and 4, not all the same, and no `d` above 6 works either. So we print 6.

## Understand The Problem

Let's not jump to code. Let's first say in plain words what "the same remainder" means, and what the answer looks like.

We pick 1 number `d`. Every token `x` is replaced by `x mod d`, a number from `0` to `d - 1`. We want all `n` of those remainders to be equal. Among all `d` that achieve it, we want the **largest**.

2 small facts frame the whole task:

- **`d = 1` always works.** Every number leaves remainder 0 when divided by 1. So an answer always exists, and it is at least 1.
- **If all tokens are equal, every `d` works.** 3 tokens `7 7 7` give the same remainder for `d = 1`, `d = 100` and `d = 10^18`. There is no largest one, and the statement asks for `-1`. The same holds for `n = 1`: a single token always agrees with itself.

If at least 2 tokens differ, can `d` be huge? Take tokens `4` and `10`. With `d = 1000` their remainders are 4 and 10, which differ. In fact no `d` larger than `10 - 4 = 6` works: with `d = 7` the remainders are 4 and 3, with `d = 8` they are 4 and 2, and with `d = 11` they are 4 and 10. So the answer is bounded by the **spread** of the tokens, `max - min`. That is a first hint that differences matter.

The shape of the solution, before we know it:

```
read a -> find every d that gives one remainder -> take the largest -> print it (or -1 if all equal)
```

### Questions about the input

- How many tokens? **From 1 to 10^5.**
- How big is a token? **From 1 to 10^18.** That does not fit in a 32-bit `int` (about `2.1 · 10^9`), so we need `long long` in C++ and `long` in Java. In JavaScript a `Number` is exact only up to `2^53`, about `9 · 10^15`, so we need `BigInt`.
- Can tokens repeat? **Yes.** 2 people may hold the same number.

### Questions about the output

- Is there always an answer? **Yes:** a positive `d`, or `-1` when all tokens are equal.
- How big can the answer be? **Up to `10^18 - 1`,** for the tokens `1` and `10^18`. It must be printed in full, not in scientific form.
- Is the answer unique? **Yes.** The largest of a set of numbers is 1 number.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `10 22 34 4 46` → `6`.

**Why this example?** It is small enough to divide in your head, the tokens are not sorted, and 1 token (`4`) is smaller than the first one, so 1 difference from the first token is negative. It also shows that the answer is not the gcd of the tokens: `gcd(10, 22, 34, 4, 46) = 2`, but the answer is 6.

**Example 2:** `7 7 7` → `-1`.

**Why this example?** Every `d` works. A program that forgets this case prints 0 or loops forever looking for the "largest" `d`.

**Example 3:** `3 900000000000000003 600000000000000003 3` → `300000000000000000`.

**Why this example?** The values are close to `10^18`, the answer is `3 · 10^17`, and 1 difference is 0 because the first and last tokens are equal. A 32-bit program breaks here, and a JavaScript `Number` loses the last digits.

Let's start from index 0 on Example 1 and look at remainders for a few `d`:

- `d = 2`: remainders `0 0 0 0 0`. All the same. Good.
- `d = 3`: remainders `1 1 1 1 1`. Good.
- `d = 4`: remainders `2 2 2 0 2`. The token 4 breaks it.
- `d = 6`: remainders `4 4 4 4 4`. Good.
- `d = 12`: remainders `10 10 10 4 10`. The token 4 breaks it again.

The good values so far are 1, 2, 3 and 6. Those are exactly the divisors of 6. That is not a coincidence, and finding why is the whole problem.

Observations:

- **2 numbers have the same remainder mod `d` exactly when `d` divides their difference.** If `x = q1 · d + r` and `y = q2 · d + r`, then `y - x = (q2 - q1) · d`, a multiple of `d`. And the other way round: if `d` divides `y - x`, then `y = x + k · d`, and adding a multiple of `d` does not change the remainder.
- **"All tokens agree" is the same as "every token agrees with the first one".** If each token has the remainder of `a[1]`, they all have the same remainder.
- **So `d` is good exactly when `d` divides every `a[i] - a[1]`.** In Example 1 the differences are `12, 24, -6, 36`.
- **The largest number that divides a list of numbers is their gcd.** `gcd(12, 24, 6, 36) = 6`.

### Brute force

The plain way tries candidates for `d` and checks them. Any good `d` is at most `max - min`, so we can start there and go down:

```
span = max(a) - min(a)
if span == 0: print -1
for d = span down to 1:
    r = a[1] mod d
    if every a[i] mod d == r: print d, stop
```

This is clearly correct: it checks the definition directly, and the first `d` it finds from the top is the largest. A slightly smarter version uses the first observation: every good `d` divides `span`, so it tries only `span / 1, span / 2, span / 3, ...` when they are whole numbers. Our `brute.py` does that, and it is fast whenever the answer is close to the spread.

How slow is it? The tokens go up to `10^18`, so `span` can be about `10^18`. When the answer is small, say 1, the loop tries about `10^18` candidates, each with `n` remainders. Even at `10^9` simple steps per second that is more than 30 years. It is a fine checker for small tests and nothing more.

> **Note:** A brute force over the **values** (here, every `d` up to `max - min`) is a different thing from a brute force over the **items**. With values up to `10^18`, any loop that walks the value range is hopeless, even if `n` is tiny.

### Optimal

The observations already give the answer: **the answer is `gcd(|a[2] - a[1]|, |a[3] - a[1]|, ..., |a[n] - a[1]|)`**, and `-1` if that gcd is 0.

Why does the gcd come out right, and why is 0 the right signal? Let's take it in 3 small steps.

1. **Every good `d` divides every difference,** so it divides their gcd `g`. That means no good `d` is larger than `g`.
2. **`g` itself is good,** because `g` divides every difference by the definition of gcd. So `g` is the largest good `d`.
3. **If all tokens are equal, every difference is 0,** and the gcd of zeros is 0. Since `d ≥ 1` must hold, a real answer is never 0, so `g = 0` means exactly "all equal", and we print `-1`.

We fold the gcd in 1 pass. Start with `g = 0`, because `gcd(0, x) = x`: 0 is the "empty" value of gcd, just as 0 is the empty value of a sum. Then for every `i ≥ 2`, `g = gcd(g, |a[i] - a[1]|)`. A difference of 0, like the last token in Example 3, leaves `g` unchanged, because `gcd(g, 0) = g`.

Let's walk Example 1. The first token is 10.

- `i = 2`: `|22 - 10| = 12`, `g = gcd(0, 12) = 12`.
- `i = 3`: `|34 - 10| = 24`, `g = gcd(12, 24) = 12`.
- `i = 4`: `|4 - 10| = 6`, `g = gcd(12, 6) = 6`.
- `i = 5`: `|46 - 10| = 36`, `g = gcd(6, 36) = 6`.

We print 6. The good values we found by hand, 1, 2, 3 and 6, are its divisors, as step 1 promised.

Example 3: the differences from 3 are `9 · 10^17`, `6 · 10^17` and 0. `gcd(9 · 10^17, 6 · 10^17) = 3 · 10^17`, and the 0 changes nothing. We print `300000000000000000`.

How fast is Euclid on numbers this big? `gcd(x, y) = gcd(y, x mod y)` shrinks the pair quickly: every 2 steps the larger number at least halves. So a gcd of 2 numbers up to `10^18` takes at most about 90 steps, and the whole pass about `10^5 · 90 ≈ 10^7` steps. In practice the running `g` drops fast, and most later gcds take only a few steps.

Now the tempting wrong turns.

The first is to take the **gcd of the tokens** instead of the gcd of the differences. It looks natural, because this is a gcd chapter and the problem talks about dividing. On `6 12 18` it even gives the right answer, 6. **But this gives the wrong answer!** On Example 1 it prints `gcd(10, 22, 34, 4, 46) = 2`, while 6 works. The gcd of the tokens is the largest `d` that leaves remainder **0** for all; we want the largest `d` that leaves the **same** remainder, and the remainder can be anything. The lesson: "same remainder" is about differences, "remainder 0" is about the values.

The second wrong turn is forgetting the `-1` case. A program that prints `g` directly prints 0 on Example 2. 0 is not even a legal `d`. When the fold of a gcd can end at its starting value 0, decide what that means before printing.

The third is the sign. In C++ and Java, `x % y` takes the sign of `x`, so `-6 % 12` is `-6`, not 6. A hand-written Euclid fed with the signed difference `a[i] - a[1]` can end with a **negative** `g`, like `-6`. Take the absolute value of each difference first. `std::gcd` in C++17 returns a non-negative result on its own, but the habit of using `abs` costs nothing and protects every hand-written version.

> **Note:** With values up to `10^18`, the difference of 2 tokens is less than `10^18` in size, and `2^63 - 1` is about `9.2 · 10^18`. So `a[i] - a[1]` never overflows a signed 64-bit integer here. If the values could go up to `2^63 - 1`, the subtraction itself could overflow, and you would subtract the smaller from the larger in an unsigned type.

**C++: 64-bit differences, `std::gcd` from `<numeric>`.**

```cpp
long long g = 0;
for (int i = 1; i < n; i++) {
    long long diff = a[i] >= a[0] ? a[i] - a[0] : a[0] - a[i];
    g = std::gcd(g, diff);
}
cout << (g > 0 ? g : -1) << "\n";
```

The array is 0-based here, so `a[0]` is the first token. We write `std::gcd` with its namespace, and we never name our own function `gcd`, so it cannot clash with the library.

**Java: the same with `long` and a 4-line Euclid.**

```java
static long euclid(long x, long y) {
    while (y != 0) { long t = x % y; x = y; y = t; }
    return x;
}

long g = 0;
for (int i = 1; i < n; i++) g = euclid(g, Math.abs(a[i] - a[0]));
System.out.println(g > 0 ? g : -1);
```

Java has no gcd for `long` in the standard library (only `BigInteger.gcd`), so we write Euclid ourselves. Both inputs are non-negative, so the result is too.

## Writing The Solution

If the 3 observations are clear, this part is short. Sanity checks first:

- Are the tokens read as 64-bit integers (`BigInt` in JavaScript)?
- Is every difference taken from the **same** first token, and made non-negative?
- Does `g` start at 0, so the first difference becomes `g` as it is?
- Is a 0 difference harmless? (`gcd(g, 0) = g`, yes.)
- Does `g = 0` print `-1`, and only then?
- For `n = 1`, does the loop simply not run, leaving `g = 0` and printing `-1`?

[[code-tabs]]

All 5 programs fold the gcd of the absolute differences from the first token, in 1 pass. C++ uses `std::gcd`; Java and C write Euclid in a small loop; Python has `math.gcd` with big integers built in. JavaScript reads every token with `BigInt(...)`, because `10^18` is above `2^53` and a `Number` would round it. Java reads the input with the `In` reader, so 10^5 numbers come in quickly.

## Testing / Reflection

Let's run the code on Example 1 and watch the gcd shrink to the answer.

[[visual:common-step-dry-run]]

The differences from 10 are 12, 24, 6 and 36. The running gcd goes 12, 12, 6, 6. Once it is 6, the later difference 36 is a multiple of it and changes nothing.

**Time complexity:** O(n · log(max)). There are `n - 1` gcds, each at most about 90 steps for numbers up to `10^18`. For `n = 10^5` that is at most about `10^7` steps, far inside 1 second.

**Space complexity:** O(n) to store the tokens. Only `a[1]` is needed for later, so a version that reads the rest one by one needs O(1).

Interesting observations:

- **Same remainder means the difference is a multiple.** `x mod d = y mod d` exactly when `d` divides `y - x`.
- **Comparing with 1 fixed token is enough.** Agreement is "transitive": if every token agrees with `a[1]`, all agree with each other.
- **The gcd of a list folds from 0.** `gcd(0, x) = x`, like a sum starts at 0 and a product at 1.
- **A gcd of 0 is a message,** not an answer: here it means "all equal".
- **The gcd of the values answers a different question:** remainder 0, not the same remainder.

How we tested it:

- The brute force, trying `span / k` for `k = 1, 2, ...`, checked every small test and the samples.
- Tests where the first token is the largest make every difference negative and catch a signed Euclid.
- Tests with equal tokens, including `n = 1`, catch a program that prints 0.
- Tests where the gcd of the values differs from the answer, like Example 1 and `4 10 16 22`, catch the gcd of the tokens.
- Tests with values near `10^18` and differences far above `2^31` catch 32-bit differences.
- Tests with `n = 10^5` check the speed.

Common mistakes:

- Taking the gcd of the tokens instead of the differences.
- Printing 0 instead of `-1` when all tokens are equal.
- Keeping a difference in a 32-bit `int`.
- Feeding a negative difference to a hand-written Euclid.
- Reading `10^18` into a JavaScript `Number`.
- Comparing neighbours `a[i] - a[i - 1]` but forgetting the absolute value. (The neighbours version is fine, it gives the same gcd; only the sign is the trap.)

Related problems in this chapter: `gcd-after-removal` (the gcd of a list without 1 item, with prefix and suffix gcds), `lcm-of-list-or-big` (the lcm of a list with an overflow check), and `max-gcd-pair` (the largest gcd of any 2 items, with a count array).

Interview follow-ups:

- **What if the remainder must also be a given `r`?** Then every `a[i] - r` must be a multiple of `d`, and the answer is the gcd of all `a[i] - r` (with `d > r` required on top).
- **What if 1 token may be thrown away to make `d` larger?** Use prefix and suffix gcds of the differences from a fixed token, or of neighbour differences after sorting, as in `gcd-after-removal`.
- **What if tokens arrive one by one and you must answer after each?** Keep `a[1]` and the running `g`; each new token costs 1 gcd.
- **What if a query asks for the answer on a range `a[l..r]`?** The gcd of neighbour differences on `l..r - 1` is a range gcd, which a sparse table answers in O(1) after O(n log n) work.
- **What if values reach `2^63 - 1`?** The difference can overflow a signed 64-bit type; compute it as unsigned, or in `__int128`, or in Python.

**Revision card:** same remainder mod `d` ⇔ `d` divides the difference; answer = `gcd` of `|a[i] - a[1]|` from `g = 0`; `g = 0` → `-1`; 64-bit, `abs`, `BigInt` in JavaScript.

**When a problem says "the same remainder", subtract first: the differences turn it into a gcd, and the gcd's empty value 0 tells you when every `d` works.**
