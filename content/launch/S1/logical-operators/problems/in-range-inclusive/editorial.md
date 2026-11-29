## Problem

**Read `x`, `lo` and `hi` (from −10^9 to 10^9, with `lo ≤ hi`). Print `INSIDE` if `lo ≤ x ≤ hi`, both ends included. Otherwise print `OUTSIDE`.**

```text
Input:  35 20 40
Output: INSIDE
```

This is the most common use of `&&` in all of programming: checking that a value lies in a range. In maths you write lo ≤ x ≤ hi in one go. In code you must split it into 2 comparisons. This problem is about why, and about the 2 ends.

## Understand The Problem

**Input.** One line with 3 whole numbers: the reading `x`, then `lo`, then `hi`. The starter has already read them into `int` variables.

- Are the ends inside? **Yes.** A reading exactly at `lo` or exactly at `hi` is `INSIDE`. So we use `<=`, not `<`.
- Can the numbers be negative? **Yes.** A freezer band can be −30 to −18. The code must work the same way.
- Can `lo` equal `hi`? **Yes.** Then the band holds one value only, and only that value is `INSIDE`.
- Can `lo` be bigger than `hi`? **No.** The statement promises `lo ≤ hi`.
- Is `int` enough? **Yes.** We only compare. Nothing is added, so nothing can overflow.

**Output.** Exactly 1 line: `INSIDE` or `OUTSIDE`.

**Process.** A reading is inside when 2 things are both true: it is not below `lo`, and it is not above `hi`. "Both" means AND.

> **Note:** "Between" in a statement hides 2 comparisons. Always ask: are the ends included? Here they are, so both comparisons use `<=`. If the ends were left out, both would use `<`.

## Coming Up With The Solution

Let us check some chambers with Shabana.

**Example 1:** `35 20 40` → `INSIDE`

Why this example? It is the first sample. `20 <= 35` is true and `35 <= 40` is true. Both sides of `&&` are true, so the reading is inside.

**Example 2:** `41 20 40` → `OUTSIDE`

Why this example? It is the second sample, just 1 above the band. `20 <= 41` is true, but `41 <= 40` is false. One false side makes AND false. This is also the input that exposes the maths-style `lo <= x <= hi` in C++, as we will see.

**Example 3:** `20 20 40` → `INSIDE`

Why this example? The reading sits exactly on `lo`. `20 <= 20` is true. A program with `lo < x` says false here and prints `OUTSIDE`. The ends are where most range bugs live.

**Example 4:** `-7 -10 -5` → `INSIDE`

Why this example? A band below zero. `-10 <= -7` is true, and `-7 <= -5` is true. Negative numbers follow the same rule. This one also breaks the C++ chain in the other direction.

**Observations.**

- A range check is always 2 comparisons, one for each end.
- The 2 comparisons are joined by `&&`, because both must hold.
- `x` goes in the middle of each comparison: `lo <= x` and `x <= hi`. Reading it aloud, "lo up to x, x up to hi", keeps the order right.

### Brute force

Clamp the reading into the band, then see if it moved:

```text
READ x, lo, hi
clamped ← min(max(x, lo), hi)
IF clamped = x:
    PRINT "INSIDE"
ELSE:
    PRINT "OUTSIDE"
```

`max(x, lo)` pushes a low reading up to `lo`. `min(..., hi)` pulls a high reading down to `hi`. If neither had to act, `x` was already inside. It is correct, but it is a puzzle to read. The `&&` form says the rule directly.

### Optimal

```text
READ x, lo, hi
IF lo ≤ x AND x ≤ hi:
    word ← "INSIDE"
ELSE:
    word ← "OUTSIDE"
PRINT word
```

On the first sample, both comparisons are true, so `word` is `INSIDE`. On the second, `41 <= 40` is false, so the `else` block sets `word` to `OUTSIDE`.

**A wrong turn: `lo <= x <= hi` in C or C++.** It looks exactly like maths, and it compiles:

```text
if (lo <= x <= hi)
```

But C++ does not read it as maths. It reads it left to right, as `(lo <= x) <= hi`. The first part, `lo <= x`, is a true or false. C++ turns that into 1 or 0. Then it checks `1 <= hi` or `0 <= hi`. The value of `x` is gone. For `41 20 40`, it checks `20 <= 41`, which gives 1, and then `1 <= 40`, which is true. So it prints `INSIDE` for a reading that is outside. For `-7 -10 -5` it checks `1 <= -5`, which is false, and prints `OUTSIDE` for a reading that is inside. Wrong both ways.

> **Note:** In Java, `lo <= x <= hi` does not even compile. `lo <= x` is a `boolean`, and Java will not compare a `boolean` with an `int`. The compiler stops you. In C++ there is no such guard, so you must remember the rule yourself: write `lo <= x && x <= hi`.

> **Note:** Python is the odd one out. In Python, `lo <= x <= hi` really means `lo <= x and x <= hi`, so it is correct there. Do not carry that habit into C, C++ or Java.

**Another wrong turn: `<` at the ends.** `lo < x && x < hi` passes both samples, since neither sits on an end. It fails on `20 20 40` and `40 20 40`. The statement said "both ends included". That one phrase decides `<=`.

**A small wrong turn: `||`.** `lo <= x || x <= hi` sounds close, but since `lo ≤ hi`, every number is either at least `lo` or at most `hi`. The condition is always true, and every reading prints `INSIDE`.

## Writing The Solution

Check these before you submit:

- Are there 2 full comparisons, `lo <= x` and `x <= hi`?
- Are they joined by `&&` (or `and` in Python), not `||`?
- Do both use `<=`, since both ends are included?
- Did you avoid `lo <= x <= hi` in C, C++ and Java?
- Are the words `INSIDE` and `OUTSIDE` in capital letters?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `35 20 40`.

[[visual:range-band-dry-run]]

| Step | x | lo | hi | word |
|---|---|---|---|---|
| read | 35 | 20 | 40 | – |
| check | 35 | 20 | 40 | – |
| inside | 35 | 20 | 40 | INSIDE |

Then `INSIDE` is printed. The `else` block never runs for this input.

**What is the time complexity?** O(1). 2 comparisons and 1 print. The brute force is O(1) too: one `max`, one `min` and one comparison.

**What is the space complexity?** O(1): 3 numbers and one word.

**Interesting observations.**

- The opposite, "outside", is `x < lo || x > hi`. That is De Morgan: the NOT of `lo <= x && x <= hi` flips each comparison and turns `&&` into `||`.
- If the right side of `&&` is false, the left side was still checked first. If the left side is false, the right side is skipped. Either order gives the same answer here.
- 5 tests cover any range: at `lo`, at `hi`, just below `lo`, just above `hi`, and the middle.

**Common mistakes.**

- `lo <= x <= hi` in C++, which compiles and gives wrong answers.
- `<` instead of `<=`, which throws out the 2 ends.
- `||` instead of `&&`, which lets every reading in.
- Swapping `x` and `lo`, as in `x <= lo`, which tests the wrong side.

> **Note:** When you test a range, always include a band below zero. Many bugs, like the C++ chain, look fine on positive numbers and break only when `hi` is negative.

**Related problems.** `weekend-or-holiday` joins comparisons with `||` instead. `outside-range-not` asks for the opposite answer and shows how `!` and De Morgan flip a range.

**Interview follow-up.** A chamber has 2 safe bands, 2 to 4 degrees for potatoes and 10 to 13 for onions, in the same room. How do you check that a reading is in either band? Join 2 range checks with `||`: `(2 <= x && x <= 4) || (10 <= x && x <= 13)`. The brackets are not needed, since `&&` is done first, but they make it easy to read.

**A range in code is 2 comparisons joined by `&&`, never `lo <= x <= hi`.**
