## Problem

**A point (`x`, `y`), with each number from -10^9 to 10^9 and neither of them 0. Print its quadrant, 1, 2, 3 or 4, using an `if` inside an `if`.**

```text
Input:  -3 5
Output: 2
```

There are 4 answers, and each one depends on 2 facts: is `x` positive, and is `y` positive? One `if` can only answer one question. So we ask about `x` first, and then, inside each of the 2 blocks, we ask about `y`. This is the first problem in the chapter where both blocks of an `if` hold an `if` of their own.

## Understand The Problem

**Input.** One line with 2 whole numbers `x y`. The starter has already read them into `int` variables.

- Can `x` or `y` be 0? **No.** The statement promises it, so the cone is never on a line, and "not greater than 0" means "less than 0".
- Can the numbers be large? Up to 10^9 in size, but we only compare them with 0. Nothing is multiplied, so `int` is enough.

**Output.** One digit: 1, 2, 3 or 4.

**Process.** Find the side (east or west), then the half (north or south), then name the quadrant.

The 4 quadrants go round the flagpole like this:

| | west (`x < 0`) | east (`x > 0`) |
|---|---|---|
| north (`y > 0`) | 2 | 1 |
| south (`y < 0`) | 3 | 4 |

> **Note:** The numbering goes round anticlockwise: 1 is north-east, 2 is north-west, 3 is south-west, 4 is south-east. So quadrant 2 is to the left of 1, and quadrant 4 is **below** 1. Mixing up 2 and 4 is the most common slip here.

## Coming Up With The Solution

Let us place some cones by hand.

**Example 1:** `-3 5` → `2`

Why this example? It is the first sample. `x` is -3, so the cone is west: quadrant 2 or 3. `y` is 5, so it is north. West and north is 2.

**Example 2:** `7 -2` → `4`

Why this example? It is the second sample. `x` is 7, so east: quadrant 1 or 4. `y` is -2, so south. East and south is 4, not 2.

**Example 3:** `-8 -6` → `3`

Why this example? Both numbers are negative. It is the case that lazy code forgets, because neither sample reaches it. Any code that never prints 3 fails here.

**Example 4:** `1000000000 1000000000` → `1`

Why this example? The biggest point. It only checks that large values cause no trouble. They do not, because we only compare them with 0.

**Observations.**

- After `x > 0` is known, only 2 quadrants are possible. The inner `if` then needs only one more question.
- Both inner questions are the same, `y > 0`. Only the answers differ: 1 or 4 on the east side, 2 or 3 on the west side.
- Because `x` is never 0, the outer `else` really means `x < 0`. The same holds for `y`.

### Brute force

List all 4 sign pairs in a table, and look the point up:

```text
table:  (x > 0, y > 0) → 1
        (x < 0, y > 0) → 2
        (x < 0, y < 0) → 3
        (x > 0, y < 0) → 4
PRINT table[(x > 0, y > 0)]
```

In Python this is one dictionary. It is a good checker because it is just the statement written as data. But we have not met dictionaries or arrays yet, so for now the `if` version is the one to write.

### Optimal

```text
READ x, y
IF x > 0:
    IF y > 0: q ← 1
    ELSE:     q ← 4
ELSE:
    IF y > 0: q ← 2
    ELSE:     q ← 3
PRINT q
```

**A wrong turn: quadrants 2 and 4 swapped.** Writing `q = 2` in the east-and-south block, because "2 comes after 1". The sample `7 -2` prints 2 instead of 4. Draw the 4 quarters once on paper and keep the drawing next to you.

**Another wrong turn: testing `x` only on one side.** Code that checks `y` on the east side but just writes `q = 2` on the west side. Both samples pass, since both west points in them are north. Then `-8 -6` comes, and it prints 2 instead of 3.

**A third wrong turn: 2 separate `if` blocks.** `q = 1`, then `if (x < 0) q = 2`, then `if (y < 0) q = 4`. Both samples pass again. But for `-8 -6` both blocks run, the second one overwrites the first, and it prints 4 instead of 3. Separate `if` blocks are fine only when each one decides a different thing.

> **Note:** Store the answer in `q` and print it once at the end, after all the blocks. Then every path must give `q` a value, and you can see at a glance that all 4 quadrants are covered.

## Writing The Solution

Check these before you submit:

- Is the outer question about `x`, and the inner ones about `y`?
- Does the east block give 1 or 4, and the west block 2 or 3?
- Do all 4 paths set `q`?
- Is there one print at the end, outside all the blocks?
- Does every block have braces, including the inner ones?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `-3 5`.

[[visual:quadrant-dry-run]]

| Step | x | y | q | what happens |
|---|---|---|---|---|
| read | -3 | 5 | – | numbers read |
| check-x | -3 | 5 | – | `x > 0` is false: go to the outer `else` |
| check-y | -3 | 5 | – | `y > 0` is true: the inner `if` block runs |
| pick | -3 | 5 | 2 | west and north |

Then `2` is printed. The whole east block, with its own inner `if`, never ran at all.

**What is the time complexity?** O(1): exactly 2 comparisons on every path. The table look-up is also O(1).

**What is the space complexity?** O(1): 3 small `int` boxes.

**Interesting observations.**

- Every path asks exactly 2 questions, no more. That is the gift of nesting: the outer answer tells you which inner question to ask.
- The same shape works for any 2 yes-or-no facts that give 4 results: a ticket for an adult or a child on a weekday or a weekend, for example.
- If the point could be on a line (`x = 0` or `y = 0`), we would need a fifth answer, and the `else` blocks could no longer mean "less than 0".

**Common mistakes.**

- Swapping quadrants 2 and 4.
- Checking `y` on one side only.
- Using separate `if` blocks that overwrite each other.
- Using `>=` and `<=` for no reason; since 0 never comes, `x > 0` is all you need.

> **Note:** For a 4-way answer, test 4 inputs, one per quadrant. The samples cover only 2 and 4, so add `1 1` and `-8 -6` yourself.

**Related problems.** `better-coupon` picks 1 of 2 offers with a single `if ... else`. `largest-of-three-if` keeps a running best with 2 plain `if` blocks one after the other.

**Interview follow-up.** What if a point can lie on an axis, and you must print `0` for such a point? Check that first, on its own. If `x` is 0, print 0; else, if `y` is 0, print 0; else run the same 4-way code. Each new case becomes one more `if` around the old code.

**For 4 cases made from 2 yes-or-no facts, ask the first fact with an outer `if`, then ask the second fact inside each of its 2 blocks.**
