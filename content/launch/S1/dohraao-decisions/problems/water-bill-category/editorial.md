## Problem

**A monthly water use `u` in kilolitres, from 0 to 1000000. Print `LOW` for 0 to 10, `MEDIUM` for 11 to 25, `HIGH` for 26 to 50, and `VERY HIGH` above 50.**

```text
Input:  50
Output: HIGH
```

This is a slab problem with 4 slabs, the same shape as an electricity bill, a marks grade or a tax table. With 4 slabs there are 3 edges to get right, and the order of the rungs starts to matter a lot. A ladder written in the wrong direction compiles, passes the smallest tests, and is still wrong for almost every home.

## Understand The Problem

**Input.** One line with 1 whole number `u`. The starter has already read it into an `int`. The largest value, 1000000, fits easily in an `int`.

Let us ask the questions before writing code:

- Is 10 `LOW` or `MEDIUM`? The slab "0 to 10" includes 10, so 10 is `LOW`.
- Is 50 `HIGH` or `VERY HIGH`? The slab "26 to 50" includes 50, and `VERY HIGH` is "above 50". So 50 is `HIGH`.
- Is 0 a valid use? Yes. A locked house uses no water, and its bill says `LOW`.
- Do the slabs leave a gap? No. 10 is followed by 11, 25 by 26, and 50 by 51.

**Output.** One line with the word. `VERY HIGH` is 2 words with 1 space.

**Process.** Find the slab that holds `u`, and print its word.

> **Note:** When slabs are given as "from 11 to 25", the edge numbers belong to the slab. Write the 3 places where one slab ends and the next begins: 10 | 11, 25 | 26 and 50 | 51. Every test you need sits on one side of one of these lines.

## Coming Up With The Solution

The decision table has 4 rows:

| Slab | Range | Example | Output |
|---|---|---|---|
| 1 | 0 to 10 | 10 | `LOW` |
| 2 | 11 to 25 | 11 | `MEDIUM` |
| 3 | 26 to 50 | 50 | `HIGH` |
| 4 | 51 and above | 51 | `VERY HIGH` |

**Example 1:** `50` → `HIGH`

Why this example? It is the first sample, and it is the last value of slab 3. Code that writes `u >= 50` for the top slab moves it to `VERY HIGH`.

**Example 2:** `11` → `MEDIUM`

Why this example? It is the second sample, and it is the first value of slab 2. Code that reads "from 11" as `u > 11` keeps 11 in `LOW`.

**Example 3:** `40` → `HIGH`

Why this example? It sits in the middle of slab 3, far from any edge. Still, a ladder written in the wrong direction gets it wrong, as we will see.

**Example 4:** `0` → `LOW`

Why this example? It is the smallest input. It checks that the last `else` really covers the bottom slab, including 0.

**Observations.**

- If we test with `>`, a check like `u > 10` is true for slab 2, but also for slabs 3 and 4. It is wide.
- `u > 50` is true only for slab 4. It is the narrowest `>` check.
- So a `>` ladder must start with the narrowest check, at the top, and go down. A `<=` ladder must start at the bottom and go up. Either way, each rung must not swallow the slabs that come after it.

### Brute force

Copy the table, row by row, with both ends of every slab:

```text
READ u
IF 0 <= u AND u <= 10: PRINT "LOW"
IF 11 <= u AND u <= 25: PRINT "MEDIUM"
IF 26 <= u AND u <= 50: PRINT "HIGH"
IF u >= 51: PRINT "VERY HIGH"
```

Each check is complete on its own, so the order of the 4 lines does not matter. That makes it a safe checker. But every edge is written 2 times, once as an end and once as a start. Change 25 to 30 next year, forget the second place, and the numbers from 26 to 30 get 2 words or none.

### Optimal

A ladder from the top slab down, with 1 `>` check per edge:

```text
READ u
IF u > 50:
    ans ← "VERY HIGH"
ELSE IF u > 25:
    ans ← "HIGH"
ELSE IF u > 10:
    ans ← "MEDIUM"
ELSE:
    ans ← "LOW"
PRINT ans
```

When the rung `u > 25` runs, we already know `u > 50` was false. So `u > 25` here means "26 to 50". Each rung gets the upper end of its slab for free, from the rung above it.

**A wrong turn: the ladder from the bottom.** Many beginners write the slabs in the order they are read, from `LOW` up, but with `>` checks:

```text
IF u > 10: "MEDIUM"
ELSE IF u > 25: "HIGH"
ELSE IF u > 50: "VERY HIGH"
ELSE: "LOW"
```

Now 40 hits `u > 10` first, which is true, and stops with `MEDIUM`. So does 50, and so does 750. The rungs for `HIGH` and `VERY HIGH` can never run: to reach them, `u > 10` must be false, and then `u > 25` cannot be true. The compiler gives no warning. Only a test above 25 shows the bug.

> **Note:** A quick test for any ladder: for each rung, find 1 value that should reach it. If the rungs above would catch that value first, the order is wrong. Here, 40 should reach `HIGH`, but `u > 10` catches it first.

**Another wrong turn: `>=` at the top.** `u >= 50` looks close to "above 50", but it includes 50 itself. "Above" means `>`.

## Writing The Solution

Check these before you submit:

- With `>` checks, does the ladder start at `u > 50` and go down?
- Are the 3 edge numbers exactly 50, 25 and 10?
- Do you use `>` and not `>=`, so that each edge stays in the lower slab?
- Does the last `else` print `LOW`, covering 0 too?
- Is `VERY HIGH` printed with exactly 1 space?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `50`.

[[visual:water-dry-run]]

| Step | u | rung asked | result | ans |
|---|---|---|---|---|
| read | 50 | – | – | – |
| very | 50 | `u > 50` | false | – |
| high | 50 | `u > 25` | true | HIGH |
| print | 50 | – | – | HIGH |

The top rung fails, because 50 is not above 50. The second rung is true, so `HIGH` is printed and the last 2 rungs are skipped.

Now test both sides of every edge: 10 and 11, 25 and 26, 50 and 51. Then 0 and 1000000. These 8 numbers check every rung and every sign.

**What is the time complexity?** O(1): at most 3 comparisons, however big `u` is. The brute force always does 7 comparisons, which is also O(1).

**What is the space complexity?** O(1): one number and one word.

**Interesting observations.**

- The bottom-up ladder is fine if you use `<=` checks: `u <= 10`, else `u <= 25`, else `u <= 50`, else `VERY HIGH`. The direction must match the sign.
- A huge value like 1000000 only touches the first rung. Most homes have small values and run through more rungs, but it is still at most 3 checks.
- The words on the bill are a decision. The amount on the bill would add rupees slab by slab, which needs the same edges.

**Common mistakes.**

- Writing a `>` ladder from the bottom, so that every home above 10 is `MEDIUM`.
- Writing `>=` at an edge, which moves 10, 25 or 50 to the wrong slab.
- Writing `u > 11`, which leaves 11 in `LOW`.
- Printing `VERYHIGH` or `Very High`.

> **Note:** Do not trust a ladder that passes only small tests. Here, the inputs 0 to 10 pass even with the wrong order. Always test at least 1 value in every slab.

**Related problems.** `ac-mode-by-temp` is the same idea with 3 bands and a `<` ladder going up. `bank-interest-tiers` uses slabs again, with a rate for each slab.

**Interview follow-up.** The city adds a fifth slab, `EXTREME`, for more than 200 kilolitres. Where does it go in your `>` ladder? At the very top, as `u > 200`, above `u > 50`. If you add it at the bottom, before the `else`, it can never run.

**With `>` checks start from the top slab, with `<=` checks start from the bottom, and test both sides of every edge.**
