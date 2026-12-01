## Problem

**For each row of `n` slab heights, you may only raise slabs. Print the smallest total raise that makes the heights non-decreasing (a ramp), and the smallest total raise that makes them strictly increasing (stairs).**

```
Input:
3
5
3 1 4 1 5
4
2 2 2 2
3
1 2 3

Output:
5 11
0 6
0 0
```

For `3 1 4 1 5` the cheapest ramp is `3 3 4 4 5` (raises 2 and 3), and the cheapest stairs are `3 4 5 6 7` (raises 3, 1, 5 and 2). For `2 2 2 2` the ramp is already fine, because equal neighbours are allowed; the stairs must become `2 3 4 5`.

## Understand The Problem

**Reading the statement.** This statement is kept in English in both versions of the course, on purpose: real contests are in English, and the words below are exactly the ones you will meet there. The algorithm is a single loop. What decides the answer is 5 phrases.

In our own words: we have a row of slabs. We can pour concrete on any slab to make it higher, but we can never make a slab lower. We want to know the least concrete needed for 2 different goals.

The phrases:

- **"can only add concrete ... never cut a slab down".** Every new height is at least the old height. So the first slab never needs to change: raising it would only make the others need more.
- **"non-decreasing".** Each height is at least the one before it: `h_1 ≤ h_2 ≤ ... ≤ h_n`. Equal neighbours are allowed. The name says exactly this: the sequence never goes down. It does not promise that it goes up.
- **"strictly increasing".** Each height is more than the one before it: `h_1 < h_2 < ... < h_n`. Equal neighbours are not allowed. Since heights are whole numbers, "more than" means "at least 1 more".
- **"the total number of millimetres ... summed over all slabs".** The cost is the **sum of the raises**, not the number of slabs we touch. Raising 1 slab by 1000 costs 1000; raising 3 slabs by 1 each costs 3.
- **"`t` rows" and "the sum of `n` is at most 2 · 10^5".** Many test cases; 1 pass over each row is the budget.

A warning about the plain word "increasing". Some books use it for `≤`, others for `<`. That is exactly why good statements avoid it and say "non-decreasing" or "strictly increasing". When you meet a bare "increasing" in a statement, check the samples: a sample with 2 equal neighbours tells you which one is meant. In this problem the 2nd row of sample 1, `2 2 2 2`, answers the question: its ramp cost is 0.

**A small dictionary of order words.** These phrases appear in statements all the time, and each has 1 exact meaning:

- **non-decreasing**, "sorted in ascending order": `h_1 ≤ h_2 ≤ ... ≤ h_n`.
- **strictly increasing**: `h_1 < h_2 < ... < h_n`.
- **non-increasing**, "sorted in descending order": `h_1 ≥ h_2 ≥ ... ≥ h_n`.
- **strictly decreasing**: `h_1 > h_2 > ... > h_n`.
- **monotonic**: either non-decreasing or non-increasing.
- **at least `x`** means `≥ x`; **at most `x`** and **no more than `x`** mean `≤ x`; **more than `x`** means `> x`.

When you read 1 of these words, translate it into the symbol at once and write the symbol in your notes. The symbol is what goes into the code.

Now the limits:

- A height is at most 10^9, so 1 height fits in a 32-bit `int` (up to 2147483647).
- A raise can be almost 10^9, and there can be almost 2 · 10^5 raises in 1 row. The totals reach about 2 · 10^14. They need a 64-bit integer: `long long` in C++, `long` in Java.
- For the stairs, a new height can be a little above 10^9: at most 10^9 + 2 · 10^5. That still fits in an `int`, but there is no reason to risk it.

Questions about the output:

- What do we print? `t` lines, each with 2 numbers: the ramp total, then the stairs total.
- Can a total be 0? Yes, when the row already has the shape.

> **Note:** "Non-decreasing" and "strictly increasing" differ only on equal neighbours. So every test you write for such a problem should contain equal neighbours. A test without them cannot tell the 2 readings apart.

## Coming Up With The Solution

We work small examples by hand, each picked for 1 trap.

**Example 1:** `2 2 2 2` → `0 6`.

**Why this example?** It is the whole difference between the 2 words in 4 numbers. As a ramp the row is already fine: 2 ≤ 2 ≤ 2 ≤ 2. As stairs the first slab stays at 2, the second must become at least 3, the third at least 4, the fourth at least 5. The raises are 1, 2 and 3: total 6. A program that reads "non-decreasing" as "increasing" prints `6 6`.

**Example 2:** `5 1 1` → `8 11`.

**Why this example?** It shows what "the slab before" means. For the ramp, the second slab must reach 5: raise 4. The third slab must reach the **new** height of the second slab, which is 5, not its old height 1: raise 4 again. Total 8. For the stairs, the heights become 5, 6, 7: raises 5 and 6, total 11. A program that compares each slab with the old height of its neighbour raises only the second slab and prints `4 6`.

**Example 3:** `1000000000 1 1 1` → `2999999997 3000000003`.

**Why this example?** It tests the size of the totals. The ramp raises 3 slabs from 1 to 10^9: `3 · 999999999 = 2999999997`. The stairs make the heights `10^9, 10^9 + 1, 10^9 + 2, 10^9 + 3`: raises `10^9`, `10^9 + 1` and `10^9 + 2`, total 3000000003. Both totals are above 2147483647. Every single height still fits in an `int`, which is exactly why this mistake is easy to make.

Edge cases, before any code:

- `n = 1`: nothing to fix, `0 0`.
- Already strictly increasing: `0 0`.
- All equal: ramp 0, stairs `0 + 1 + ... + (n - 1)`.
- Strictly decreasing: every slab after the first is raised.
- A huge first slab and tiny ones after it: the largest totals.

### Brute force

Let's find the lowest legal height of each slab straight from the definitions, without any clever loop.

For the ramp, slab `i` must be at least as high as every slab before it, after raising. Every slab `j` before it is at least its own original height `a_j`. So slab `i` must reach at least `max(a_1, ..., a_i)`. For the stairs, between slab `j` and slab `i` there are `i - j` steps, and each step climbs at least 1. So slab `i` must reach at least `a_j + (i - j)` for every `j ≤ i`, that is `max over j ≤ i of (a_j + i - j)`.

```
for i = 1 .. n:
    ramp_i  = max(a_j for j = 1 .. i)
    stair_i = max(a_j + (i - j) for j = 1 .. i)
    cost_ramp  += ramp_i  - a_i
    cost_stair += stair_i - a_i
```

These heights are lower bounds, and they also form a legal design: the prefix maximum never goes down, and `stair_(i+1)` is at least `stair_i + 1`, because every term `a_j + (i - j)` grows by 1 when `i` grows by 1. So these are the cheapest heights, and the brute force is correct. But each slab looks at all slabs before it: `O(n^2)`, about 2 · 10^10 steps for 1 row of 2 · 10^5 slabs. We keep it only as the checker for the stress test.

### Optimal

Look at the brute force formulas again. The maximum of `a_1..a_i` is the maximum of `a_1..a_(i-1)`, and 1 more value. So we can carry it along:

```
ramp_i = max(a_i, ramp_(i-1))
```

For the stairs, every term `a_j + (i - j)` with `j < i` is the term from step `i - 1` plus 1. So the maximum over them is `stair_(i-1) + 1`, and the new term `j = i` is just `a_i`:

```
stair_i = max(a_i, stair_(i-1) + 1)
```

That gives 1 pass, with 2 running heights:

```
flat = a_1, step = a_1, cost_flat = 0, cost_step = 0
for i = 2 .. n:
    flat = max(a_i, flat)          # a ramp may repeat the previous height
    step = max(a_i, step + 1)      # stairs must be at least 1 higher
    cost_flat += flat - a_i
    cost_step += step - a_i
print cost_flat, cost_step
```

Why is it correct, in plain words? Go left to right. Each slab is raised only as much as the rule forces: up to the new height of the slab before it (ramp), or 1 above it (stairs). Raising a slab more than that never helps a later slab. It only makes the next slab's target higher. And raising it less breaks the rule. So the cheapest choice for each slab is forced, and the sum of forced raises is the minimum.

On `3 1 4 1 5`: the ramp heights go 3, 3, 4, 4, 5 (raises 2 and 3, total 5). The stair heights go 3, 4, 5, 6, 7 (raises 3, 1, 5 and 2, total 11).

**Another view of the stairs.** For whole numbers, `h_(i+1) > h_i` is the same as `h_(i+1) - (i+1) ≥ h_i - i`. So subtract `i` from every height, solve the ramp problem on the new numbers, and the cost is the same. Strictly increasing stairs are a non-decreasing ramp in disguise. This trick turns many "strictly" problems into "non-" problems.

**Wrong turn 1: compare with the old neighbour.** A short program adds `max(0, a_(i-1) - a_i)` for every slab: "raise each slab to its neighbour". **But this gives the wrong answer!** The neighbour may itself have been raised. On `5 1 1` it raises the second slab by 4 and then compares the third slab with the old 1, sees no problem, and prints `4 6`. The third slab stays at 1, below the second slab's new height 5. The right comparison is with the running height `flat`.

**Wrong turn 2: "non-decreasing" read as "increasing".** The program uses `step + 1` for both goals. On `2 2 2 2` it prints `6 6` instead of `0 6`. On sample 1 it fails on the first row too: `11 11` instead of `5 11`.

**Wrong turn 3: `int` totals.** Each height fits in an `int`, so the totals look safe. On Example 3 the Java version with `int` prints `-1294967299 -1294967293`: the sums passed 2147483647 and wrapped around to negative numbers. Any row with a tall slab early and many low slabs after it does this.

**Wrong turn 4: counting slabs instead of millimetres.** "How many slabs must change?" is a different question. Here the cost is the sum of the raises. On `5 1 1` both slabs change, but the cost is 8, not 2.

**What the verdicts say.** All 3 wrong programs get WA, and all 3 on the samples: the strict reading on the first row of sample 1, the `int` totals on sample 2, the old-neighbour comparison already on sample 1 (`5 7` instead of `5 11`, because its stairs total is too small), and most clearly on sample 3. A WA on a sample is the cheapest bug report you will ever get. Run the samples before you submit, every time.

> **Note:** When a statement says "the total amount", "the sum" or "the minimum number of operations where 1 operation adds 1", it counts units, not items. Write the cost of 1 tiny example in both readings, and compare with the sample.

**C++ details.** Use `long long` for the 2 totals and, to be safe, for the running heights. `max(h, flat)` needs both arguments of the same type, so read `h` as `long long` too. Fast input matters a little here: 2 · 10^5 numbers are fine with `cin` after `ios::sync_with_stdio(false)`.

**Java details.** `long` totals. `Math.max(long, long)`. Our reference reads bytes directly, which is the fastest; `BufferedReader` with `StringTokenizer` is also fine for 2 · 10^5 numbers.

**Python and JavaScript.** Python integers never overflow. In JavaScript the totals stay below 2.0002 · 10^14, far below 2^53, so plain numbers are exact; `BigInt` is not needed here, but you should know why.

## Writing The Solution

A checklist from the statement, before typing:

- Does the first slab stay as it is?
- Does the ramp compare with the running height `flat`, and allow equality?
- Do the stairs use `step + 1`?
- Are both totals 64-bit?
- Does each row print exactly 1 line, ramp first, stairs second?

We keep the 2 goals in the same loop, side by side. The 2 lines `flat = max(h, flat)` and `step = max(h, step + 1)` differ by exactly `+ 1`, and that `+ 1` is the whole difference between the 2 English phrases.

[[code-tabs]]

The C++ code reads the first height into both `flat` and `step`, then walks the rest of the row. The Java code does the same with a small byte reader. The Python code reads all tokens once and converts each height when it is used. All 3 build the output in 1 buffer.

## Testing / Reflection

Let's watch the code on sample 1.

[[visual:ramp-stairs-dry-run]]

Row 1, `3 1 4 1 5`. Slab 2 has height 1: the ramp needs 3 (raise 2), the stairs need 4 (raise 3). Slab 3 has height 4: the ramp needs 4 (no raise), the stairs need 5 (raise 1). Slab 4 has height 1: the ramp needs 4 (raise 3), the stairs need 6 (raise 5). Slab 5 has height 5: the ramp needs 5 (no raise), the stairs need 7 (raise 2). Totals `5 11`. Row 2, `2 2 2 2`: the ramp never raises; the stairs raise 1, 2 and 3. Totals `0 6`. Row 3, `1 2 3`: no raises at all. Totals `0 0`.

First, run the 3 samples. Sample 1 catches the strict misreading, sample 2 the `int` totals, sample 3 the comparison with the old neighbour. Then check the edge cases:

- `7` alone: `0 0`.
- `1 2 3 4`: `0 0`.
- `4 3 2 1`: ramp raises 1, 2, 3 (total 6); stairs heights 4, 5, 6, 7, raises 2, 4, 6 (total 12).

Then the stress test: the brute force with prefix maxima against our 1-pass solution, on many rows of up to 8 slabs with heights from 1 to 6, so equal neighbours appear all the time.

```
for i in $(seq 1 300); do
  echo "$i 10 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

They agreed on every seed. For the size of the totals we also run the row `10^9, 1, 1, ..., 1` with 2 · 10^5 slabs: the answers are `199998999800001 200018999700001`, the largest our limits allow.

> **Note:** For a "minimum cost" problem, a brute force that computes the answer from a different formula is a strong checker. Here the brute force uses "maximum over all earlier slabs" and the fast solution uses "the previous running height". If both agree on hundreds of random rows, the step between them is right.

**Time complexity:** O(n) per row, O(sum of `n`) over all test cases.

**Space complexity:** O(1) besides the input tokens: we never store the new heights.

Interesting observations:

- **2 words, 1 character.** "Non-decreasing" and "strictly increasing" differ in the code by `+ 1`.
- **Compare with what the array has become.** After a slab is raised, the next slab must look at the raised height.
- **Subtract the index.** Strictly increasing integers turn into non-decreasing ones when you subtract `i` from position `i`.

Common mistakes:

- Treating "non-decreasing" as "strictly increasing", or the reverse.
- Comparing with the original neighbour.
- `int` totals.
- Counting changed slabs instead of the total raise.
- Raising the first slab.

Related problems in this chapter: `inclusive-range-count` (another statement where 1 word, "inclusive", changes the formula) and `smallest-after-one-swap` (reading "smallest" and "at most 1" exactly).

Interview follow-ups:

- **What if we may only lower slabs?** Walk from right to left: each slab may be at most the new height of the slab after it. The same loop, mirrored.
- **What if we may raise or lower, and the cost is the total change?** Then the problem is much harder: the best heights are not forced any more. It needs a different idea (it is a classic for a later stage), so do not try to patch this greedy.
- **What if the cost is the number of slabs changed?** Our loop already knows it. The running heights are the lowest possible for every slab at the same time, so a slab must change exactly when its raise is above 0. Count the raises that are not 0, separately for the ramp and for the stairs.
- **What if every raise must be a multiple of `d` mm?** Then a slab can only reach heights `a_i + c·d`. Round the target up to the next such height, and carry the new height forward as before.

**Read "non-decreasing", "strictly increasing" and "total" as exact definitions, then let each element compare with the value its neighbour has after your changes.**
