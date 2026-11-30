## Problem

**Given the money of `n` days, `a[1..n]` (negative for a spend, positive for money that comes in), find the smallest positive whole starting amount `S` such that the wallet holds at least 1 rupee at the end of every day.**

```
Input:
6
-300 200 -500 100 400 -250

Output:
601
```

The running totals are -300, -100, -600, -500, -100 and -350. The worst moment is the end of day 3, when Tanvi is 600 rupees down from where she started. To still hold 1 rupee at that moment, she must start with 600 + 1 = 601.

## Understand The Problem

Let's not jump to code. A careful reading now saves a wrong answer later.

Each day changes the wallet by `a[i]`. So the wallet after day `i` holds:

```
balance(i) = S + a[1] + a[2] + ... + a[i]
```

The part after `S` is exactly a **prefix sum**. Let's call it `pre[i]`, with `pre[0] = 0` for the moment before day 1. Then **`balance(i) = S + pre[i]`**. The whole problem is about this one line.

Now the details that decide the answer:

- **At least 1, not at least 0.** The wallet must never be empty at the end of a day. A balance of exactly 0 breaks the rule. This is the detail that is easiest to miss.
- **`S` itself must be at least 1.** It is a positive whole number. Even if every day brings money, the answer is 1, never 0.
- **Every day counts, not just the last one.** A big spend in the middle can be earned back later, but on that middle day the wallet was already below 1.
- **A day can be 0.** Nothing changes that day, and it needs no special care.

The shape of the solution, before we know it:

```
read the days -> running total after each day -> find the worst day -> turn it into S -> print S
```

> **Note:** In an interview, say the rule back in your own words before you code: "the balance after every day must be at least 1, and S must be at least 1". The interviewer can then correct you early, and you have written down the 2 conditions you must test.

### Questions about the input

- How many days? **From 1 to 5 · 10^4.** There is always at least 1 day.
- How big is one day? **From -10^9 to 10^9.** Both signs, and 0.
- How far can the running total go? **Down to 5 · 10^4 · (-10^9) = -5 · 10^13,** and up to 5 · 10^13. That does not fit in a 32-bit `int`, whose limit is 2,147,483,647, about 2.1 · 10^9. Just 3 spends of 10^9 already pass it. **We need `long long` in C++ and `long` in Java.**

### Questions about the output

- Is there always an answer? **Yes.** A big enough `S` lifts every day above 1.
- Can several answers be right? **No.** We print the smallest one, so the output is fixed.
- How big can it be? **Up to 1 + 5 · 10^13,** so the answer also needs a 64-bit type.
- What is the smallest possible answer? **1,** when no day ever goes below the start.

Short questions, but every answer changes the code: the 64-bit type, the "+1", and the floor at 1.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `-300 200 -500 100 400 -250` → `601`.

**Why this example?** It goes down, up, further down, and up again. The worst day is not the first day and not the last day, so a solution that looks only at one end fails. The final total is -350, which would give 351, also wrong.

**Example 2:** `50 20 10 5` → `1`.

**Why this example?** Money only comes in, so no day is dangerous. It checks the floor: `S` must be at least 1 even when the days need nothing. A formula that forgets this prints 0 or even a negative number.

**Example 3:** `-5 -5 100` → `11`.

**Why this example?** The final total is +90, which looks safe. But the wallet is 10 rupees down after day 2. Looking only at the last day gives 1, and with 1 rupee the wallet holds 1 - 5 = -4 after day 1.

Let's start from index 0 on Example 1 and write the rule for each day as an inequality. We do not know `S` yet, so we keep it as a letter.

- Day 1: total `-300`. We need `S - 300 ≥ 1`, so `S ≥ 301`.
- Day 2: total `-300 + 200 = -100`. We need `S - 100 ≥ 1`, so `S ≥ 101`.
- Day 3: total `-100 - 500 = -600`. We need `S - 600 ≥ 1`, so `S ≥ 601`.
- Day 4: total `-600 + 100 = -500`. We need `S ≥ 501`.
- Day 5: total `-500 + 400 = -100`. We need `S ≥ 101`.
- Day 6: total `-100 - 250 = -350`. We need `S ≥ 351`.
- And `S ≥ 1`, because `S` is a positive whole number.

All 7 conditions must hold together, so `S` must be at least the largest right side: `max(301, 101, 601, 501, 101, 351, 1) = 601`. And 601 is enough, because it meets every condition. So the answer is 601.

Let's write that as an equation. For each day:

```
S + pre[i] >= 1   <=>   S >= 1 - pre[i]
```

The largest `1 - pre[i]` comes from the **smallest** `pre[i]`. So:

```
S = max(1, 1 - min(pre[1], ..., pre[n]))
```

Observations:

- **Only the worst day matters.** Once the smallest running total is covered, every other day is covered too, because its total is larger.
- **The answer is "1 minus the lowest point".** A dip of 600 needs 601.
- **The floor at 1 is the start itself.** Before day 1 the running total is `pre[0] = 0`, and the rule "`S + 0 ≥ 1`" is exactly "`S ≥ 1`". So if we take the minimum over `pre[0], pre[1], ..., pre[n]`, the `max(1, ...)` comes for free.
- **We need every running total, one after another.** That is a prefix sum, built in 1 pass.

### Brute force

There are 2 plain ideas.

The first is to **try `S = 1, 2, 3, ...`** and simulate the wallet for each `S` until one works. It is obviously correct, but think about the limits: the answer can be 5 · 10^13. Even at 1 simulation per nanosecond that is far too slow. We drop this idea at once.

The second uses the inequality, but recomputes each running total from scratch:

```
need = 1
for i = 1 to n:
    total = a[1] + a[2] + ... + a[i]      // a fresh loop of i steps
    need = max(need, 1 - total)
print need
```

This is correct: it checks exactly the `n + 1` conditions we wrote by hand. But the inner loop runs 1 + 2 + ... + n = n · (n + 1) / 2 times. For n = 5 · 10^4 that is about 1.25 · 10^9 additions. In C++ that is already over a second, and in Python it would take minutes. It is a fine checker for small tests, and it is our `brute.py`.

What does the brute force waste? Look at days 2 and 3. Day 2 adds `-300 + 200`. Day 3 adds `-300 + 200 - 500`: the same 2 numbers again, plus 1 new one. Every day repeats all the work of the day before.

### Optimal

The fix is the idea of this chapter: **the running total of day `i` is the running total of day `i - 1` plus `a[i]`.**

```
pre[i] = pre[i - 1] + a[i]
```

So we walk the days once, keep the running total in 1 variable `pre`, and keep the smallest value it has taken in another variable `low`. We do not even need the whole prefix array, only its minimum.

```
pre = 0
low = 0                 // the start, before day 1, counts as a running total of 0
for i = 1 to n:
    pre = pre + a[i]
    if pre < low: low = pre
print 1 - low
```

Let's walk Example 1 with this code:

- Start: `pre = 0`, `low = 0`.
- Day 1: `pre = 0 + (-300) = -300`. That is below 0, so `low = -300`.
- Day 2: `pre = -300 + 200 = -100`. Not below -300.
- Day 3: `pre = -100 + (-500) = -600`. Below -300, so `low = -600`.
- Day 4: `pre = -500`. Day 5: `pre = -100`. Day 6: `pre = -350`. None is below -600.
- Answer: `1 - (-600) = 601`.

Example 2 never goes below 0: the running totals are 50, 70, 80, 85. `low` stays 0, and the answer is `1 - 0 = 1`. The floor is there with no extra `if`.

Example 3: `pre` goes -5, -10, 90. `low = -10`, and the answer is 11.

As a self-check on Example 1: with `S = 601` the wallet holds 301, 501, 1, 101, 501, 251 after the 6 days. The smallest is exactly 1, which is what "smallest `S`" means: 1 rupee less, and day 3 would end at 0.

**Why is it correct?** After day `i` the variable `pre` equals `a[1] + ... + a[i]`, because each step adds exactly the next day. `low` is the minimum of `pre[0] = 0` and all the `pre[i]` seen so far, because we compare after every step. The rules are `S + pre[i] ≥ 1` for `i = 0..n` (the `i = 0` rule is `S ≥ 1`). They all hold exactly when `S + low ≥ 1`, that is `S ≥ 1 - low`. So `1 - low` works, and nothing smaller works.

Now the tempting wrong turns.

The first is to read "never in debt" instead of "at least 1". Then the condition is `S + pre[i] ≥ 0`, and the code prints `-low`. On Example 1 it prints 600. **But this gives the wrong answer!** With 600 rupees the wallet holds exactly 0 after day 3, and the rule says at least 1. On Example 2 it prints 0, which is not even a positive amount. The lesson: when a rule says "at least 1", the 1 goes into the formula. Write the inequality first, then solve it for `S`.

The second wrong turn starts `low` at the first day's total, or at a huge number, as many minimum loops do. On Example 1 that still gives 601. But on Example 2 the lowest running total is 50, and the code prints `1 - 50 = -49`. The start, `pre[0] = 0`, is a moment of the day too: the wallet holds `S` before day 1. Leaving it out drops the condition `S ≥ 1`. Start `low` at 0, or write `max(1, 1 - low)`. Both are right; starting at 0 says why.

> **Note:** When you take a minimum or maximum over prefix sums, ask "does the empty prefix count?". Here it does: before day 1 the total is 0. In many prefix problems the answer to that one question is the difference between right and wrong.

The third wrong turn looks only at the final total. It is natural to think "she ends with 90, so she is fine", but the rule is about every day. Example 3 shows the gap: the final total gives 1, the right answer is 11.

The fourth wrong turn is the type. In Java, `int pre` looks harmless, and every small test passes. With 3 spends of 10^9, the true total is -3 · 10^9, but an `int` cannot go below -2,147,483,648. After day 2 the total is -2,000,000,000, which still fits. After day 3 it wraps around to 1,294,967,296, a large positive number, and the deepest dip vanishes. The program prints 2,000,000,001 instead of 3,000,000,001: 1 billion rupees short.

> **Note:** Estimate the largest running total before you choose a type: n times the largest value. Here 5 · 10^4 · 10^9 = 5 · 10^13. Anything above about 2 · 10^9 needs `long long` or `long`.

**C++: 1 pass with `long long`.**

```cpp
long long pre = 0, low = 0;
for (int i = 0; i < n; i++) {
    pre += a[i];
    if (pre < low) low = pre;
}
cout << 1 - low << "\n";
```

The array `a` is 0-based in the code, so day `i + 1` of the story is `a[i]`. The loop is the same.

**Java: the same with `long`.**

```java
long pre = 0, low = 0;
for (int i = 0; i < n; i++) {
    pre += a[i];
    if (pre < low) low = pre;
}
System.out.println(1 - low);
```

Read the values with `in.nextLong()` into a `long[]`, or at least add them into a `long`. Writing `int x = in.nextInt(); pre += x;` is fine, because each single value fits in an `int`; only the sum needs 64 bits.

## Writing The Solution

If the example and the pseudocode are clear, this part is short. Sanity checks first:

- Is `pre` a 64-bit type, and `low` too?
- Does `low` start at 0, so that the start counts and the answer is never below 1?
- Is `low` updated after the day is added, not before?
- Is the answer `1 - low`, not `-low`?
- Is every day read, including days that are 0?
- Is the input read fast? 5 · 10^4 numbers are few, but Java still uses the `In` reader, not `Scanner`.

[[code-tabs]]

All 5 programs do the same 1 pass: add the day to `pre`, lower `low` if needed, and print `1 - low` at the end. C++, Java and C use 64-bit integers. JavaScript uses a normal number, which is exact up to 2^53, about 9 · 10^15, so 5 · 10^13 is safe there. Python integers never overflow.

## Testing / Reflection

Let's run the code on Example 1 and watch the running total and the lowest point.

[[visual:wallet-dry-run]]

The running total dips to -300, recovers to -100, and falls to -600 on day 3. After that it never goes lower, so `low` stays -600, and the program prints 601.

**Time complexity:** O(n). Each day is read once, added once and compared once. For n = 5 · 10^4 that is about 10^5 simple steps, instead of 1.25 · 10^9 for the brute force.

**Space complexity:** O(1) besides the input: 2 variables, `pre` and `low`. The references keep the array only because they read it first; reading and adding in the same loop needs no array at all, as the C reference shows.

Interesting observations:

- **A rule for every prefix is a rule for the worst prefix.** "For every day, S + pre[i] ≥ 1" collapses to 1 inequality about `min pre[i]`.
- **The empty prefix carries the floor.** `pre[0] = 0` turns `max(1, ...)` into nothing.
- **We never needed the prefix array.** Only its running minimum. Prefix ideas often shrink to 1 or 2 variables when you need just one pass.
- **The answer measures the deepest dip,** not the final balance. The 2 can be very different, as Example 3 shows.

How we tested it:

- The brute force, recomputing each total from scratch, checked every small test.
- Tests where every day is positive (answer 1) catch `low` started at the first day.
- Tests where the running total touches exactly 0 catch "at least 0" instead of "at least 1".
- Tests that spend half the days and earn the other half catch looking only at the final total.
- Spends of 10^9, over 5 · 10^4 days and just 3 days, catch a 32-bit total.
- Single-day tests check the smallest inputs: -1 gives 2, 0 and 7 give 1.

Common mistakes:

- Printing `-low` (allowing a balance of 0).
- Starting `low` at the first total or at infinity, and so printing 0 or less when nothing dips.
- Using only the total after the last day.
- Keeping the running total in an `int`.
- Comparing before adding the day, so the last day is never checked.

Related problems in this chapter: `peak-score-until-day` (a running maximum of prefix sums, the mirror image of this one), `equal-weight-split-point` (prefix sums compared with the total), and `rainfall-range-totals` (the basic range sum with `pre[r] - pre[l - 1]`).

Interview follow-ups:

- **What if the wallet must hold at least `m` rupees, not 1?** The same steps give `S = m - low`, with `low` starting at 0 and `S ≥ m` built in. The 1 was just one value of `m`.
- **What if `S` may be 0 or negative?** Then the floor disappears, and the answer is `1 - min(pre[1..n])`, with `low` started at the first day. That is exactly the "wrong" version above, and it is right only for that changed problem.
- **What if the days come one by one, and after each day you must print the smallest `S` so far?** Print `1 - low` after every update. The answer never goes down.
- **What if Tanvi may skip at most 1 spend?** Then you look for the day whose removal raises the lowest point the most. Removing day `j` raises every running total from day `j` on by `-a[j]`, so you need the minimum of the prefix before `j` and the minimum after `j`. That is a prefix minimum and a suffix minimum, both built in 1 pass.
- **What if the question is "which day is the worst one"?** Remember the index where `low` was last lowered. Decide with the interviewer whether ties go to the first or the last such day.

**Revision card:** balance(i) = S + pre[i]; rule for every day → rule for the smallest pre; start `low = 0` (the start counts); answer `1 - low`; O(n), 64-bit; never allow 0, never drop the start, never look only at the last day.

**A condition on every prefix is a condition on its minimum: write the inequality, solve it for the unknown, and let the empty prefix carry the floor.**
