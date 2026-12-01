## Problem

**Given the net values of `n` overs, `v[1..n]` (some can be negative), find the block of overs in a row with the largest total. Print that total, its first over `l` and its last over `r`. On a tie, print the smallest `l`, then the smallest `r`.**

```
Input:
8
3 -5 4 -1 2 -6 5 1

Output:
6 7 8
```

The spell from over 3 to over 5 totals `4 - 1 + 2 = 5`, which looks good. But overs 7 and 8 total `5 + 1 = 6`, and no other block does better. So we print the total 6, the first over 7 and the last over 8.

## Understand The Problem

Let's not jump to code. Let's first pin down what a "spell" is, and what exactly we must print.

A spell is **a block of overs in a row**: over `l`, over `l + 1`, and so on up to over `r`. It is a **subarray**: the items are next to each other, in their order, with no gaps. This is different from a subsequence, where we may skip overs, and from a subset, where even the order does not matter. If we could skip overs, the answer would be easy: take every positive over. Because a spell has no gaps, a bad over in the middle of 2 good runs is a real choice: either we pay for it to join them, or we keep only 1 side.

The details that decide the output:

- **A spell has at least 1 over.** An empty spell with total 0 is not allowed. This is the most important line in the statement.
- **Values can be negative.** If every over is negative, the answer is the least bad single over, and it is a negative number.
- **We print 3 numbers:** the total, then `l`, then `r`. Getting the total right is only a third of the job.
- **Ties go to the smallest `l`, then the smallest `r`.** So among all best spells, we want the one that starts first, and if several start on that over, the shortest of them.
- **Overs are numbered from 1.**

How many spells are there? For each `l` there are `n - l + 1` choices of `r`, so in total `n + (n - 1) + ... + 1 = n · (n + 1) / 2`. For `n = 8` that is 36 spells. For `n = 2 · 10^5` it is about `2 · 10^10`. Keep that number in mind.

The shape of the solution, before we know it:

```
read v -> look at spells l..r -> keep the largest total (smallest l, then smallest r) -> print total l r
```

> **Note:** Before you code, ask: "Can the answer be empty?" Here the statement says a spell has at least 1 over. That single sentence decides whether your best starts at 0 or at a real value, and it is the most common reason this problem gets a wrong answer.

### Questions about the input

- How many overs? **From 1 to 2 · 10^5.** `n = 1` is allowed; then the only spell is that over.
- How big is a value? **From -10^9 to 10^9.** Negative, zero and positive are all allowed.
- How big can a total get? **Up to `n · 10^9 = 2 · 10^14` in size.** That needs a 64-bit type: `long long` in C++, `long` in Java. Even 3 overs of 10^9 make 3 · 10^9, more than an `int` can hold.
- Are the values sorted? **No.** They are in match order, and the order matters.

### Questions about the output

- Is there always an answer? **Yes.** Every single over is a spell.
- Can the total be negative? **Yes,** when every over is negative.
- Can the total be 0? **Yes,** for example when every over is 0, or when the best is a single over with 0.
- Can several outputs be right? **No.** The tie rule picks exactly 1 spell.

Short questions, but each one changes the code: the 64-bit type, the starting value of the best, and when exactly we move the start.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 8`, values `3 -5 4 -1 2 -6 5 1` → `6 7 8`.

**Why this example?** It has 2 places where the running total turns negative, so a good solution has to "start fresh" 2 times. The best spell is at the very end, and there is a tempting spell in the middle (overs 3 to 5, total 5) that is beaten later. It is small enough to do in your head.

**Example 2:** `n = 5`, values `-4 -2 -7 -2 -3` → `-2 2 2`.

**Why this example?** Every over is negative. The best spell is a single over with -2, and 2 overs tie: over 2 and over 4. The answer is negative. A solution that starts its best at 0 prints a total of 0 here, and no spell has a total of 0.

**Example 3:** `n = 6`, values `2 -2 1 2 -5 1` → `3 1 4`.

**Why this example?** Overs 3 to 4 total 3, and so do overs 1 to 4, because overs 1 and 2 add up to exactly 0. The tie rule wants the smallest `l`, so the answer is overs 1 to 4. This example decides what we do when the running total is exactly 0.

Let's start from index 0 on Example 1, the plain way. Fix the first over `l` and grow the spell 1 over at a time, keeping a running sum:

- `l = 1`: totals 3, -2, 2, 1, 3, -3, 2, 3. The largest is 3, first at `r = 1`.
- `l = 2`: totals -5, -1, -2, 0, -6, -1, 0. The largest is 0.
- `l = 3`: totals 4, 3, 5, -1, 4, 5. The largest is 5, first at `r = 5`.
- `l = 4`: totals -1, 1, -5, 0, 1. The largest is 1.
- `l = 5`: totals 2, -4, 1, 2. The largest is 2.
- `l = 6`: totals -6, -1, 0. The largest is 0.
- `l = 7`: totals 5, 6. The largest is 6, at `r = 8`.
- `l = 8`: total 1.

The best over all is 6, with `l = 7` and `r = 8`. That is the brute force in words: every start, every end, keep the best.

Observations:

- **The best spell can be anywhere,** so we must at least read every over once. O(n) is the floor.
- **A spell that ends on over `i` is over `i` plus a spell that ends on over `i - 1`,** or just over `i` alone.
- **A negative prefix never helps.** On `l = 1` the total after over 2 is -2. Any spell that starts on over 1 and goes past over 2 is 2 worse than the same spell started on over 3. So once the running total is negative, the start should jump forward.
- **A prefix that is exactly 0 does not change the total,** but it does change `l`. Keeping it gives a smaller `l`, which is what the tie rule wants.

### Brute force

The plain way tries every `l`, and for each one grows `r` with a running sum.

```
best = v[1], bestL = 1, bestR = 1
for l = 1 to n:
    total = 0
    for r = l to n:
        total = total + v[r]
        if total > best: best = total, bestL = l, bestR = r
print best, bestL, bestR
```

This is clearly correct. It sees every spell. It visits them in order of `l`, and for each `l` in order of `r`, and it replaces the best only when a total is **strictly larger**. So the first spell to reach the largest total is the one with the smallest `l`, and among those the smallest `r`. That is exactly the tie rule.

How slow is it? It looks at `n · (n + 1) / 2` spells, each in O(1) thanks to the running sum. For `n = 2 · 10^5` that is about **2 · 10^10 additions**. Even fast C++ does around 10^9 simple steps per second, so this needs about 20 seconds, and the limit is 1 second. (The lesson's first version, which adds each spell from scratch, is O(n^3) and much worse.) On small tests the brute force is a fine checker, and it is our `brute.py`.

> **Note:** "Add the spell again for each `r`" is O(n^3), "keep a running sum for each `l`" is O(n^2). Writing the brute force first and then asking "what am I computing twice?" is how you find the next step.

### Optimal

Let's use the observations. Instead of fixing the start, fix the **end**. Let `cur` be the largest total of a spell that ends exactly on the current over `i`, and let `s` be where that spell starts.

A spell that ends on over `i` is one of 2 things:

- over `i` alone, total `v[i]`, or
- a spell ending on over `i - 1`, plus over `i`. The best of those is `cur + v[i]`.

So the new `cur` is the larger of `v[i]` and `cur + v[i]`. Since both contain `v[i]`, the choice only depends on the old `cur`:

```
if cur < 0:  cur = v[i], s = i        // start fresh: the old block only drags us down
else:        cur = cur + v[i]         // extend: the old block helps, or costs nothing
```

This is **Kadane's algorithm**: at each over, "start fresh or extend". After each over we compare `cur` with the best seen so far and, if it is strictly larger, we record `best = cur`, `l = s`, `r = i`.

Why does `s` have to move on a fresh start? Because `cur` now describes a spell that begins on over `i`. If we reset `cur` but leave `s` alone, the total is right and the printed `l` points to an old block that has nothing to do with it.

Why do we extend when `cur` is exactly 0? Both choices give the same total, `v[i]`. Extending keeps the earlier start `s`; starting fresh would move it to `i`. The tie rule wants the smallest `l`, so on 0 we extend. That is why the test is `cur < 0`, not `cur <= 0`.

Let's walk Example 1. The values are `3 -5 4 -1 2 -6 5 1`.

- Over 1: `cur = 3`, `s = 1`. Best 3, overs 1 to 1.
- Over 2: `cur = 3 ≥ 0`, so extend: `cur = 3 - 5 = -2`. Not better.
- Over 3: `cur = -2 < 0`, so start fresh: `cur = 4`, `s = 3`. Better: best 4, overs 3 to 3.
- Over 4: extend, `cur = 3`. Not better.
- Over 5: extend, `cur = 5`. Better: best 5, overs 3 to 5.
- Over 6: extend, `cur = -1`. Not better.
- Over 7: `cur = -1 < 0`, start fresh: `cur = 5`, `s = 7`. Equal to the best, not larger, so the best stays overs 3 to 5.
- Over 8: extend, `cur = 6`. Better: best 6, overs 7 to 8.

We print `6 7 8`, the same as the brute force. Look at over 7: its `cur` of 5 ties the best, and we keep the older spell 3 to 5, because it has the smaller `l`. Then over 8 beats both.

Now Example 3, `2 -2 1 2 -5 1`, where the 0 matters:

- Over 1: `cur = 2`, `s = 1`. Best 2, overs 1 to 1.
- Over 2: extend, `cur = 0`.
- Over 3: `cur = 0` is not negative, so extend: `cur = 1`, `s` stays 1. Not better.
- Over 4: extend, `cur = 3`. Better: best 3, overs 1 to 4.
- Over 5: extend, `cur = -2`.
- Over 6: start fresh, `cur = 1`, `s = 6`. Not better.

We print `3 1 4`. With `cur <= 0` as the restart test, over 3 would start fresh, and we would print `3 3 4`.

**Why is it correct?** By induction on `i`: after over `i`, `cur` is the largest total of a spell ending on over `i`, and `s` is the smallest start that reaches it. For over 1 it is true. For over `i`, every spell ending there is either over `i` alone or a spell ending on over `i - 1` plus over `i`, and the best of the second kind is `cur + v[i]` with start `s`. We pick the larger, and on a tie (old `cur = 0`) the one with the smaller start. Every spell ends somewhere, so the best spell is the best `cur` over all `i`. Replacing only on a strictly larger total keeps the first `i` that reaches the maximum. One can check that no later end can have a smaller start with the same total: it would need a 0-sum block after the first end, and then the first end would already have extended into it. The brute force agrees on every small test.

Now the tempting wrong turns.

The first is the textbook "reset to 0" form:

```
best = 0, cur = 0
for each over: cur += v[i]; best = max(best, cur); if cur < 0: cur = 0
```

On Example 1 it still finds 6. **But this gives the wrong answer!** On Example 2 every over is negative, `cur` never gets above 0, and `best` stays 0. The program prints a total of 0, which is the total of an empty spell, and the statement forbids empty spells. The lesson: the starting value of a maximum must be a real candidate. Start `best` at `v[1]` with `l = r = 1`.

The second wrong turn is forgetting `s = i` on a fresh start. The total is correct, so the program passes any test that only checks the total. On Example 1 it prints `6 1 8`: the right total with a first over from a block that was dropped long ago. When a problem asks "where", test the "where" on a case with at least 1 fresh start before the best spell.

The third wrong turn is the `int`. In Java, `int cur` wraps silently: 3 overs of 10^9 give 3 · 10^9, which becomes a negative number, and the best spell is lost. In C++ signed overflow is undefined, which is worse. Use `long long` or `long`.

> **Note:** The 3 numbers we print come from 3 different lines: `best` from the comparison, `r` from the loop index, `l` from `s`, which only changes on a fresh start. Each line needs its own test, and a total-only test checks just 1 of them.

**C++: Kadane with the start and end.**

```cpp
long long cur = v[1];
int s = 1;
long long best = v[1];
int bl = 1, br = 1;
for (int i = 2; i <= n; i++) {
    if (cur < 0) { cur = v[i]; s = i; }   // start fresh, move s
    else cur += v[i];                     // extend, also on cur == 0
    if (cur > best) { best = cur; bl = s; br = i; }
}
cout << best << " " << bl << " " << br << "\n";
```

**Java: the same with `long`.**

```java
long cur = v[1];
int s = 1;
long best = v[1];
int bl = 1, br = 1;
for (int i = 2; i <= n; i++) {
    if (cur < 0) { cur = v[i]; s = i; }   // start fresh, move s
    else cur += v[i];                     // extend, also on cur == 0
    if (cur > best) { best = cur; bl = s; br = i; }
}
System.out.println(best + " " + bl + " " + br);
```

The array `v` has `n + 1` boxes so that over `i` is `v[i]`. Read the values with `in.nextLong()`, or at least add them into a `long`.

## Writing The Solution

If the walk above is clear, this part is short. This problem gives you an empty file, so you write the reading and printing yourself too. Sanity checks first:

- Do you read `n`, then exactly `n` values?
- Are `cur` and `best` 64-bit?
- Does `best` start at `v[1]` with `l = r = 1`, not at 0?
- Is the fresh start `cur < 0`, and does it set both `cur = v[i]` and `s = i`?
- Is the comparison `>`, so ties keep the earlier spell?
- Are the printed overs 1-based?

[[code-tabs]]

All 5 programs read the values, keep `cur` and `s`, start fresh only when `cur < 0`, and replace the best only on a strictly larger total. C++, Java and C use 64-bit integers. JavaScript numbers are exact up to 2^53, about 9 · 10^15, so totals of 2 · 10^14 are safe. Java reads the input with a small `BufferedReader` reader, because 2 · 10^5 numbers through `Scanner` would be slow. See how short the code is: the real work was in the 2 rules, "start fresh when negative" and "move the start with it".

## Testing / Reflection

Let's run the code on Example 1 and watch `cur`, `s` and the best change over by over.

[[visual:spell-dry-run]]

The running total goes 3, -2, then a fresh start at over 3 gives 4, 3, 5, -1, then a fresh start at over 7 gives 5 and 6. The best moves from overs 1 to 1, to 3 to 3, to 3 to 5, and finally to 7 to 8.

**Time complexity:** O(n). Each over is read once and does O(1) work. For `n = 2 · 10^5` that is about 2 · 10^5 steps, against about 2 · 10^10 for the brute force.

**Space complexity:** O(1) besides the input. We keep only `cur`, `s`, `best`, `l` and `r`. In fact the values could be processed as they are read, with no array at all, as the C reference does.

Interesting observations:

- **Fix the end, not the start.** The best spell ending on over `i` depends only on the best spell ending on over `i - 1`. That turns 2 · 10^10 spells into 2 · 10^5 decisions.
- **A negative block is dead weight.** Any spell that carries it would be better without it, so we drop it.
- **A 0 block is free.** It does not change the total, so the tie rule decides; here it says keep it.
- **The best must start from a real spell.** With all-negative values, 0 is a fake total.
- **Every printed number needs its own test.** The total, `l` and `r` come from different lines of code.

How we tested it:

- The brute force, trying every spell, checked every small test.
- Tests where every over is negative, including 2 · 10^5 of them, catch `best = 0`.
- Tests where the best spell starts after one or more fresh starts catch an `s` that never moves.
- Spells of overs near 10^9 whose totals pass 2^31 catch an `int` total.
- Tests built from small values with many 0-sum pieces, and hand cases like `2 -2 3`, catch a fresh start on `cur <= 0` and other tie mistakes.
- Long tests with `n = 2 · 10^5` make sure the solution is O(n).

Common mistakes:

- Starting the best at 0, so all-negative input prints 0.
- Resetting `cur` without moving `s`.
- Starting fresh on `cur <= 0`, which moves `l` later on a tie.
- Using `>=` when updating the best, which moves to a later spell on a tie.
- Keeping totals in `int`.
- Printing 0-based overs.

Related problems in this chapter: `mandi-best-trade` (the same "start fresh or extend" idea, run on day-to-day price changes), `worst-loss-stretch` (Kadane for the smallest total instead of the largest), and `longest-best-stretch` (the best total again, with a different tie rule: the longest spell).

Interview follow-ups:

- **What if empty spells were allowed?** Then the answer is never below 0, and starting `best` at 0 becomes correct. Always ask which version you have.
- **What if the overs form a circle, so a spell may wrap from the last over to the first?** Either the best spell does not wrap (plain Kadane), or it wraps, and then it is the total minus the worst block in the middle. That is `circular-ring-best-sum`.
- **What if the spell must be at least `k` overs long?** Combine Kadane with a prefix sum: the last `k` overs are forced, and the part before them is the best spell ending just before, or nothing. That is `best-stretch-min-length-k`.
- **What if the tie rule asked for the longest spell?** Then a 0 block should always be kept, and among equal totals the later end wins. That is `longest-best-stretch`.
- **What if we needed the best spell inside many query ranges?** That needs a segment tree that stores, for each piece, its total, best prefix, best suffix and best block. It comes later in the course.

**Revision card:** keep `cur` and its start `s`; if `cur < 0` then `cur = v[i]`, `s = i`, else `cur += v[i]`; if `cur > best` then record `best`, `l = s`, `r = i`; start `best` at `v[1]`; O(n), O(1), 64-bit.

**Kadane is one question asked at every over, "start fresh or extend?", and the answer is "start fresh only when the past is negative", with the start index moving every time you do.**
