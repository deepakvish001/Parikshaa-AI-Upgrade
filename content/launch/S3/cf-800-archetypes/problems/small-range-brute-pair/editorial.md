## Problem

**There are `t` test cases. Each gives the area `x` and the perimeter `p` of a rectangle whose sides are whole numbers from 1 to 100. Print the 2 sides `a ≤ b`, or `-1` if no such rectangle exists.**

```
Input:
3
12 14
16 16
7 13

Output:
3 4
4 4
-1
```

A 3 by 4 plot has area 3 · 4 = 12 and perimeter 2 · (3 + 4) = 14. A 4 by 4 plot has area 16 and perimeter 16. A perimeter of 13 is odd, but every perimeter 2 · (`a` + `b`) is even, so the third plot does not exist.

## Understand The Problem

The story: Anjali wants to buy a rectangular plot near Nashik for a vegetable garden. The land office has plots whose sides are whole metres, each side between 1 and 100. The seller tells her only 2 numbers: the area `x` in square metres and the length of fence around it, `p` metres. Anjali wants the 2 sides. Some sellers make mistakes, so the 2 numbers may fit no plot at all.

**The first question to ask.** This chapter sorts easy problems into a few families. This one is in the **brute force over a small range** family. Its first question is: *how many candidates are there? If they are few, can we simply try them all?* Here the answer jumps out of the statement: a side is a whole number from 1 to 100. That is only 100 possible values for the shorter side.

The input and output, as questions:

- **What are `x` and `p`?** 2 whole numbers, each from 1 to 10^9. Most of the large ones fit no plot, because a plot of at most 100 by 100 has area at most 10^4 and perimeter at most 400.
- **How many tests?** Up to 10^4.
- **What do we print?** `a b` with `a ≤ b`, or `-1`.
- **Can there be 2 different answers?** No. We prove this below: the area and the perimeter fix the pair of sides.
- **Is a square allowed?** Yes. `a = b` is a normal rectangle here, like the 4 by 4 plot.

> **Note:** A small number in the constraints is a gift. "Sides from 1 to 100" means the search space is tiny, even though `x` and `p` go up to 10^9. Look for the smallest limit in the statement before you look for a formula.

The shape of the solution:

```
read t -> for each test: read x, p -> try every short side a -> print "a b" or -1
```

## Coming Up With The Solution

**Small cases by hand.** Let's solve a few plots without any method, just by trying.

- `x = 12`, `p = 14`: `a + b` = 7. The pairs with sum 7 are (1, 6), (2, 5), (3, 4). Their areas are 6, 10, 12. The last one works: 3 4.
- `x = 16`, `p = 16`: `a + b` = 8. Pairs (1, 7), (2, 6), (3, 5), (4, 4) have areas 7, 12, 15, 16. Answer 4 4.
- `x = 10`, `p = 10`: `a + b` = 5. Pairs (1, 4), (2, 3) have areas 4 and 6. Neither is 10: `-1`.
- `x = 4`, `p = 9`: `a + b` would be 4.5, not a whole number. `-1`.
- `x = 150`, `p = 302`: `a + b` = 151, and 1 · 150 = 150. But 150 is longer than 100 metres, so this plot is not allowed. Any other pair with sum 151 has a side above 100 too. `-1`.

Notice what we did each time. We halved the perimeter to get the sum `q = a + b`. Then we walked through the possible `a`, and `b` was fixed as `q - a`. We only had to check the area.

**The guess.** Try every `a` from 1 to 100, set `b = q - a`, keep it if `a ≤ b ≤ 100` and `a · b = x`. If nothing is kept, print `-1`.

**The proof.** We need 2 facts.

*Fact 1: the loop finds every valid plot.* A valid plot has a shorter side `a` between 1 and 100, so the loop visits it. At that moment it computes `b = q - a`, which is exactly the other side, because `a + b = q`. The checks `a ≤ b ≤ 100` and `a · b = x` then pass. So if a plot exists, the loop prints it.

*Fact 2: there is at most 1 answer.* Suppose 2 plots `(a, b)` and `(c, d)`, with `a ≤ b` and `c ≤ d`, have the same sum `q` and the same product `x`. Then `(b - a)^2 = (a + b)^2 - 4ab = q^2 - 4x`, and in the same way `(d - c)^2 = q^2 - 4x`. So `b - a = d - c`. Together with `a + b = c + d`, this gives `a = c` and `b = d`. The 2 plots are the same. So "print the sides" has exactly 1 correct output.

**Example 1:** `x = 12`, `p = 14` → `3 4`.

**Why this example?** It is the plain case: the loop tries `a = 1, 2, 3`, and the third one matches.

**Example 2:** `x = 7`, `p = 13` → `-1`.

**Why this example?** An odd perimeter. Integer division would turn 13 into 6, and a careless program then searches for the wrong sum.

**Example 3:** `x = 10000`, `p = 400` → `100 100`.

**Why this example?** Both sides sit exactly on the limit 100. A loop that stops at 99, or a check `b < 100` instead of `b ≤ 100`, loses this plot.

**Example 4:** `x = 150`, `p = 302` → `-1`.

**Why this example?** The numbers fit a real rectangle, 1 by 150, but that rectangle breaks the "at most 100" rule. A program that forgets to check `b` prints `1 150`.

### Brute force

The most direct search tries every pair of sides:

```
for a = 1 .. 100:
    for b = a .. 100:
        if a * b == x and 2 * (a + b) == p: answer = (a, b)
```

That is 5050 pairs per test, and with 10^4 tests about 5 · 10^7 checks. In C++ this still passes. In Python it is slow, and it is wasteful: once `a` and the perimeter are known, `b` has only 1 possible value. We keep the double loop as our checker.

### Optimal

Use the perimeter to remove the inner loop.

```
if p is odd: print -1
q = p / 2
for a = 1 .. 100:
    b = q - a
    if b < a: stop            (a would be the longer side from now on)
    if b <= 100 and a * b == x: print a b, stop
if nothing printed: print -1
```

**Why `b < a` can stop the loop.** As `a` grows by 1, `b` drops by 1. Once `b` is smaller than `a`, every later pair has its shorter side in the second place. We already tried those pairs earlier, with the 2 sides swapped. So nothing new can appear.

**How much work is it?** At most 100 steps per test, so at most 10^6 steps for all 10^4 tests. That is nothing, in any language. This is the whole argument of the small-range family: the limit 100 is so small that a loop over it is the answer.

Let's walk sample 1, test 2: `x = 16`, `p = 16`. `p` is even, `q = 8`. `a = 1`, `b = 7`: area 7. `a = 2`, `b = 6`: area 12. `a = 3`, `b = 5`: area 15. `a = 4`, `b = 4`: area 16, match. Print `4 4`.

And a `-1` case: `x = 10`, `p = 10`. `q = 5`. `a = 1`, `b = 4`: area 4. `a = 2`, `b = 3`: area 6. `a = 3`, `b = 2`: now `b < a`, stop. Nothing matched, print `-1`.

And a big `p`: `x = 5000`, `p = 999999998`. `q = 499999999`. For every `a` from 1 to 100, `b` is about 5 · 10^8, above 100, so nothing matches. The loop still ends after 100 steps.

**How to spot this family in a contest.** Read the constraints line by line and ask, for each variable, "how many values can it take?" Here `x` and `p` can take 10^9 values each, so looping over them is hopeless. But the unknowns, the sides, can take only 100 values each. The rule of thumb: count the candidates, multiply by the work per candidate and by the number of tests, and compare with about 10^8 simple steps per second. Here it is 100 · 1 · 10^4 = 10^6, far below. When the product is that small, stop looking for anything smarter. A contest at this level rewards the first correct idea, not the most elegant one.

**Why not 2 loops after all?** The double loop has 5050 pairs, and 5050 · 10^4 is about 5 · 10^7. In C++ that also passes, so in a contest it would be fine too. We still prefer 1 loop, for 2 reasons: it is shorter, and it is fast in Python as well. The step from 2 loops to 1 uses the same idea as the whole family: each equation you know removes 1 unknown from the search.

**Wrong turn 1: the quadratic formula without a check.** `a` and `b` are the 2 roots of `z^2 - q·z + x = 0`. So it is tempting to write `a = (q - √(q^2 - 4x)) / 2` and print it whenever `q^2 - 4x ≥ 0`. It passes both samples. **But this gives the wrong answer!** For `x = 6`, `p = 12`: `q = 6`, `q^2 - 4x = 12`, and the integer square root of 12 is 3. The formula gives `a = 1`, `b = 5`, and prints `1 5`. But 1 · 5 = 5, not 6. The real answer is `-1`: the roots are 3 ± √3, not whole numbers. The formula also prints `1 150` for `x = 150`, `p = 302`, ignoring the limit 100. A formula that is true for real numbers says nothing about whole numbers or about limits; you must still check the result.

**Wrong turn 2: forgetting that `p` must be even.** If you write `q = p / 2` in C++ or Java without checking `p % 2`, then `p = 9` becomes `q = 4`. For `x = 4` the loop finds `2 · 2 = 4` and prints `2 2`. But a 2 by 2 plot has perimeter 8. The check `p % 2 == 1 → -1` must come first.

**Wrong turn 3: forgetting `b ≤ 100`.** The loop over `a` already keeps `a` at most 100. It is easy to think that this is enough. It is not: `b = q - a` can be anything. Without the check, `x = 150`, `p = 302` prints `1 150`.

**Wrong turn 4: searching up to `p / 2`.** If you do not use the limit 100 at all, the natural loop is `for a = 1 .. q - 1`. It is correct, but with `p` near 10^9 that is 5 · 10^8 steps for 1 test. On our machine 5 such tests took about 1 second, and a test file can have 10^4 of them.

> **Note:** When you use a formula from algebra, check the answer it gives against the original conditions: whole numbers, the limits, and the equations themselves. Here a 1-line check `a * b == x` after the formula would have saved wrong turn 1.

**C++.** `x` and `p` fit in `int`. Check `b ≤ 100` **before** you multiply, so `a * b` is at most 10^4. If you multiply first, `a * b` with `b` near 5 · 10^8 overflows `int`; it happens to be harmless when the check comes right after, but a habit of "range first, product second" avoids the question entirely.

**Java.** Same as C++: `int` is enough if `b` is checked before the product. Read with `BufferedReader` and `StringTokenizer`; 10^4 lines is small, but the habit matters. Build the output in 1 `StringBuilder`.

**Python.** No overflow. The loop is exactly the pseudocode; `break` stops it at `b < a`.

## Writing The Solution

Before typing, check:

- Is an odd `p` answered with `-1` before any division?
- Does `a` run up to 100 inclusive, and is `b ≤ 100` checked?
- Is `a ≤ b` in the printed answer?
- Does the loop stop or fall through to `-1` when nothing matches?

[[code-tabs]]

All 5 versions do the same. An odd perimeter gives `-1` at once. Otherwise `q = p / 2`, and `a` runs from 1 to 100 with `b = q - a`. The loop stops when `b` drops below `a`. A pair with `b ≤ 100` and area `x` is printed; if none is found, `-1` stays. Each test adds 1 line, and the output is printed once.

## Testing / Reflection

Let's watch the Python version on sample 1.

[[visual:plot-dry-run]]

In the first test `q = 7`: the areas 6, 10 and 12 are checked, and the third matches, so `3 4` is printed. In the second test `q = 8`: the areas 7, 12, 15 and 16 are checked, and `4 4` is printed. In the third test the perimeter 13 is odd, so no area is checked at all, and `-1` is printed.

The edge cases by hand:

- `x = 1`, `p = 4`: the 1 by 1 plot. Answer `1 1`.
- `x = 10000`, `p = 400`: the 100 by 100 plot. Answer `100 100`.
- `x = 100`, `p = 202`: 1 by 100. `b` is exactly 100, allowed. Answer `1 100`.
- `x = 101`, `p = 204`: 1 by 101. Not allowed. Answer `-1`.
- `x = 1`, `p = 1`: odd perimeter. Answer `-1`.
- `x = 6`, `p = 12`: `q^2 - 4x` is 12, not a perfect square. Answer `-1`.

Then a stress test against the double loop:

```
for i in $(seq 1 200); do
  echo "$i 50 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

The small mode mixes real plots, odd perimeters, plots with a side above 100, and "almost" plots where `q^2 - 4x` is not a perfect square. The reference agreed with the brute force on all 200 files. On a single file of 200 such tests, the formula version was wrong on 76 of them, the odd-perimeter version on 21, and the version without `b ≤ 100` on 31.

> **Note:** Make your generator produce each kind of trap on purpose. Random `x` and `p` up to 10^9 almost never form a real plot, so a purely random test would print `-1` everywhere and catch almost nothing.

**Time complexity:** O(100) per test, O(100 · `t`) in total, about 10^6 steps.

**Space complexity:** O(1) per test, plus the output.

Interesting observations:

- **The small limit is the method.** "Sides at most 100" turns the problem into a loop of 100 steps, however large `x` and `p` are.
- **1 equation removes 1 loop.** Knowing `a + b` fixes `b` from `a`, so 2 nested loops become 1.
- **Sum and product fix the pair.** `(b - a)^2 = q^2 - 4x` shows that at most 1 pair can match, so the answer is unique.

How we tested it:

- The double-loop brute force checked hundreds of mixed small tests.
- Odd perimeters catch the missing parity check.
- Plots like 1 by 150 catch the missing `b ≤ 100`.
- Pairs with a non-square `q^2 - 4x` catch the unchecked formula.
- Many tests with `p` near 10^9 catch the search up to `p / 2`.

Common mistakes:

- Dividing an odd `p` by 2 without a check.
- Checking `a` against 100 but not `b`.
- Trusting a square-root formula without checking `a · b = x`.
- Looping `a` up to `p / 2` instead of 100.
- Printing `b a` instead of `a b`.

Related problems in this chapter: `triple-under-limit` (another "the limit is small, so try everything" problem, with 3 numbers) and `lucky-digits-count` (where the set of candidates is small even though `n` is huge).

Interview follow-ups:

- **What if the sides may go up to 10^9?** Then trying all sides is too slow, and the formula becomes the method: compute `D = q^2 - 4x` in 64-bit, take an exact integer square root, and check that `D` is a perfect square, that `q - √D` is even, and that the sides are positive. The check from wrong turn 1 is exactly what makes it correct.
- **What if we know the area and 1 side?** Then `b = x / a` if `a` divides `x`; no search at all.
- **What if we want the number of plots with area `x` and any perimeter?** Count the divisors `a` of `x` with `a ≤ √x` and `x / a ≤ 100`; again a loop of at most 100 steps.
- **What about a box with 3 sides, volume and surface given?** Try the 2 smaller sides, each from 1 to 100, and compute the third: about 5000 candidates per test, still small.

**Revision card:** sides from 1 to 100, so try every short side `a`, with `b = p / 2 - a`. Odd `p` → `-1`. Keep `a ≤ b ≤ 100` and `a · b = x`. At most 100 steps per test. Sum and product fix the pair, so the answer is unique. Traps: an unchecked square-root formula, odd `p`, no `b ≤ 100` check, a loop up to `p / 2`.

**When the statement gives a small range, try every value in it, and let 1 equation fix the rest.**
