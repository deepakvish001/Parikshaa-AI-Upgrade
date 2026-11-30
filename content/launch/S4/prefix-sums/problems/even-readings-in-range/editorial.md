## Problem

**Given `n` whole-number temperature readings, some of them negative, and `q` questions `(l, r)` (1-based, both ends included), print for each question how many of the readings `a_l` to `a_r` are even.**

```
Input:
6 3
-3 4 0 -8 7 -6
1 3
2 6
5 5

Output:
2
4
0
```

Hours 1 to 3 are `-3, 4, 0`, and 2 of them, 4 and 0, are even. Hours 2 to 6 are `4, 0, -8, 7, -6`, and all but 7 are even, so 4. Hour 5 alone is 7, which is odd, so 0.

## Understand The Problem

Let's not jump to code. This problem has 2 separate parts, and each one has its own trap. Let's take them one at a time.

The first part is the question itself: "how many in a range?" That is a **count**, not a sum of the readings. We do not care how cold it was, only whether each reading is even.

The second part is the word **even**, for numbers that can be negative. A number is even when it divides by 2 with nothing left over. So:

- `0` is even, because `0 = 2 · 0`.
- `-4` is even, because `-4 = 2 · (-2)`.
- `-7` is odd, because no whole number times 2 gives `-7`.

On paper this is obvious. In code it is not, and we will see why below.

The shape of the solution:

```
read n, q and the readings a[1..n]
prepare something once
for each question (l, r): print how many of a[l..r] are even
```

So far it looks like `rainfall-range-totals`. The difference is what we add up.

> **Note:** When a problem says "count the elements of a range that have some property", ask yourself: can I write that property as a 0 or a 1 for each element? If yes, the count is a sum, and every tool for range sums works for it.

### Questions about the input

- How many readings? **From 1 to 10^5.**
- What values? **Whole numbers from -60 to 60.** Negative values are normal here; Dras is one of the coldest places in India.
- Is 0 possible? **Yes, and 0 is even.**
- Are the hours 1-based? **Yes,** hour 1 is the first reading.
- How many questions? **From 1 to 4 · 10^4,** each with `1 ≤ l ≤ r ≤ n`.

### Questions about the output

- How many lines? **Exactly `q`, in order.**
- What range is an answer in? **From 0 to `r - l + 1`.** 0 when no reading of the range is even, `r - l + 1` when all are.
- Is there overflow? **No.** A count is at most `10^5`, so an `int` is fine.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work some examples by hand first.

**Example 1:** `a = -3 4 0 -8 7 -6`, questions `1 3`, `2 6`, `5 5` → `2`, `4`, `0`.

**Why this example?** It mixes negative odd (`-3`), negative even (`-8`, `-6`), 0, a positive even (`4`) and a positive odd (`7`). Every kind of reading is there. It also has a question that is a single odd hour, whose answer is 0.

**Example 2:** `a = -1 -2 -3 -4 -5`, questions `1 5`, `2 4` → `2`, `2`.

**Why this example?** All readings are negative, and 3 of them are odd. This is the example that breaks the most common parity bug, as we will see. It answers "is -3 odd?" with a hard yes.

**Example 3:** `a = 0 0 0 0`, questions `1 4`, `3 3` → `4`, `1`.

**Why this example?** It checks that 0 counts as even. A program that tests "positive and even" or "not zero" gets 0 here instead of 4.

Let's do Example 1 by hand, from hour 1. For each reading we ask "even?":

- hour 1: `-3`. Divide by 2: `-1.5`, not whole. **Odd.**
- hour 2: `4`. `4 / 2 = 2`. **Even.**
- hour 3: `0`. `0 / 2 = 0`. **Even.**
- hour 4: `-8`. `-8 / 2 = -4`. **Even.**
- hour 5: `7`. `3.5`. **Odd.**
- hour 6: `-6`. `-3`. **Even.**

Write a 1 under each even reading and a 0 under each odd one:

```
hour      1   2   3   4   5   6
reading  -3   4   0  -8   7  -6
flag      0   1   1   1   0   1
```

Now the question `1 3` is "how many 1s under hours 1 to 3?": `0 + 1 + 1 = 2`. The question `2 6` is `1 + 1 + 1 + 0 + 1 = 4`. The question `5 5` is `0`. Counting the even readings of a range is **adding up the flags** of that range.

Observations:

- **A count is a sum of 0/1 flags.** Once the readings become flags, this is the range-sum problem from the lesson.
- **The flags never change.** We can turn each reading into a flag once, before the questions.
- **So the prefix trick applies.** Let `pre[i]` be the number of even readings among hours 1 to `i`. Then the answer is `pre[r] - pre[l - 1]`, as for any range sum with 1-based indexes.
- **The real risk is in computing the flag.** Getting "even" wrong for negative numbers breaks everything, and it does so silently.

### Brute force

The plain way looks at every reading of every question.

```
for each question (l, r):
    cnt = 0
    for i = l to r:
        if a[i] % 2 == 0: cnt += 1
    print cnt
```

This is correct and it is our `brute.py`. It checks up to `n` readings per question, so `n · q` in all: `10^5 · 4 · 10^4 = 4 · 10^9` checks at the limits. Each check also does a `%`, which is one of the slower arithmetic operations. Far too slow, but perfect for checking small tests.

### Optimal

**Step 1: flags.** For `i` from 1 to `n`, set `ev[i] = 1` if `a[i] % 2 == 0`, else `ev[i] = 0`.

**Step 2: prefix counts.** `pre[0] = 0`, and `pre[i] = pre[i - 1] + ev[i]`. So `pre[i]` is the number of even readings in hours 1 to `i`.

**Step 3: answer.** For each question, print `pre[r] - pre[l - 1]`.

Let's build it for Example 1 from index 0:

- `pre[0] = 0`.
- hour 1: `-3 % 2` is not 0, flag 0, `pre[1] = 0 + 0 = 0`.
- hour 2: `4 % 2 = 0`, flag 1, `pre[2] = 0 + 1 = 1`.
- hour 3: `0 % 2 = 0`, flag 1, `pre[3] = 1 + 1 = 2`.
- hour 4: `-8 % 2 = 0`, flag 1, `pre[4] = 2 + 1 = 3`.
- hour 5: `7 % 2 = 1`, flag 0, `pre[5] = 3 + 0 = 3`.
- hour 6: `-6 % 2 = 0`, flag 1, `pre[6] = 3 + 1 = 4`.

So `pre = 0 0 1 2 3 3 4`. The questions:

- `1 3`: `pre[3] - pre[0] = 2 - 0 = 2`. ✓
- `2 6`: `pre[6] - pre[1] = 4 - 0 = 4`. ✓
- `5 5`: `pre[5] - pre[4] = 3 - 3 = 0`. ✓

Sanity checks: `pre[6] = 4` is the number of even readings in the whole log, and we counted 4 flags of 1. A prefix count can only stay the same or go up by exactly 1 per hour, so `pre[i] - pre[i - 1]` is always 0 or 1. If your `pre` ever jumps by 2, or goes down, the flags are wrong.

**Why is it correct?** Each `ev[i]` is 1 exactly when `a[i]` is even. `pre[i]` is the sum of `ev[1..i]`, the number of even readings in hours 1 to `i`. The difference `pre[r] - pre[l - 1]` is the sum of `ev[l..r]`, the number of even readings in hours `l` to `r`.

Now the part that makes this problem worth its own page: **the `%` operator with negative numbers.**

In C, C++, Java and JavaScript, integer division **rounds toward zero**, and the remainder takes the **sign of the dividend**. So:

```
 7 % 2  ->  1
-7 % 2  -> -1      (because -7 / 2 is -3, and -3 * 2 + (-1) = -7)
-8 % 2  ->  0
```

In Python, integer division rounds **down** (toward minus infinity), and the remainder takes the sign of the **divisor**. So in Python `-7 % 2` is `1`, and `-7 // 2` is `-4`.

What does this mean for parity? For an odd negative number, the remainder by 2 is **-1** in C++, Java and JavaScript, never 1. For an even number, it is 0 in every language. So:

- `x % 2 == 0` is a **correct** test for "even" everywhere.
- `x % 2 != 0` is a **correct** test for "odd" everywhere.
- `x % 2 == 1` is a **wrong** test for "odd" in C++, Java and JavaScript: it says `-7` is not odd.

> **Note:** For parity, always compare the remainder with 0. `x % 2 == 0` means even and `x % 2 != 0` means odd, in every language, for every sign. Another safe test in C++ and Java is `(x & 1) == 0`, because the lowest bit of a negative odd number is still 1.

Now the tempting wrong turns.

**Wrong turn 1: count the odd ones with `x % 2 == 1`.** Some people prefer to count the odd readings and subtract: `answer = (r - l + 1) - odd`. That idea is fine. The test is not. In C++, the flag `x % 2 == 1` is false for `-3`, so `-3` is not counted as odd, and so it is counted as even. **But this gives the wrong answer!** On Example 2 (`-1 -2 -3 -4 -5`), no reading passes `x % 2 == 1`, so the odd count is 0 and the program answers `5 - 0 = 5` instead of 2. The same code is correct in Python, where `-3 % 2` is 1. So a solution that works in one language can fail in another. **The lesson for the toolbox: `% 2 == 1` is not "odd" once negative numbers are allowed.**

**Wrong turn 2: use the remainder itself as the flag.** It is tempting to write `odd[i] = odd[i - 1] + a[i] % 2`, since the remainder "is already 0 or 1". For non-negative numbers, it is. For `-3` in Java it is `-1`, so the odd count goes **down** by 1. On Example 2 the "odd count" of hours 1 to 5 becomes `-1 + 0 - 1 + 0 - 1 = -3`, and the program answers `5 - (-3) = 8`, more even readings than readings. A count that can go negative is a sure sign that a flag was not 0 or 1.

**Wrong turn 3: the usual off-by-one.** With correct flags, `pre[r] - pre[l]` drops hour `l`. On Example 1, `2 6` gives `pre[6] - pre[2] = 4 - 1 = 3`, losing the even reading 4 at hour 2. Our tests have ranges whose only even reading is at hour `l`, so this version answers 0 there.

**C++: flags and prefix counts.**

```cpp
vector<int> a(n + 1, 0), ev(n + 1, 0), pre(n + 1, 0);
for (int i = 1; i <= n; i++) cin >> a[i];
for (int i = 1; i <= n; i++) {
    ev[i] = (a[i] % 2 == 0) ? 1 : 0;
    pre[i] = pre[i - 1] + ev[i];
}
for (int k = 0; k < q; k++) {
    int l, r;
    cin >> l >> r;
    int cnt = pre[r] - pre[l - 1];
    out += to_string(cnt);
    out += '\n';
}
```

The flag test compares with 0, so it is right for `-3` and for `-8`. Everything is `int`: the readings are small and a count is at most `10^5`. The `ev` array is not strictly needed, since we could add the flag straight into `pre`, but keeping it makes the 2 steps visible and easy to debug.

**Java: the same steps.**

```java
int[] a = new int[n + 1], ev = new int[n + 1], pre = new int[n + 1];
for (int i = 1; i <= n; i++) a[i] = in.nextInt();
for (int i = 1; i <= n; i++) {
    ev[i] = (a[i] % 2 == 0) ? 1 : 0;
    pre[i] = pre[i - 1] + ev[i];
}
StringBuilder out = new StringBuilder();
for (int k = 0; k < q; k++) {
    int l = in.nextInt(), r = in.nextInt();
    int cnt = pre[r] - pre[l - 1];
    out.append(cnt).append('\n');
}
System.out.print(out);
```

Java's `%` behaves like C++'s: `-7 % 2` is `-1`. `Integer.parseInt` reads the minus sign for us, so negative readings need no special reading code.

## Writing The Solution

If the flag is right, the rest is the prefix sum you already know. Sanity checks first:

- Is the flag `a[i] % 2 == 0`, compared with 0, not with 1?
- Is every flag exactly 0 or 1, never `-1`?
- Is `pre` of size `n + 1` with `pre[0] = 0`?
- Is the answer `pre[r] - pre[l - 1]`?
- Does 0 count as even?
- Do negative readings get read correctly, with their minus sign?

[[code-tabs]]

The C reference adds the comparison `(x % 2 == 0)` straight into `pre`, since in C a comparison is already the `int` 0 or 1. The JavaScript one compares with `=== 0` for the same reason as C++: in JavaScript, `-7 % 2` is `-1` too.

> **Note:** If you write in more than one language, keep 1 parity test that is right in all of them, `x % 2 == 0`, and use it everywhere. Then switching languages cannot break it.

## Testing / Reflection

Let's run the code on Example 1. We watch each reading become a flag, the prefix count grow, and each question answered by 1 subtraction.

[[visual:even-count-dry-run]]

The flags are `0 1 1 1 0 1` and `pre = 0 0 1 2 3 3 4`. The questions read `pre[3] - pre[0] = 2`, `pre[6] - pre[1] = 4` and `pre[5] - pre[4] = 0`. The output is `2`, `4`, `0`.

**Time complexity:** 1 pass to make the flags and the prefix counts, then 1 subtraction per question: `O(n + q)`. At the limits that is about `1.4 · 10^5` steps instead of `4 · 10^9`.

**Space complexity:** `O(n)` for the readings, the flags and `pre`. The flags can be dropped by adding them straight into `pre`, but `pre` itself is needed.

Interesting observations:

- **Counting is summing 0/1 flags.** "How many in a range have property P?" becomes a range sum as soon as P is a 0/1 flag. The same trick counts vowels, primes, days above a limit, or any yes/no property.
- **Parity of negative numbers is a language question.** The maths is the same everywhere. The `%` operator is not: C, C++, Java and JavaScript round toward zero, Python rounds down.
- **Compare remainders with 0.** `x % 2 == 0` and `x % 2 != 0` are safe in every language. `x % 2 == 1` is not.
- **A prefix count grows by 0 or 1 per step.** That makes a quick debug check, and it is why a count never needs 64 bits here.
- **Odd and even are 2 sides of the same flag.** Odd count = `(r - l + 1) - even count`, and it is fine to count either one, as long as the flag is right.

How we tested it:

- The brute force, testing each reading with `% 2 == 0`, checked every small test.
- Samples 1 and 2 and several edge tests have negative odd readings, which break both `x % 2 == 1` and adding `x % 2`.
- Tests made mostly of negative odd numbers make those bugs fail on almost every question.
- Readings of 0, and of -60 and 60, check the ends of the range of values.
- Ranges whose only even reading is at hour `l` catch `pre[r] - pre[l]`.
- Logs where every reading is odd (every answer 0) and where every reading is even (every answer `r - l + 1`) check the extremes of the output.

Common mistakes:

- Testing odd with `x % 2 == 1` in C++, Java or JavaScript.
- Adding `x % 2` as if it were always 0 or 1.
- Forgetting that 0 is even.
- `pre[r] - pre[l]` instead of `pre[r] - pre[l - 1]`.
- Writing a solution in Python, where `-7 % 2` is 1, then porting it to C++ with `== 1` and not noticing the change in meaning.

Related problems in this chapter: `rainfall-range-totals` (the plain range sum) and `vowel-count-queries` (the same counting trick on letters of a string). `over-runs-zero-based` shows the same prefix with 0-based questions.

Interview follow-ups:

- **What if you need even and odd counts for the same range?** Build 1 prefix of even flags. The odd count is `(r - l + 1) - even`. No second array is needed.
- **What if the property is "divisible by k"?** Use the flag `a[i] % k == 0`. It is safe for negative values for the same reason: a multiple of `k` has remainder 0 in every language.
- **What if you need "remainder is 1 when divided by 3", with negatives?** Now the sign matters. Normalise first: `((x % 3) + 3) % 3` gives 0, 1 or 2 for every `x` in C++ and Java, the same as Python's `x % 3`.
- **What if there are many different properties, like counts of each remainder mod 10?** Keep 10 prefix arrays, one per remainder, built in 1 pass. Each question then reads 2 numbers from 1 array.
- **What if the readings change between questions?** One update changes many `pre` values. A Fenwick tree over the flags handles updates and counts in `O(log n)` each.

**Revision card:** flag `ev[i] = (a[i] % 2 == 0) ? 1 : 0`; `pre[i] = pre[i - 1] + ev[i]`; answer `pre[r] - pre[l - 1]`; `O(n + q)`; never test odd with `x % 2 == 1` and never add `x % 2` itself, because `-7 % 2` is `-1` in C++, Java and JavaScript.

**A count is just a sum of 0/1 flags, and a flag is only as good as the test that makes it: compare the remainder with 0, and negative numbers cannot fool you.**
