## Problem

**A truck at position `x` and a camera stretch from `lo` to `hi` (all from −10^9 to 10^9, `lo <= hi`). Print `YES` if `!(lo <= x && x <= hi)` is true, that is, if the truck is outside the stretch. Otherwise print `NO`.**

```text
Input:  750 -400 600
Output: YES
```

This problem is about `!`, the NOT operator. The easy question is "is the truck inside?". The question we must answer is the opposite. So we write the easy test and flip it. On the way we meet De Morgan's law, which tells you what happens when you push a `!` inside the brackets.

## Understand The Problem

**Input.** One line with 3 whole numbers, `x`, `lo` and `hi`. The starter has already read them into `int` variables.

- Can the numbers be negative? **Yes.** Positions before the toll plaza are negative. Our checks use only `<=`, `<` and `>`, which work the same for negative numbers.
- Are the ends inside? **Yes.** A truck exactly at `lo` or exactly at `hi` is inside, so the answer is `NO`.
- Can `lo` equal `hi`? **Yes.** Then the stretch is a single point. Only a truck on that point is inside.
- Is `int` enough? **Yes.** We only compare. Nothing is added or multiplied.

**Output.** One word on one line: `YES` for outside, `NO` for inside.

**Process.** Test whether the truck is inside. Flip the result. Print `YES` if the flipped result is true.

> **Note:** In maths you write lo ≤ x ≤ hi. In code that must be 2 comparisons joined by `&&`: `lo <= x && x <= hi`. In C++, `lo <= x <= hi` compiles but means something else, and in Java it does not compile at all.

## Coming Up With The Solution

Let us place some trucks by hand. The stretch is from -400 to 600 in all of these.

**Example 1:** `-250 -400 600` → `NO`

Why this example? It is the first sample. -400 <= -250 is true, and -250 <= 600 is true. So inside is true, and `!inside` is false. Note that -250 is bigger than -400: on the road, it is closer to the plaza.

**Example 2:** `750 -400 600` → `YES`

Why this example? It is the second sample. The first check, -400 <= 750, is true. The second, 750 <= 600, is false. So inside is false, and `!inside` is true. The truck has gone past the camera.

**Example 3:** `-400 -400 600` → `NO`

Why this example? The truck is exactly at the start. Both checks are true, because `<=` includes the end. A program that tests `x <= lo` for outside says `YES` here, which is wrong.

**Example 4:** `-900 -400 600` → `YES`

Why this example? This truck is before the stretch, not after it. The first check, -400 <= -900, is false. With short-circuit, the second check is not even looked at. A program that only checks `x > hi` misses this truck.

**Observations.**

- Outside has 2 sides: before `lo` and after `hi`. A correct answer must catch both.
- The ends belong to inside, so outside uses strict `<` and `>`.
- Inside is one `&&` of 2 checks. Outside is the `!` of that.

### Brute force

Without any logical operator, a nested `if` can build the inside answer:

```text
READ x, lo, hi
inside ← false
IF x >= lo:
    IF x <= hi:
        inside ← true
IF inside:
    PRINT "NO"
ELSE:
    PRINT "YES"
```

The `else` does the flipping for us. It is correct, but it spreads one idea over 8 lines.

### Optimal

```text
READ x, lo, hi
inside  ← (lo <= x) AND (x <= hi)
outside ← NOT inside
IF outside:
    PRINT "YES"
ELSE:
    PRINT "NO"
```

In one line of C++ or Java this is `if (!(lo <= x && x <= hi))`. The brackets around the inside test matter. `!` binds tighter than `<=`, so without them `!` would apply only to `lo`, which is not what we mean.

**De Morgan's law.** You can also write outside without `!`. The law says:

```text
!(A && B)  is the same as  !A || !B
!(A || B)  is the same as  !A && !B
```

Here A is `lo <= x` and B is `x <= hi`. `!A` is `x < lo`, and `!B` is `x > hi`. So `!(lo <= x && x <= hi)` is the same as `x < lo || x > hi`. Read it out: "before the start, or after the end". That matches the 2 sides of outside.

> **Note:** When a `!` goes inside the brackets, 2 things change. Each comparison flips (`<=` becomes `>`, `>=` becomes `<`), **and** `&&` becomes `||`. Most mistakes forget the second change.

**A wrong turn: half of De Morgan.** Someone pushes the `!` in but keeps the `&&`: `!(lo <= x) && !(x <= hi)`. That means `x < lo && x > hi`: a truck that is before the start and after the end at the same time. No number can be both, so this always prints `NO`. On `750 -400 600` it prints `NO` instead of `YES`.

**Another wrong turn: the ends.** `x <= lo || x >= hi` looks close, but it puts the 2 ends outside. For `-400 -400 600` it prints `YES`. The ends are inside, so outside needs `<` and `>`.

**A small wrong turn.** Checking only one side, like `!(x <= hi)`. Both samples pass, because neither truck is before the stretch. The truck at -900 slips through.

## Writing The Solution

Check these before you submit:

- Is the inside test 2 comparisons joined by `&&`, not `lo <= x <= hi`?
- Are there brackets around the whole inside test before the `!`?
- If you used De Morgan instead, did `&&` become `||`?
- Do the ends `lo` and `hi` give `NO`?
- Do you print `YES` for outside and `NO` for inside?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `-250 -400 600`.

[[visual:outside-dry-run]]

| Step | x | lo | hi | inside | outside |
|---|---|---|---|---|---|
| read | -250 | -400 | 600 | – | – |
| inside | -250 | -400 | 600 | true | – |
| flip | -250 | -400 | 600 | true | false |

Then `NO` is printed.

**What is the time complexity?** O(1). 2 comparisons and one flip. The brute force is O(1) too.

**What is the space complexity?** O(1): 3 numbers and 2 flags.

**Interesting observations.**

- `!(lo <= x && x <= hi)` and `x < lo || x > hi` always give the same answer. You can test that by running both on every test.
- Writing the easy question first and flipping it is a safe habit. The inside test is hard to get wrong, and `!` cannot add a mistake.
- Negative numbers need no special care here, because comparisons work the same on both sides of 0.

**Common mistakes.**

- `!(lo <= x) && !(x <= hi)`: half of De Morgan, which is never true.
- `x <= lo || x >= hi`: the ends counted as outside.
- `!lo <= x && x <= hi` with no brackets: the `!` hits only `lo`.
- Checking only `x > hi` and forgetting trucks before `lo`.

> **Note:** For any range check, test 5 places: each end, 1 step outside each end, and one point in the middle. Here that is -400, 600, -401, 601 and something like 0.

**Related problems.** `scholarship-eligible` joins 2 groups with `||`. `same-parity-both` asks "both even or both odd", another rule with 2 groups.

**Interview follow-up.** The highway now has 2 cameras, one for `lo1`..`hi1` and one for `lo2`..`hi2`. How do you check that a truck is seen by neither? Write "seen by camera 1" and "seen by camera 2" as 2 inside tests. Then "seen by neither" is `!(seen1 || seen2)`, which De Morgan turns into `!seen1 && !seen2`.

**Write the inside test, then flip it with `!`, and remember that De Morgan turns `&&` into `||`.**
