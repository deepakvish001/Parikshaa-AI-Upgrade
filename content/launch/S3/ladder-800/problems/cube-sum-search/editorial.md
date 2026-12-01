## Problem

**For each number `x` with `1 ≤ x ≤ 10^12`, count the pairs of whole numbers `a` and `b` with `1 ≤ a ≤ b` and `a³ + b³ = x`.**

```
Input:
4
1729
9
35
10

Output:
2
1
1
0
```

1729 = 1³ + 12³ = 9³ + 10³, so it has 2 ways. 9 = 1³ + 2³ and 35 = 2³ + 3³ have 1 way each. 10 has none: 1 + 8 = 9 and 8 + 8 = 16, and nothing lands on 10.

## Understand The Problem

In our own words: the maths club at Kumbakonam remembers the famous taxi story. Hardy said the taxi number 1729 was dull, and Ramanujan replied that it is the smallest number that is a sum of 2 cubes in 2 different ways. The club now checks other numbers. For each `x`, we count the unordered pairs of positive cubes that add up to `x`. The pair `1³ + 12³` and the pair `12³ + 1³` are the same pair, which is why the statement asks for `a ≤ b`.

The phrases that matter:

- **"`1 ≤ a ≤ b`".** Both numbers are at least 1, so `0³` is not allowed: 8 = 0³ + 2³ does not count. And `a = b` is allowed: 2 = 1³ + 1³ is 1 way, and 16 = 2³ + 2³ is 1 way.
- **"`x ≤ 10^12`".** This decides the size of the search. If `b³ ≤ x ≤ 10^12`, then `b ≤ 10^4`, because 10^4 cubed is exactly 10^12. So every possible `a` and `b` lies between 1 and 10^4.
- **"`t ≤ 100`".** There are only 100 numbers. We can afford around 10^4 steps per number easily, but not 10^8.
- **The values.** `x` and the cubes go up to 10^12. That is far past the `int` range, so in C++ and Java every cube must be computed as `long long` or `long`.

It helps to see how fast cubes grow:

| `b` | 1 | 2 | 3 | 5 | 10 | 12 | 100 | 1000 | 10000 |
|---|---|---|---|---|---|---|---|---|---|
| `b³` | 1 | 8 | 27 | 125 | 1000 | 1728 | 10^6 | 10^9 | 10^12 |

By `b = 10000` the cube has already reached the largest `x`. So the list of all cubes we could ever need has only 10^4 entries.

**The clue in the statement.** The limit `x ≤ 10^12` together with cubes is the hint. A cube grows so fast that its root is small: the cube root of 10^12 is only 10^4. Whenever a statement has a big limit on a power, take the root of the limit: if the root is small, you can simply try every value of 1 unknown and compute the other one. This is brute force, but brute force over a small range, which is often the whole solution of an 800 problem.

> **Note:** Before you search for a clever formula, take the root of the limit. A limit of 10^12 on a cube means only 10^4 candidates; a limit of 10^18 on a square means 10^9 candidates, which is already too many.

## Coming Up With The Solution

**The first question to ask:** if we fix `a`, how many choices are left for `b`? Exactly 1: `b³` must be `x - a³`, so `b` is the cube root of `x - a³`, if that is a whole number. So we only need to try every `a`, and for each `a` check 1 number. Let us test this on small cases.

**Example 1:** `x = 9` → 1.

**Why this example?** Try `a = 1`: the rest is 9 - 1 = 8, and 8 = 2³, so `b = 2`. That is a pair with `a ≤ b`. Try `a = 2`: the rest is 9 - 8 = 1, which is 1³, but then `b = 1 < a = 2`. That is the same pair, written the other way round. So we must stop `a` before it passes `b`, or we count each pair twice.

**Example 2:** `x = 1729` → 2.

**Why this example?** Go through `a = 1, 2, 3, ...`. At `a = 1` the rest is 1728 = 12³: a pair. At `a = 9` the rest is 1729 - 729 = 1000 = 10³: a second pair. At `a = 10` the rest is 729 = 9³, but now `b = 9 < 10`, the mirror of the second pair. At `a = 12` the rest is 1 = 1³, the mirror of the first. So the search must stop at the point where `a` would become larger than `b`.

**Where exactly does `a` stop?** We want `a ≤ b`. Since cubes grow with the number, `a ≤ b` is the same as `a³ ≤ b³`, and `b³ = x - a³`. So `a³ ≤ x - a³`, which is **`2 · a³ ≤ x`**. For `x = 1729`, `2 · 9³ = 1458 ≤ 1729`, so `a = 9` is tried; `2 · 10³ = 2000 > 1729`, so the search stops before `a = 10`. Exactly the 2 pairs are counted.

**Example 3:** `x = 16` → 1.

**Why this example?** `a = 1`: the rest is 15, not a cube. `a = 2`: the rest is 16 - 8 = 8 = 2³, so `b = 2 = a`. This is the pair `2³ + 2³`. The test for `a = 2` is `2 · 8 = 16 ≤ 16`: it holds with equality. The bound must allow equality, or this pair is lost.

**Example 4:** `x = 10` → 0.

**Why this example?** `a = 1`: the rest is 9, not a cube. `a = 2` is not tried, since `2 · 8 = 16 > 10`. Answer 0. A number can be between 2 sums of cubes and match none.

**Example 5:** `x = 87539319` → 3.

**Why this example?** It is the smallest number with 3 ways: 167³ + 436³, 228³ + 423³ and 255³ + 414³. The loop tries `a` from 1 while `2 · a³ ≤ 87539319`, that is up to `a = 352`, and finds a cube rest exactly at `a = 167`, `228` and `255`. The count can be more than 2, so the answer is a real count, not a YES or NO.

**The tempting wrong turn.** Many people write the loop as `for (a = 1; 2 * a * a * a < x; a++)`. It looks the same, and on every sample it gives the right answer, because no sample has a pair with `a = b`. **But this gives the wrong answer!** For `x = 16`, the loop checks `2 · 8 < 16`, which is false, so `a = 2` is never tried, and the program prints 0 instead of 1. The same happens for `x = 2`, `x = 54`, `x = 2000`, and every `x = 2 · a³`. The bug is a single character: `<` instead of `<=`. The hidden tests have these numbers.

### Brute force

The plainest search tries every pair. Let `a` go from 1 upwards, and for each `a`, let `b` go from `a` upwards while `a³ + b³ ≤ x`. Count the pairs where the sum equals `x`.

```
count = 0
a = 1
while a^3 + a^3 <= x:
    b = a
    while a^3 + b^3 <= x:
        if a^3 + b^3 == x: count += 1
        b += 1
    a += 1
```

It is clearly correct, and it needs no cube roots at all: it looks at every pair `a ≤ b` whose sum can still be `x`. But for `x` near 10^12, both `a` and `b` go up to about 10^4, so it tries about 5 · 10^7 pairs for 1 number. With 100 numbers that is 5 · 10^9 steps: far too slow in any language. We keep it to check the fast solution on `x` up to a few thousand.

### Optimal

Fix `a`, and compute `b` instead of searching for it.

```
for each x:
    count = 0
    for a = 1, 2, 3, ... while 2 * a^3 <= x:
        rest = x - a^3
        if rest is a perfect cube: count += 1
    print count
```

**Proof that it counts each pair exactly once.** Take any pair `a ≤ b` with `a³ + b³ = x`. Then `2 · a³ ≤ a³ + b³ = x`, so this `a` is inside the loop, and for it `rest = b³`, a perfect cube: the pair is counted. Each `a` gives at most 1 `b`, because the cube root of `rest` is a single number. And a counted `a` always has `b³ = rest = x - a³ ≥ a³`, so `b ≥ a`: no mirror pair is counted.

**A short trace with equality.** Take `x = 2000`. `a = 1`: rest 1999, not a cube. `a = 2`: rest 1992, no. And so on up to `a = 9`: rest 1271, no. `a = 10`: the bound check is `2 · 1000 = 2000 ≤ 2000`, true, so we try it: rest 1000 = 10³, a pair with `a = b = 10`. `a = 11`: `2 · 1331 = 2662 > 2000`, stop. Count 1. The only pair sits exactly on the boundary.

**How do we test "rest is a perfect cube"?** There are 2 safe ways.

1. **A set of cubes.** Before reading the input, put `1³, 2³, ..., 10000³` into a hash set. Then `rest in CUBES` is 1 lookup. This is what our Python version does.
2. **An integer cube root with a correction.** Compute `b = round(cbrt(rest))` with floating point, then fix it with integer checks: while `b³ > rest`, lower `b`; while `(b + 1)³ ≤ rest`, raise `b`. Then `rest` is a cube exactly when `b³ = rest`. This is what our C++, Java, C and JavaScript versions do.

**Why the correction?** A `double` has about 15 or 16 correct digits, and the cube root function returns the closest `double` it can, not always the exact whole number. Worse, `pow(rest, 1.0 / 3)` cannot even get the exponent right: 1.0 / 3 is stored as 0.333...3, a bit less than 1/3. For `rest = 1728` it returns 11.999999999999998. Cast to an integer, that becomes 11, and `11³ = 1331 ≠ 1728`: the pair `1³ + 12³` is missed. Rounding first, and then checking with whole numbers, removes the problem completely, because the final test `b³ = rest` uses no floating point at all.

**How fast is it?** The loop runs while `2 · a³ ≤ x ≤ 10^12`, so `a ≤ 7937`. Each step does a few multiplications. For 100 numbers that is under 10^6 steps, which takes a few hundredths of a second even in Python.

**Compare the 2 searches.** For `x` near 10^12, the brute force tries about 5 · 10^7 pairs, while the optimal loop tries at most 7937 values of `a`. Both are "try everything", but the second one tries everything along only 1 axis. The cube root check replaces the whole inner loop over `b`. This is the most common shape of an 800 brute force: 2 unknowns tied by an equation, 1 of them looped, the other computed.

> **Note:** When a loop bound comes from an inequality, write the inequality down first, here `a ≤ b` → `2 · a³ ≤ x`, and copy its sign into the code. Then test the case where it holds with equality.

**C++ details.** Use `long long` for `x`, `a`, `rest` and `b`. `2 * a * a * a` with `a` as `long long` stays below about 10^12, safe. If `a` were an `int`, `a * a * a` would overflow for `a` above 1290. Use `llround(cbrt((double)rest))` and then the 2 correcting `while` loops.

**Java details.** Use `long` everywhere. `Math.round(Math.cbrt(rest))` returns a `long`; correct it with the same 2 loops. Never write `(long) Math.pow(rest, 1.0 / 3)`: that is the truncated version that misses 1728.

**Python and JavaScript.** In Python, a set of 10^4 cubes is the simplest. In JavaScript all values up to 10^12 are exact in a `Number`, so `Math.cbrt` with the correction works; `b * b * b` for `b` up to about 10^4 is also exact.

## Writing The Solution

A checklist from the statement, before typing:

- Is the loop bound `2 · a³ ≤ x`, with `<=`, so that `a = b` is tried?
- Is the cube test done with whole numbers in the end, not with a raw floating point result?
- Are all cubes computed in 64 bits?
- Is there 1 line per number, with only the count?

[[code-tabs]]

The Python version uses the set of cubes. The other versions compute the cube root and correct it; both ways give exactly the same counts.

## Testing / Reflection

Let us watch the code on sample 1: the numbers 1729, 9, 35 and 10.

[[visual:cube-pairs-dry-run]]

For 1729, the loop finds a cube rest at `a = 1` (rest 1728) and at `a = 9` (rest 1000): count 2. For 9, it finds rest 8 at `a = 1`: count 1. For 35, the loop tries `a = 1` (rest 34, no) and `a = 2` (rest 27, yes): count 1. For 10, only `a = 1` is tried, rest 9 is not a cube: count 0. The 4 answers match.

First, run the samples. All 3 pass even with `<` in the loop bound, which is exactly why they are not enough. Then check by hand a few numbers picked to break each wrong idea:

- `2`, `16`, `54`, `2000`: each is `2 · a³`. The answer is 1. A strict bound `<` prints 0.
- `999998011906 = 2 · 7937³`: the largest `x = 2 · a³` below 10^12. Its pair needs the very last value of `a`.
- `1729` and `87539319`: 2 and 3 ways. A truncated `pow` cube root misses some of them.
- `1000000000000`: 10^12 itself, which is 10^4 cubed. With `a ≥ 1` it has no pair: answer 0.

Then the stress test: the brute force against our solution on many random small numbers, where more than half are built as `a³ + b³` so that the answer is often 1 or more.

```
for i in $(seq 1 300); do
  echo "$i 50 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

All 300 rounds matched. With the strict bound in place of `./ref`, the loop stopped in the very first round: among 50 random numbers, at least 1 was `2 · a³` with `a ≤ 14`.

A cheap trick helps to see such bugs before submitting: print the last value of `a` that the loop tried, for a few `x`. For `x = 16` it must be 2, and for `x = 2000` it must be 10. If your loop prints 1 and 9, its bound is 1 short. This takes 1 minute, and it checks the exact spot where the bug lives.

> **Note:** An off-by-one error in a loop bound fails only on the boundary value. Random tests may miss it for a long time. Always add the boundary case by hand: here, a number whose only pair has `a = b`.

**Time complexity:** O(x^(1/3)) per number, at most about 7937 steps, so O(100 · 7937) in total.

**Space complexity:** O(1) for the cube-root version, O(10^4) for the set of cubes.

Interesting observations:

- **Fixing 1 unknown turns a 2-dimensional search into a 1-dimensional one.** The second unknown is computed, not searched.
- **The root of the limit is the size of the search.** 10^12 under a cube is only 10^4.
- **Floating point is a fine guess, never a final answer.** Round it, then confirm with whole numbers.

Common mistakes:

- Writing `2 * a * a * a < x` instead of `<=`, which loses the pairs with `a = b`.
- Taking the cube root with `(long) pow(y, 1.0 / 3)` and no correction.
- Computing `a * a * a` in a 32-bit `int`.
- Letting `a` run up to `b` or to 10^4 without the `a ≤ b` bound, which counts every pair twice.

**The trap this problem trains: the loop bound stops 1 step short.** The condition `a ≤ b` becomes `2 · a³ ≤ x`, and typing `<` instead of `<=` throws away exactly the pairs with `a = b`. No sample has such a pair, so the wrong loop passes them all, and fails on `x = 16`. Before every submit, write the bound as an inequality from the statement, check whether it includes equality, and test the value that makes it exactly equal.

Related problems: `step-count-ranges` in this chapter is also about getting an inclusive bound right, and `small-range-brute-pair` from earlier in S3 is another search where the limits make it small enough to try every value.

Interview follow-ups:

- **What if `a` and `b` may be 0?** Then a cube `x = b³` also counts as `0³ + b³`. Start `a` at 0 and add the set entry `0³ = 0`.
- **What if `x` goes up to 10^18?** Then `a` goes up to about 7.9 · 10^5. That is still fine for 100 numbers, but `2 · a³` and `(b + 1)³` must not overflow: 10^18 fits in a signed 64-bit integer, but compute carefully, or use the set lookup with a sorted array and binary search.
- **What if we want `a³ - b³ = x` instead?** Then `b` is not bounded by `x` directly: `a³ - b³ ≥ 3b² + 3b + 1`, so `b` is at most about the square root of `x / 3`. Again, take the bound from the inequality, then loop.
- **What if we must print the pairs too?** Keep a list of the pairs `(a, b)` found in the loop. They come out in increasing order of `a`, and so in decreasing order of `b`. At most 3 pairs exist below 10^12, so the output stays tiny.

**Fix 1 unknown and compute the other, take the size of the search from the root of the limit, and copy `<=` from the inequality into the loop: a bound that is 1 short loses exactly the edge case.**
