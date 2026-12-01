## Problem

**Given `n`, count the triples of whole numbers `1 ≤ a ≤ b ≤ c ≤ n` that are the sides of a triangle with no angle above 90 degrees.**

```
Input:
4

Output:
11
```

For `n = 4` the good triples are (1, 1, 1), (1, 2, 2), (2, 2, 2), (1, 3, 3), (2, 3, 3), (3, 3, 3), (1, 4, 4), (2, 4, 4), (3, 4, 4), (4, 4, 4) and (3, 3, 4). That is 11. A triple like (2, 3, 4) is a triangle, but its angle facing the side 4 is wider than 90 degrees, so it does not count.

## Understand The Problem

The story: Lakshmi is a carpenter in Thrissur. She makes triangular corner brackets for shelves from 3 rods with whole lengths, each at most `n` centimetres. A bracket must sit flat in a wall corner, so none of its angles may be wider than a right angle; a right angle itself is fine. Two brackets are the same if they use the same 3 lengths, in any order. How many different brackets can she make?

**The first question to ask.** This chapter sorts easy problems into a few families. This one is in the **small brute force** family. The first question there is: *how many candidates are there, and can we afford to check every one?* Here a candidate is a triple `a ≤ b ≤ c` with `c ≤ n` and `n ≤ 200`. That is at most about 200^3 / 6 ≈ 1.35 million triples. A computer checks 1.35 million triples in a few milliseconds. So the answer to the first question is "yes, check them all", and the only real work is to write the check correctly.

The input and output, as questions:

- **What is the input?** 1 number `n`, from 1 to 200.
- **What do we print?** 1 number: how many triples are good.
- **Do equal sides count?** Yes. (2, 2, 2) and (1, 3, 3) are good triples.
- **Does order matter?** No. We count each set of 3 lengths once, which is why we write it as `a ≤ b ≤ c`.
- **Is a right angle allowed?** Yes: "no angle **above** 90 degrees". (3, 4, 5) counts.

> **Note:** "Above 90" and "at least 90" are different problems. Read the comparison word in the statement twice, and find the smallest case where it matters. Here it is (3, 4, 5), the first right-angled triangle with whole sides.

The shape of the solution:

```
read n -> for every triple a <= b <= c <= n: check it -> print the count
```

## Coming Up With The Solution

**The check.** Before counting, we need a clean test for 1 triple.

The longest side of a triangle faces its widest angle. With `a ≤ b ≤ c`, the widest angle is the one facing `c`. By the law of cosines, `c^2 = a^2 + b^2 - 2ab·cos(C)`, where `C` is that angle. The angle `C` is at most 90 degrees exactly when `cos(C) ≥ 0`, that is, when `c^2 ≤ a^2 + b^2`. So:

**A triple `a ≤ b ≤ c` with no angle above 90 degrees satisfies `a^2 + b^2 ≥ c^2`.**

What about "is it a triangle at all"? We would normally also check `a + b > c`. But we do not need to. If `a^2 + b^2 ≥ c^2`, then `(a + b)^2 = a^2 + b^2 + 2ab > a^2 + b^2 ≥ c^2`, because `2ab > 0`. So `a + b > c` already holds. The other 2 triangle rules, `a + c > b` and `b + c > a`, hold anyway because `c` is the longest side. So **1 check is enough**: `a^2 + b^2 ≥ c^2`.

**Small cases by hand.** Let's count for small `n`, adding the triples whose longest side is `c = n` each time.

- `n = 1`: (1, 1, 1). Count 1.
- `n = 2`, new triples with `c = 2`: (1, 2, 2) and (2, 2, 2) work; (1, 1, 2) fails, since 1 + 1 < 4. Count 3.
- `n = 3`, `c = 3`: (1, 3, 3), (2, 3, 3), (3, 3, 3) work. (2, 2, 3): 4 + 4 = 8 < 9, fails. (1, 2, 3), (1, 1, 3) fail too. Count 6.
- `n = 4`, `c = 4`: (1, 4, 4), (2, 4, 4), (3, 4, 4), (4, 4, 4) work, and (3, 3, 4): 9 + 9 = 18 ≥ 16, works. (2, 3, 4): 4 + 9 = 13 < 16, fails. Count 11.
- `n = 5`, `c = 5`: the 5 triples (a, 5, 5); (4, 4, 5): 32 ≥ 25; (3, 4, 5): 9 + 16 = 25, exactly 25, works; (2, 4, 5): 20 < 25, fails; (3, 3, 5): 18 < 25, fails. That is 7 new ones. Count 18.

The counts are 1, 3, 6, 11, 18.

**The tempting guesses.** Look at 1, 3, 6. These are the triangular numbers `n(n + 1) / 2`. Now look at 1, 3, 6, 11: the differences are 2, 3, 5, and each difference seems to be the sum of the 2 before it, like Fibonacci. Both guesses fit some of the table. **But this gives the wrong answer!** The triangular guess says 10 for `n = 4`, and the real count is 11. The Fibonacci guess says 11 + 8 = 19 for `n = 5`, and the real count is 18. Neither guess comes with a reason, and that is exactly why they break. The triangular numbers count only the triples with `b = c`: those always work, because `a^2 + c^2 ≥ c^2`. But other triples, like (3, 3, 4), work too.

This is the misconception the chapter warns about: a pattern that fits the first values is not an answer. Here there is no need to guess at all, because the limit is small enough to count exactly.

**Example 1:** `n = 4` → 11.

**Why this example?** It is the first `n` where a triple with `b < c` counts, (3, 3, 4), so it breaks the triangular guess.

**Example 2:** `n = 5` → 18.

**Why this example?** It contains (3, 4, 5), a right angle exactly. A program that uses `>` instead of `≥` prints 17 here. It also breaks the Fibonacci guess.

**Example 3:** `n = 1` → 1.

**Why this example?** The smallest input. The only triple is (1, 1, 1), an equilateral triangle, and it counts.

**Example 4:** `n = 200` → 301998.

**Why this example?** It is the largest input, and the reason we may use 3 nested loops: about 1.35 million triples, checked in milliseconds.

### Brute force

The most careful version checks everything with no shortcut: for each triple `a ≤ b ≤ c`, check all 3 triangle rules and all 3 angles with the law of cosines.

```
count = 0
for a = 1 .. n:
  for b = a .. n:
    for c = b .. n:
      triangle = a + b > c and a + c > b and b + c > a
      angles   = c*c <= a*a + b*b and b*b <= a*a + c*c and a*a <= b*b + c*c
      if triangle and angles: count = count + 1
```

It is plainly correct. It is our checker. It is already fast enough for `n ≤ 200`, but it does 6 checks where 1 is enough.

### Optimal

Use the 2 facts we proved: with `a ≤ b ≤ c`, the only angle that can pass 90 degrees faces `c`, and `a^2 + b^2 ≥ c^2` already makes a triangle.

```
count = 0
for c = 1 .. n:
  for b = 1 .. c:
    for a = 1 .. b:
      if a*a + b*b >= c*c: count = count + 1
print count
```

**Why is O(n^3) fine here?** The number of triples with `a ≤ b ≤ c ≤ n` is `n(n + 1)(n + 2) / 6`. For `n = 200` that is 200 · 201 · 202 / 6 = 1353400. Each check is 3 multiplications and 1 comparison. A rough rule says a C++ program does about 10^8 simple steps per second, so 1.35 · 10^6 steps take about 1 / 70 of a second. Even Python, about 50 times slower, finishes well inside the limit. That is the small-brute argument in 1 line: count the candidates, multiply by the cost of 1 check, and compare with 10^8.

Would the same loop survive `n = 2000`? Then there are about 1.3 · 10^9 triples. That is too many for 1 second. So the limit 200 is not an accident: it was chosen so that the triple loop passes.

Let's walk `n = 3`. `c = 1`: `b = 1`, `a = 1`: 1 + 1 ≥ 1, count 1. `c = 2`: `b = 1`, `a = 1`: 2 < 4, no. `b = 2`, `a = 1`: 1 + 4 ≥ 4, count 2. `a = 2`: 8 ≥ 4, count 3. `c = 3`: `b = 1`: 2 < 9, no. `b = 2`: `a = 1`: 5 < 9; `a = 2`: 8 < 9, no. `b = 3`: `a = 1`: 10 ≥ 9, count 4; `a = 2`: 13 ≥ 9, count 5; `a = 3`: 18 ≥ 9, count 6. The answer is 6, as in our table.

**Why squares and not angles?** You could compute the angle with `acos` and compare it with 90 degrees. Do not. `acos` works with floating-point numbers, and a right angle like the one in (3, 4, 5) may come out as 90.00000000001 or 89.99999999999. Then the answer depends on rounding. With squares everything stays in whole numbers: 9 + 16 = 25 is exact, and `>=` decides the right angle without any doubt. Whenever a geometry check can be written with whole numbers, write it that way.

**A sanity check on the size of the answer.** For `n = 200` there are 1353400 triples with `a ≤ b ≤ c`. Of those, 681750 are triangles at all, about half. Of the triangles, 301998 have no angle above 90 degrees, about 44%. So roughly 1 triple in 5 is good. If your program printed a number bigger than 1353400, or a tiny one like 20100, you would know at once that something is off, even without a brute force. Estimating the size of an answer before you trust it is a cheap habit that catches many bugs.

**What the loops really do for 1 value of `c`.** Fix `c = 5`. The loop tries `b = 1, 2, 3, 4, 5` and, for each `b`, every `a` up to `b`. For `b = 1, 2, 3` no `a` works, because even `a = b` gives at most 9 + 9 = 18 < 25. For `b = 4`, `a = 3` and `a = 4` work. For `b = 5`, all 5 values of `a` work. So `c = 5` adds 7, which matches our table. Notice that for a fixed `b`, once 1 value of `a` works, every bigger `a` works too. That is the idea behind the faster method in the follow-ups.

**Wrong turn 1: the triangular closed form.** Printing `n(n + 1) / 2` matches `n = 1, 2, 3` and is O(1). It fails from `n = 4` on, and the gap grows fast: for `n = 200` it prints 20100 instead of 301998.

**Wrong turn 2: the Fibonacci differences.** It matches `n = 1` to `4`, so it passes both samples. It fails from `n = 5`, and for `n = 200` it prints a number with 43 digits, since Fibonacci numbers grow exponentially while the true count grows like `n^3`.

**Wrong turn 3: `>` instead of `≥`.** Writing `a*a + b*b > c*c` counts only the triangles where every angle is below 90 degrees. It throws away every right-angled triangle: (3, 4, 5), (6, 8, 10), (5, 12, 13), and so on. With sides up to 4 there is no right triangle, so it passes both samples. It first fails at `n = 5`.

> **Note:** A closed form you guessed is still a guess. When the limits let you count exactly, count exactly, and use the exact counts to test any formula you hope to find later.

**C++.** `a*a + b*b` is at most 2 · 200^2 = 80000, so `int` is safe. The count is at most 1353400, which also fits in `int`, but `long long` costs nothing. Use plain `cin >> n`; there is only 1 number.

**Java.** Same: `int` for the sides, `long` for the count to be safe. Read the 1 line with `BufferedReader`. The JIT compiles the loop quickly; 1.35 million steps are nothing.

**Python.** The triple loop runs 1.35 million times for `n = 200`. That takes well under 1 second, inside the 3-second limit. If you want it faster, compute `c*c` once per `c`.

## Writing The Solution

Before typing, check:

- Do the loops give `a ≤ b ≤ c`, so each set of lengths is counted once?
- Is the check `a*a + b*b >= c*c`, with `>=`?
- Does `c` go up to `n` inclusive?
- Is (1, 1, 1) counted for `n = 1`?

[[code-tabs]]

All 5 versions run `c` from 1 to `n`, `b` from 1 to `c`, and `a` from 1 to `b`. Each triple is counted when `a*a + b*b >= c*c`. The count is printed once at the end.

## Testing / Reflection

Let's watch the Python version on sample 2, `n = 3`.

[[visual:triples-dry-run]]

The counter grows at (1, 1, 1), then at (1, 2, 2) and (2, 2, 2), then at (1, 3, 3), (2, 3, 3) and (3, 3, 3). The triples (1, 1, 2), (1, 1, 3), (1, 2, 3) and (2, 2, 3) fail the check, so they never appear as frames. The answer is 6.

The edge cases by hand:

- `n = 1`: 1, the single triple (1, 1, 1).
- `n = 2`: 3. The triple (1, 1, 2) is not even a triangle, since 1 + 1 = 2, and the check rejects it because 1 + 1 < 4.
- `n = 4`: 11, the first `n` with a triple (3, 3, 4) where `b < c`.
- `n = 5`: 18, the first right angle (3, 4, 5).
- `n = 10`: the right triangle (6, 8, 10) appears for the first time, and it must count.
- `n = 200`: 301998, the largest answer.

Then a check of all 200 inputs against the brute force:

```
for n in $(seq 1 200); do
  echo $n > t.in
  a=$(python3 brute.py < t.in); b=$(python3 reference.py < t.in)
  [ "$a" = "$b" ] || echo "differ at n = $n"
done
```

There are only 200 possible inputs, so we can check every one of them. They all agree. The `>` version differs from `n = 5` on, the Fibonacci version from `n = 5` on, and the triangular formula from `n = 4` on.

> **Note:** When a problem has very few possible inputs, test all of them. Here 200 runs of the brute force prove the program correct for every input it can ever get.

**Time complexity:** O(`n^3`): `n(n + 1)(n + 2) / 6` ≈ 1.35 · 10^6 checks for `n = 200`.

**Space complexity:** O(1).

Interesting observations:

- **Sort first, then 1 check.** Writing the triple as `a ≤ b ≤ c` tells us which angle is the widest, and then `a^2 + b^2 ≥ c^2` is the whole rule.
- **The triangle rule comes for free.** `a^2 + b^2 ≥ c^2` forces `a + b > c`, a short proof that saves a check and a bug.
- **Small limits replace formulas.** Many "count the triples" problems have a clever formula. With `n ≤ 200` you do not need one; you need a correct loop.
- **Few inputs, full proof.** With only 200 possible inputs, running the brute force on every one of them is a complete check. That is rare, and worth noticing whenever it happens.

How we tested it:

- The brute force with all 6 checks ran on all 200 inputs.
- `n = 4` catches the triangular formula.
- `n = 5` and `n = 10` catch `>` instead of `≥`.
- `n = 5` catches the Fibonacci differences.
- `n = 200` checks the time and the largest count.

Common mistakes:

- Guessing a formula from `n ≤ 4`.
- Using `>` and losing the right triangles.
- Counting (1, 2, 2) and (2, 1, 2) as different triples.
- Forgetting the equilateral triples like (1, 1, 1).
- Checking the angle facing `a` instead of the one facing `c`.

Related problems in this chapter: `small-range-brute-pair` (another problem where the limit 100 lets us try every candidate) and `pattern-proof-tiles` (where small cases lead to a pattern, and this time the pattern is proved).

Interview follow-ups:

- **What if `n` is up to 10^4?** For each pair `b ≤ c`, the good values of `a` are those with `a^2 ≥ c^2 - b^2` and `a ≤ b`: a range, so count it with 1 integer square root. That is O(`n^2`), about 5 · 10^7 for `n = 10^4`.
- **What if we want only the right-angled triangles?** Change `>=` to `==`. For `n = 200` there are far fewer of them, and a formula-free loop still works.
- **What if the sides must be all different?** Use `a < b < c` in the loops; the check stays the same.
- **What if we want the obtuse triangles instead?** Count the triangles with `a + b > c` and subtract the good ones counted here; the 2 checks together split every triangle into "no angle above 90" and "1 angle above 90".

**Revision card:** sort the triple as `a ≤ b ≤ c`; it has no angle above 90 degrees exactly when `a^2 + b^2 ≥ c^2`, and that already implies `a + b > c`. With `n ≤ 200` there are about 1.35 · 10^6 triples, so count them all with 3 loops. Traps: a formula guessed from small `n` (triangular numbers, Fibonacci differences), `>` instead of `≥`.

**When the limit is small, count every candidate, and spend your thinking on making the check short and correct.**
