## Problem

**There are `t` test cases. Each has a string `s` of `n` letters, every letter `R` or `G`. In 1 change you replace 1 letter by the other letter. Print the fewest changes that make the number of `R`s equal to the number of `G`s, or `-1` if that is impossible.**

```
Input:
3
6
RRGRRG
4
RGGR
5
RRGRR

Output:
1
0
-1
```

The first string has 4 `R`s and 2 `G`s. Changing 1 `R` into `G` gives 3 and 3, so the answer is 1. The second string already has 2 of each: 0 changes. The third string has 5 letters. 2 equal counts always add up to an even number, and 5 is odd, so no number of changes can work: `-1`.

## Understand The Problem

The story: at a school annual day in Kolkata, `n` children stand in a line for a dance, each in a red cap (`R`) or a green cap (`G`). The dance teacher wants as many red caps as green caps. Swapping 1 child's cap for the other colour is 1 change. She wants the fewest changes. Without the story: in a string of 2 letters, flip as few letters as possible to make both letters equally common.

This is a **counting** problem, like the previous problem in this chapter. The positions of the letters do not matter at all. Only 2 numbers matter: how many `R`s and how many `G`s.

The words that decide the problem:

- **"1 change replaces 1 letter by the other".** A change is not a swap of 2 positions. It turns 1 `R` into `G`, or 1 `G` into `R`.
- **"Equal".** At the end the counts must be the same: `n / 2` each.
- **"Or `-1`".** Some strings cannot be balanced at all, and we must notice it.
- **`t ≤ 10^4`, sum of `n` ≤ 2 · 10^5.** We read every letter once. Nothing more is needed.

A question worth asking before you code: does the final line have to look a certain way, for example `RGRGRG`, or all reds first? No. The statement only talks about how many caps of each colour there are. Any order of the final caps is fine. A reader who imagines a pattern like `RGRG` solves a harder, different problem and gets bigger answers.

> **Note:** The quickest way to see a counting problem: write the input in a different order and ask if the answer changes. `RRGRRG`, `GGRRRR` and `RRRRGG` all need exactly 1 change. So the answer is a function of the counts, not of the string.

The shape of the solution:

```
read t -> for each test: read n and s -> count R and G -> -1 if n is odd, else |r - g| / 2 -> print 1 number
```

## Coming Up With The Solution

**The first question to ask** in a counting problem: *what are the counts, and what does 1 move do to them?* Let `r` be the number of `R`s and `g` the number of `G`s. Always `r + g = n`.

What does 1 change do? Turning an `R` into a `G` makes `r` 1 smaller and `g` 1 bigger. Turning a `G` into an `R` does the opposite. So every change moves 1 letter from 1 count to the other count.

Let us work out small cases by hand before guessing anything.

**Example 1:** `RRGRRG` → 1.

**Why this example?** Here `r = 4`, `g = 2`. The difference is 2. After 1 change of an `R`, the counts are 3 and 3. 1 change fixed a difference of 2. This is the example that shows a change counts twice.

**Example 2:** `RGGR` → 0.

**Why this example?** Already balanced. The answer can be 0, and a program must not force a change.

**Example 3:** `RRGRR` → `-1`.

**Why this example?** `n = 5` is odd. Equal counts `r = g` would give `n = 2r`, an even number. So a string of odd length can never be balanced, whatever we change.

**Example 4:** `GGGGGGRG` → 3.

**Why this example?** Now the greens are the majority: `r = 1`, `g = 7`. The difference `r - g` is negative. We must change 3 `G`s into `R`s, reaching 4 and 4. A formula that only works when reds are the majority breaks here.

Here is a table of every string with `n = 4`, grouped by the count of `R`:

| `r` | `g` | Example | Fewest changes |
|---|---|---|---|
| 0 | 4 | `GGGG` | 2 |
| 1 | 3 | `GRGG` | 1 |
| 2 | 2 | `RGGR` | 0 |
| 3 | 1 | `RRGR` | 1 |
| 4 | 0 | `RRRR` | 2 |

In every row the answer is half of the gap between `r` and `g`.

Now the odd length `n = 3`. The possible counts are `r = 0, 1, 2, 3` with `g = 3, 2, 1, 0`. Can any of them become equal? Equal counts would need `r = g = 1.5`, which is not a whole number. Every row is `-1`. The same happens for `n = 1`, `n = 5`, and every odd length.

**Guess.** If `n` is odd, the answer is `-1`. Otherwise it is `|r - g| / 2`.

The chapter keeps saying it: a table that fits is not a proof. Here is the proof.

**Proof.** Let `D = r - g`.

- **Each change moves `D` by exactly 2.** Turning `R` into `G` changes `r` by -1 and `g` by +1, so `D` changes by -2. Turning `G` into `R` changes `D` by +2. Nothing else can happen.
- **Odd `n` is impossible.** `D = r - g = r - (n - r) = 2r - n`. If `n` is odd, `D` is odd. Changes move `D` by 2, so `D` stays odd forever and can never be 0. Print `-1`.
- **Lower bound for even `n`.** We need `D` to reach 0. Each change moves `D` by at most 2 towards 0. So we need at least `|D| / 2` changes. (`D` is even when `n` is even, so `|D| / 2` is a whole number.)
- **Construction.** Change `|D| / 2` letters of the majority colour into the other colour. Each of these changes moves `D` 2 steps towards 0, so after `|D| / 2` changes, `D = 0`.

The lower bound and the construction meet, so `|D| / 2` is exactly the answer.

Which letters should change? Any letters of the majority colour, it does not matter which. On Example 4, `GGGGGGRG`, we could change the first 3 `G`s and get `RRRGGGRG`, or the last 3 and get `GGGGRRRR`. Both have 4 of each. The problem asks only for the number of changes, so we never have to choose. Never change a minority letter: that would move `D` away from 0, and we would need 1 more change to undo it.

Another way to write the same number: the majority must lose its extra letters and end at `n / 2`, so the answer is `max(r, g) - n / 2`. For `RRGRRG` that is 4 - 3 = 1. Both formulas agree because `max(r, g) - n / 2 = |r - g| / 2` when `r + g = n`.

> **Note:** Look for the quantity that every move changes by a fixed step. Here `r - g` always moves by 2. That 1 fact gives both the `-1` case (odd stays odd) and the lower bound (2 per move at best).

### Brute force

For small `n`, try every set of positions to change: first all sets of 0 positions, then all sets of 1, then 2, and so on. Stop at the first size that makes the counts equal. If no size works, print `-1`.

```
for k = 0 .. n:
    for every set of k positions:
        flip those letters
        if count(R) == count(G): answer k, stop
answer -1 if nothing worked
```

It is clearly correct: it tries everything, in order of size. But there are `2^n` sets of positions. For `n = 20` that is already about 10^6 sets, and for `n = 2 · 10^5` it is hopeless. We keep it only to check tiny tests.

### Optimal

Count, then use the formula:

```
r = number of 'R' in s
g = n - r
if n is odd: print -1
else: print |r - g| / 2
```

1 pass over the string, O(`n`) per test.

On Example 4: `r = 1`, `g = 7`, `n = 8` is even, `|1 - 7| / 2 = 3`.

**A slower but correct idea: simulate.** You could also count, then repeat "change 1 majority letter" until the counts are equal, adding 1 to a counter each time. It gives the same answer, and it never needs more than `n / 2` rounds, so it is even fast enough. But notice what it relies on: that changing a majority letter is always right, and that the process stops. Both facts come from the same proof. A simulation without the proof is still a guess; with the proof, the formula is shorter.

**Wrong turn 1: 1 change per unit of difference.** It is natural to think "the counts differ by `|r - g|`, so I need `|r - g|` changes". **But this gives the wrong answer!** On `RRGRRG` it prints 2, but 1 change already balances it. A change does 2 things at once: the bigger count loses 1 and the smaller count gains 1. The gap closes by 2, not by 1.

**Wrong turn 2: forgetting the sign.** Look at the samples: `RRGRRG` (more reds), `RGGR` (equal), `RRGRR` (odd), `RR` (more reds), `RRRRRRRG` (more reds). Reds are never the minority. A program that prints `(r - g) / 2` fits every sample, and the story "the extra reds must change" sounds right. On Example 4 it prints -3. The fix is the absolute value, or `max(r, g) - n / 2`. This is a pattern that fits the samples and still fails: in the samples the reds always happen to lead.

**Wrong turn 3: forgetting odd `n`.** Without the parity check, `RRGRR` gives `|4 - 1| / 2 = 1` with integer division. The program says "1 change", but after any 1 change the counts are 5 and 0, 3 and 2, never equal. Integer division hid the problem by rounding 1.5 down.

> **Note:** When a formula divides by 2, ask what happens when the number is odd. Integer division never complains; it quietly rounds. Here the odd case is not a rounding question at all, it is the `-1` case.

**C++.** Count with `count(s.begin(), s.end(), 'R')` or a simple loop. All numbers are at most 2 · 10^5, so `int` is fine. Use `abs` from `<cstdlib>` (with `bits/stdc++.h` it is there). Read the string with `cin >> s`, collect answers in 1 `string`, print once.

**Java.** Read with `BufferedReader` and `StringTokenizer`, loop over `s.charAt(i)`, and use `Math.abs(r - g) / 2`. The number `n` is also the length of `s`, but you must still read it, or the next token you read will be the string in its place. Compare with the character `'R'`, not the string `"R"`. Build the output in 1 `StringBuilder`.

**Python.** `s.count("R")` counts in 1 call. If you read with `sys.stdin.buffer`, the string is `bytes`, so count `b"R"` or decode first. Our reference decodes.

**JavaScript.** `Math.abs(r - g) / 2` is always a whole number here because `r - g` is even when `n` is even, so no rounding is needed. Check odd `n` first.

## Writing The Solution

Before typing, check:

- Is odd `n` handled first, printing `-1`?
- Is the difference divided by 2?
- Is the absolute value taken, so more `G`s than `R`s works?
- Does an already balanced string print 0?
- Are the counts reset for every test?

[[code-tabs]]

All 5 versions count the `R`s, get `g = n - r`, and then either print `-1` for odd `n` or `|r - g| / 2`. Each test adds 1 line, and the output is printed once at the end.

## Testing / Reflection

Let's watch the Python version on sample 1.

[[visual:caps-dry-run]]

In the first test the string has 4 `R`s and 2 `G`s, `n = 6` is even, and `|4 - 2| / 2 = 1`. In the second test the counts are 2 and 2, so the answer is 0. In the third test `n = 5` is odd, and the program prints `-1` without looking at the counts again.

The edge cases by hand:

- `n = 1`: odd, `-1`.
- `n = 2`, `RG`: 0. `RR`: 1.
- All letters the same, even `n`: `n / 2`.
- More `G`s than `R`s: the absolute value matters.
- Odd `n` with a small difference, like `RRGRR`: still `-1`.

Then a stress test against the brute force:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The small tests use lengths 1 to 10 with any mix of letters, so odd lengths and green majorities both appear often. Our solution agreed with the brute force on every seed. Out of our 12 small random tests, the "full difference" version failed 11, the "no odd check" version failed 11, and the "no absolute value" version failed 6.

Why did the "no absolute value" version fail only 6 of them? It is right whenever there are at least as many reds as greens, and in random strings that is about half of the tests. A bug that is right half of the time can easily pass 2 or 3 hand-made tests. This is the reason we test with a generator instead of a few cases picked by hand.

**Time complexity:** O(`n`) per test, O(sum of `n`) in total: 1 pass to count.

**Space complexity:** O(`n`) to hold the string (O(1) if you count while reading characters).

Interesting observations:

- **2 numbers are the whole input.** Once you count `r` and `g`, the string itself is no longer needed.
- **An invariant gives the impossible case.** `r - g` moves in steps of 2, so its parity never changes. Odd stays odd.
- **1 move, 2 effects.** Every change helps twice: 1 less of the majority and 1 more of the minority. That is where the division by 2 comes from.
- **Samples can lean 1 way.** All the samples here have more reds. The missing absolute value only shows when greens lead.

How we tested it:

- The brute force checked every short string pattern in random tests.
- Many tests with odd `n` check `-1`, and catch the program that rounds instead.
- Strings with more `G`s than `R`s catch the missing absolute value.
- Strings of 1 letter only test the largest answer, `n / 2`.
- 10^4 tests of 20 letters check that counts are reset between tests.

Common mistakes:

- Printing `|r - g|` instead of half of it.
- Printing `(r - g) / 2` without the absolute value.
- Forgetting that odd `n` is impossible.
- Counting `"R"` as a string in Java or `"R"` against `bytes` in Python.
- Swapping 2 positions instead of changing 1 letter (a swap never changes the counts).

Related problems in this chapter: `most-common-colour` (another problem where only counts matter and the proof is "lower bound plus construction") and `odd-sum-split` (an odd/even argument that decides when the answer is impossible).

Interview follow-ups:

- **What if the string has 3 letters and all 3 counts must be equal?** Then `n` must be divisible by 3, and each count must reach `n / 3`. Each change takes 1 from 1 count and gives 1 to another. Every letter above `n / 3` must change, and changing exactly those is enough, so the answer is the sum of `max(0, count - n / 3)` over the 3 letters.
- **What if you must also print 1 balanced string?** Walk the string and change the first `|r - g| / 2` letters of the majority colour.
- **What if a change costs 1 rupee for `R` to `G` but 2 rupees for `G` to `R`?** The set of changes is forced: only majority letters change, and exactly `|r - g| / 2` of them. So the cost is `|r - g| / 2` times the price of that direction.
- **What if the operation is "swap 2 neighbours" instead?** A swap never changes the counts, so the answer is 0 if `r = g` and `-1` otherwise. Always ask what 1 move does to the counts.
- **What if there are `q` updates, each changing 1 letter, and after each update you must print the answer?** Keep `r` up to date: an update from `G` to `R` adds 1, from `R` to `G` subtracts 1. Each answer is then O(1) with the same formula.

**Revision card:** count `r` and `g`. Each change moves `r - g` by exactly 2. Odd `n`: `-1` (odd stays odd). Even `n`: `|r - g| / 2` (lower bound: 2 per change; construction: flip that many of the majority). Traps: `|r - g|` without halving, no absolute value (fits samples with a red majority), no odd check.

**Count first, ask what 1 move does to the counts, and let that fixed step give you both the answer and the impossible case.**
