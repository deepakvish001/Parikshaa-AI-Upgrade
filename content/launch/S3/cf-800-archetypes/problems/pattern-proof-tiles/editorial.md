## Problem

**A path is 2 units wide and `n` units long. It must be covered completely, with no overlap, by slabs of 2 kinds: 1 × 2 slabs (placed lengthwise or crosswise) and 2 × 2 square slabs. For each of `t` widths `n`, print the number of different coverings.**

```
Input:
3
1
2
3

Output:
1
3
5
```

A path of length 1 takes only 1 crosswise slab. A path of length 2 can be covered in 3 ways: 2 crosswise slabs, 2 lengthwise slabs on top of each other, or 1 square slab. A path of length 3 has 5 coverings.

## Understand The Problem

The story: the garden of a temple in Mysuru gets a new stone path, 2 feet wide and `n` feet long. The mason has 2 kinds of slabs: thin ones of 1 by 2 feet, which can lie along the path or across it, and square ones of 2 by 2 feet. He wants to know in how many different ways the path can be paved, for several lengths. 2 coverings are different if some square foot of the path is covered by a different slab.

**The first question to ask.** This chapter sorts easy problems into a few families. This one is in the **guess a pattern from small cases, then prove it** family. The first question there is: *can I get the answers for small inputs, even slowly, and do they follow a rule?* Here we can draw the coverings for widths 1 to 6 by hand or with a tiny brute force. The answers will suggest a rule. The second half of the family is just as important: before trusting the rule, prove it.

The input and output, as questions:

- **What is `n`?** The length of the path, from 1 to 60.
- **How many lengths?** `t`, up to 60.
- **What do we print?** 1 line per length: the number of coverings.
- **How big can it get?** We will see that the answer for `n = 60` is 768614336404564651, about 7.7 · 10^17. That fits in a 64-bit integer (up to about 9.2 · 10^18), but not in a 32-bit one.

> **Note:** When the answer is a count of arrangements, expect it to grow very fast. Check the largest answer before you choose `int`; here it needs `long long` in C++ and `long` in Java.

The shape of the solution:

```
read t -> for each n: use the rule to compute the count -> print 1 line
```

## Coming Up With The Solution

**Small cases by hand.** Let's call the answer `ways(n)`.

- `n = 1`: the path is a 2 × 1 strip. Only a crosswise slab fits. `ways(1) = 1`.
- `n = 2`: 2 crosswise slabs side by side; 2 lengthwise slabs, 1 above the other; or 1 square. `ways(2) = 3`.
- `n = 3`: start at the left end. A crosswise slab there leaves a path of length 2: 3 ways. 2 lengthwise slabs or a square there cover the first 2 columns and leave a path of length 1: 1 way each. Total 3 + 1 + 1 = 5.
- `n = 4`: our small brute force (it places slabs into a real grid, one empty cell at a time) says 11.
- `n = 5`: 21. `n = 6`: 43.

The table is 1, 3, 5, 11, 21, 43.

It helps to see the 5 coverings for `n = 3` once, written column by column. Call a crosswise slab C, a pair of lengthwise slabs L, and a square S; L and S each take 2 columns. The 5 coverings are C C C, C L, C S, L C and S C. Every one of them starts with C, L or S, and that is exactly the split we will use in the proof.

**The first guess, and why it fails.** Look only at the samples: 1, 3, 5. These are the odd numbers, so a guess is `ways(n) = 2n - 1`. It fits every sample. **But this gives the wrong answer!** For `n = 4` it says 7, and the real count is 11. Nothing in the problem says the count should grow by 2 each time; the guess came only from 3 numbers. That is the misconception of this chapter: "the pattern fits, so it must be right".

**A better guess.** Look at the whole table. Each number is almost double the one before: 3 = 2 · 1 + 1, 5 = 2 · 3 - 1, 11 = 2 · 5 + 1, 21 = 2 · 11 - 1, 43 = 2 · 21 + 1. Another way to read it: each number is the previous one plus twice the one before that: 5 = 3 + 2 · 1, 11 = 5 + 2 · 3, 21 = 11 + 2 · 5, 43 = 21 + 2 · 11. So the guess is:

**`ways(n) = ways(n - 1) + 2 · ways(n - 2)`**, with `ways(1) = 1` and `ways(2) = 3`.

It fits 6 values. So did the odd numbers fit 3. We need a proof.

**The proof.** Look at the leftmost column of any covering of a path of length `n ≥ 2`. Its top square foot and its bottom square foot are covered somehow. There are exactly 3 possibilities:

1. **A crosswise slab** covers the whole first column. What is left is a path of length `n - 1`, and it can be covered in `ways(n - 1)` ways.
2. **A lengthwise slab** covers the top cells of columns 1 and 2. Then the bottom cell of column 1 can only be covered by another lengthwise slab: a crosswise slab would overlap the top one, and a square would too. So the first 2 columns hold 2 lengthwise slabs, and a path of length `n - 2` is left: `ways(n - 2)` ways.
3. **A square slab** covers columns 1 and 2 completely. Again a path of length `n - 2` is left: `ways(n - 2)` ways.

The 3 cases cannot overlap: the slab on the top-left cell is different in each. And they cover everything: the top-left cell must be covered by a crosswise slab, a lengthwise slab, or a square, and nothing else. So `ways(n) = ways(n - 1) + ways(n - 2) + ways(n - 2)`, which is the guess. If we define `ways(0) = 1` (an empty path has 1 covering: no slabs), the rule also gives `ways(2) = 1 + 2 · 1 = 3`, matching the table.

**Why is `ways(0) = 1`?** It looks odd to say an empty path has 1 covering. But think of the rule: a path of length 2 that starts with a square has nothing left after the square, and that covering must still be counted once. Setting `ways(0) = 1` makes the rule count it. Defining the empty case as 1 is a common trick in counting, and it keeps the code free of special cases.

That is the difference between a guess and an answer. The odd numbers had no reason behind them. The recurrence has a reason: the 3 ways to start the path.

**Example 1:** `n = 3` → 5.

**Why this example?** It is the largest sample, and it is where we first used the left-end argument by hand: 3 + 1 + 1.

**Example 2:** `n = 4` → 11.

**Why this example?** It is the first width where the odd-number guess breaks: 2 · 4 - 1 = 7.

**Example 3:** `n = 32` → 2863311531.

**Why this example?** It is the first answer above 2147483647, the largest `int`. A program with the right rule but 32-bit numbers prints a negative number here.

**Example 4:** `n = 60` → 768614336404564651.

**Why this example?** It is the largest answer. It needs 64 bits, and it shows why a floating-point formula fails: a `double` cannot hold all 18 digits.

### Brute force

Build the coverings for real. Keep a 2 × `n` grid of covered cells. Find the first empty cell, going column by column and top before bottom. Try every slab that can cover it: a crosswise slab, a lengthwise slab, or a square. Recurse, and count the full grids.

```
count(grid):
    find the first empty cell (col, row); if none: return 1
    total = 0
    for each slab that covers (col, row) and fits: place it, total += count(grid), remove it
    return total
```

It is plainly correct: every covering is found exactly once, because the slab on the first empty cell is chosen in exactly 1 way per covering. But it visits every covering, and there are about 7.7 · 10^17 of them for `n = 60`. It is only for checking small widths, up to about 16. That is enough to test a guess.

### Optimal

Use the proved rule. Keep the last 2 values and step forward:

```
prev2 = 1        (ways(0))
prev1 = 1        (ways(1))
for k = 2 .. n:
    cur = prev1 + 2 * prev2
    prev2 = prev1
    prev1 = cur
print prev1
```

For `n = 1` the loop does not run, and `prev1 = 1` is printed. For `n = 2`: `cur = 1 + 2 · 1 = 3`. For `n = 3`: then `cur = 3 + 2 · 1 = 5`. Each step is 1 addition and 1 multiplication, so a width costs O(`n`), at most 60 steps.

**A closed form, also proved.** The table 1, 3, 5, 11, 21, 43 is 1 more or 1 less than a third of a power of 2: `ways(n) = (2^(n+1) + (-1)^n) / 3`. Check: `n = 1`: (4 - 1) / 3 = 1. `n = 2`: (8 + 1) / 3 = 3. `n = 3`: (16 - 1) / 3 = 5. The proof is by induction. It holds for `n = 0` and `n = 1`. If it holds for `n - 1` and `n - 2`, then `ways(n - 1) + 2 · ways(n - 2) = (2^n + (-1)^(n-1) + 2^n + 2 · (-1)^(n-2)) / 3`. Since `(-1)^(n-2) = (-1)^n` and `(-1)^(n-1) = -(-1)^n`, the top is `2^(n+1) - (-1)^n + 2 · (-1)^n = 2^(n+1) + (-1)^n`. So it holds for `n` too.

So `ways(60) = (2^61 + 1) / 3 = 768614336404564651`. In a contest, the loop is safer than the formula: it uses only whole numbers, and it is just as fast for `n ≤ 60`.

**Wrong turn 1: the odd numbers.** Printing `2n - 1` passes both samples and fails from `n = 4`. On our test with every width from 1 to 60, it is wrong on 57 of them.

**Wrong turn 2: the right rule in `int`.** `ways(31) = 1431655765` still fits in `int`, but `ways(32) = 1431655765 + 2 · 715827883 = 2863311531` does not. Java and C++ wrap it around to a negative number, and every later width is garbage too. The samples are tiny, so they pass. Use `long long` in C++ and `long` in Java.

**Wrong turn 3: the closed form with `pow`.** `(pow(2, n + 1) + (-1)^n) / 3` in `double` looks clean. But a `double` keeps only 53 bits of precision. From `n = 52` on, `2^(n+1) ± 1` cannot be stored exactly, and the division rounds away the last digits. For `n = 60` it prints 768614336404564608 instead of 768614336404564651. The formula is right; the number type is wrong. If you want the formula, use integer shifts: `((1LL << (n + 1)) + sign) / 3` in C++.

**Wrong turn 4: forgetting the square.** Without square slabs the rule would be `ways(n - 1) + ways(n - 2)`, the Fibonacci numbers 1, 2, 3, 5, 8. That already fails sample 1 at `n = 2` (2 instead of 3), so it is easy to catch, but it shows why the proof must list every slab that can sit at the left end.

> **Note:** A pattern from small cases is only a guess until you can say *why* each step follows from the previous ones. A good way to find the "why" is to ask what can happen at 1 end of the object: here, the first column of the path.

**C++.** `long long` for `prev2`, `prev1` and `cur`. The largest value is about 7.7 · 10^17, below the limit of about 9.2 · 10^18, so `2 * prev2` never overflows either. Print with `cout` or build a `string`.

**Java.** `long` everywhere, and the literal `2` is fine because `prev2` is already `long`. If you write the closed form, use `1L << (n + 1)`, not `1 << (n + 1)`: the `int` shift breaks for `n + 1 ≥ 31`.

**JavaScript.** The answer passes 2^53, so a normal `Number` loses the last digits. Use `BigInt`: `1n`, `2n * prev2`.

**Python.** Integers never overflow; the loop is exactly the pseudocode.

## Writing The Solution

Before typing, check:

- Are `ways(0) = 1` and `ways(1) = 1` the starting values?
- Is the step `prev1 + 2 * prev2`, with the factor 2 for the 2 ways to fill a 2 × 2 block?
- Are the values 64-bit in C++ and Java, and `BigInt` in JavaScript?
- Does `n = 1` print 1 without entering the loop?

[[code-tabs]]

All 5 versions start from `ways(0) = 1` and `ways(1) = 1` and apply the rule until width `n`. Each width is independent, so the loop restarts for every test. Each test adds 1 line to the output, and the output is printed once.

## Testing / Reflection

Let's watch the Python version on sample 1: widths 1, 2 and 3.

[[visual:tiles-dry-run]]

For width 1 the loop does not run, and 1 is printed. For width 2 one step gives 1 + 2 · 1 = 3. For width 3 the loop starts again from the beginning: 3, and then 3 + 2 · 1 = 5. The output is 1, 3, 5.

The edge cases by hand:

- `n = 1`: 1, no loop step.
- `n = 2`: 3, the 3 ways to fill a 2 × 2 block.
- `n = 4`: 11, the first width that breaks the odd-number guess.
- `n = 31` and `n = 32`: 1431655765 and 2863311531, the last answer that fits in `int` and the first that does not.
- `n = 60`: 768614336404564651, the largest answer.

Then a stress test: the brute force against the reference for every width from 1 to 16:

```
python3 -c "print(16); print('\n'.join(map(str, range(1, 17))))" > t.in
python3 brute.py < t.in > a.out
python3 reference.py < t.in > b.out
cmp a.out b.out && echo same
```

They agree on all 16 widths. We also checked the reference against the closed form for every width from 1 to 60. The `int` version first differs at `n = 32`, the `double` version at `n = 52`, and the odd numbers at `n = 4`.

> **Note:** A brute force that builds the objects for real is the best partner for a guessed pattern. It cannot check `n = 60`, but if the pattern and the brute force agree up to 16 and you have a proof, you can trust the pattern for every `n`.

**Time complexity:** O(`n`) per width, O(`t · n`) in total: at most 60 · 60 = 3600 steps.

**Space complexity:** O(1): only 2 previous values.

Interesting observations:

- **Look at 1 end.** The proof only asked how the first column is covered. Most tiling counts, and many other counts, start that way.
- **More data beats a quick guess.** 3 values fitted the odd numbers; 6 values showed the real shape.
- **The right formula can still print the wrong number.** The closed form is true, but `double` and `int` both break it at this size.

How we tested it:

- The brute force built every covering for widths 1 to 16.
- Every width from 1 to 60 was checked against the closed form.
- Width 4 catches the odd-number guess.
- Widths from 32 on catch `int`.
- Widths from 52 on catch `pow` in `double`.

Common mistakes:

- Trusting a pattern from the samples alone.
- Forgetting the square slab, or counting 2 lengthwise slabs and the square as 1 way.
- Storing the counts in a 32-bit `int`.
- Computing the closed form with `pow` and `double`.
- Using `1 << (n + 1)` in `int` instead of `1LL` or `1L`.

Related problems in this chapter: `triple-under-limit` (where the guessed formulas fail and exact counting wins) and `digit-sum-steps-small` (another guess from small cases that is proved before it is trusted).

Interview follow-ups:

- **What if `n` is up to 10^18 and we want the answer mod 10^9 + 7?** Use the closed form with fast modular exponentiation for `2^(n+1)`, and multiply by the modular inverse of 3 instead of dividing.
- **What if there are only 1 × 2 slabs?** Then the left end has only 2 cases, and `ways(n) = ways(n - 1) + ways(n - 2)`: the Fibonacci numbers.
- **What if the path is 3 units wide?** The left-end argument still works, but the first columns can now be left half-filled, so we need more than 1 sequence: 1 for "the column is flat" and 1 for "1 cell sticks out". The method is the same: list what can happen at the left end, and prove each case.
- **What if we want to print 1 covering, not count them?** Follow the cases: for example, put crosswise slabs everywhere. Counting and building are different questions.

**Revision card:** small cases 1, 3, 5, 11, 21, 43. Do not stop at "odd numbers". The left column is covered by 1 crosswise slab (rest `n - 1`), 2 lengthwise slabs (rest `n - 2`) or 1 square (rest `n - 2`), so `ways(n) = ways(n - 1) + 2 · ways(n - 2)`, `ways(0) = ways(1) = 1`. Closed form `(2^(n+1) + (-1)^n) / 3`. 64-bit; traps: `2n - 1`, `int` at 32, `pow` in `double` at 52.

**Tabulate small cases with a brute force, guess the rule, and then prove it from what can happen at 1 end of the object.**
