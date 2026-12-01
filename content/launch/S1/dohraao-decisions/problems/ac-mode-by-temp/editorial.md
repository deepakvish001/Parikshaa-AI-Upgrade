## Problem

**A room temperature `t` from −20 to 55. Print `COLD` below 18, `PLEASANT` from 18 to 26 with both ends included, and `HOT` above 26.**

```text
Input:  26
Output: PLEASANT
```

This looks like the easiest problem in the chapter, and the code is only 6 lines. But it holds the 2 ideas that most decision bugs come from: the exact edge of a band, and the order of the rungs in a ladder. If you get these 2 right here, you will get them right in bills, grades and tax slabs later.

## Understand The Problem

**Input.** One line with 1 whole number `t`. The starter has already read it into an `int`. It can be negative, since a room in Leh in winter can be −20.

**Output.** One word in capital letters: `COLD`, `PLEASANT` or `HOT`.

Let us ask the questions a careful reader asks before writing any code:

- Is 18 cold or pleasant? The statement says "from 18 to 26, both included". So 18 is `PLEASANT`.
- Is 26 pleasant or hot? Again "both included", so 26 is `PLEASANT`. Only 27 and above are `HOT`.
- Is there a gap or an overlap? No. "Below 18", "18 to 26" and "above 26" cover every whole number exactly once.

**Process.** Find which of the 3 bands holds `t`, and print its word.

> **Note:** Words like "below", "above", "from ... to" and "both included" decide `<` versus `<=`. Before you code, write each band as a range with real numbers: `t <= 17`, `18 <= t <= 26`, `t >= 27`. Then the edges cannot hide from you.

## Coming Up With The Solution

Make a small decision table first, as the lesson taught. One row per band, with its condition and one example.

| Band | Condition | Example | Output |
|---|---|---|---|
| cold | `t < 18` | 17 | `COLD` |
| pleasant | `18 <= t && t <= 26` | 26 | `PLEASANT` |
| hot | `t > 26` | 27 | `HOT` |

Now check the table: every number is in some row, and no number is in 2 rows. Good. Let us try some values by hand.

**Example 1:** `26` → `PLEASANT`

Why this example? It is the first sample, and it sits on the top edge of the middle band. Code that writes `t < 26` sends it to `HOT`. One wrong sign, and the sample already fails.

**Example 2:** `17` → `COLD`

Why this example? It is the second sample, 1 degree below the lower edge. It shows the first rung of the ladder doing all the work.

**Example 3:** `18` → `PLEASANT`

Why this example? It is the lower edge of the middle band. Code that writes `t <= 18` for cold calls it `COLD`. The samples do not test 18, so you must test it yourself.

**Example 4:** `30` → `HOT`

Why this example? A clearly hot room. It catches a ladder in the wrong order, as the wrong turn below shows.

**Observations.**

- There are exactly 3 bands, and they touch at 2 places: between 17 and 18, and between 26 and 27.
- In a ladder, a rung runs only if every rung above it was false. So the second rung does not need to say `t >= 18` again.
- The last band needs no check at all: if `t` is not cold and not pleasant, it must be hot.

### Brute force

Check each band on its own, with both ends written out, and use no `else` at all:

```text
READ t
IF t < 18: PRINT "COLD"
IF 18 <= t AND t <= 26: PRINT "PLEASANT"
IF t > 26: PRINT "HOT"
```

This is the decision table copied into code, row by row. It is correct, because exactly 1 of the 3 checks is true for any `t`. But it repeats work: the number 18 appears 2 times and the number 26 appears 2 times. If the company later moves the edge to 25, you must change it in 2 places, and forgetting one creates a gap or an overlap.

### Optimal

Use an else-if ladder that goes up from the lowest band:

```text
READ t
IF t < 18:
    ans ← "COLD"
ELSE IF t <= 26:
    ans ← "PLEASANT"
ELSE:
    ans ← "HOT"
PRINT ans
```

Each edge number appears only once. The second rung only runs when `t < 18` was false, so inside it we already know `t >= 18`.

**A wrong turn: the wrong order.** Suppose you write the pleasant rung first, as `t >= 18`. That is true for 18, for 26, and also for 30 and 50. So every hot room stops at the first rung and prints `PLEASANT`. The `t > 26` rung below it can never run. A ladder only works when each rung is checked after the rungs that would also catch its numbers.

> **Note:** In a ladder, the first true rung wins and the rest are skipped. When 2 conditions can both be true for the same number, the narrower one must come first. Going up from low to high, with `<` and `<=` checks, keeps every rung narrow.

**Another wrong turn: `<` at the top edge.** Writing `t < 26` in the second rung looks harmless. But 26 then fails both rungs and falls into `else`, so it prints `HOT`.

## Writing The Solution

Check these before you submit:

- Is the first rung `t < 18`, so that 18 is not cold?
- Is the second rung `t <= 26`, with `<=`, so that 26 is pleasant?
- Do the rungs go up in order, from cold to hot?
- Does the `else` print `HOT`, with no extra check?
- Do you print exactly 1 word, in capital letters?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `26`.

[[visual:ac-dry-run]]

| Step | t | rung asked | result | ans |
|---|---|---|---|---|
| read | 26 | – | – | – |
| cold | 26 | `t < 18` | false | – |
| pleasant | 26 | `t <= 26` | true | PLEASANT |
| print | 26 | – | – | PLEASANT |

The first rung fails, the second rung is true, and the `else` is skipped. `PLEASANT` is printed.

Now test the edges the samples skip: 17, 18, 26 and 27, and the bounds −20 and 55. These 6 numbers test every sign in the ladder. If all 6 are right, the code is right for every `t`.

**What is the time complexity?** O(1): at most 2 comparisons, whatever the temperature. The brute force always does 4 comparisons, which is also O(1).

**What is the space complexity?** O(1): one number and one word.

**Interesting observations.**

- The same ladder could go down from the top: `t > 26` → `HOT`, else `t >= 18` → `PLEASANT`, else `COLD`. Both orders are correct, as long as each rung is checked after the rungs that would also catch its numbers.
- The ladder never needs `&&`, even though the middle band is a range. The `else` does the `&&` for you.
- A real AC uses the same idea with more bands, for example a fan speed for every 3 degrees.

**Common mistakes.**

- Writing `t < 26` or `t <= 18`, which moves an edge by 1 degree.
- Putting a wide rung like `t >= 18` above a narrower one.
- Checking `t > 26` in the `else` and then printing nothing when it fails.
- Printing `Hot` or `hot` instead of `HOT`.

> **Note:** For every band problem, test the 2 numbers on each side of every edge. Here that is 17 and 18, and 26 and 27. Most wrong answers in this chapter fail on one of these.

**Related problems.** `lift-capacity-check` joins 2 limits with `&&` and asks again about `<` versus `<=`. `water-bill-category` has 4 bands, so the order of the rungs matters even more.

**Interview follow-up.** The company now wants a fourth word, `FREEZING`, for 5 degrees and below. Where does the new rung go? It must go above `t < 18`, as `t <= 5`, because every freezing room is also below 18. Put it second and it would never run.

**Write each band as a range with real numbers, order the rungs so the narrow ones come first, and test both sides of every edge.**
