## Problem

**A rectangular farm patch is `l` metres long and `w` metres wide (each from 1 to 10^4). Print its area (for the seeds) and its perimeter (for the fence wire) on one line.**

```text
Input:  8 5
Output: 40 26
```

You know both formulas from school maths. The lesson here is how to write them in code so that the computer does the steps in the order you mean.

## Understand The Problem

First, what do the 2 answers mean, and how big can they get?

**Input.** 2 whole numbers, `l` and `w`, already read for you. Both are at least 1, so the patch is never empty.

**Area.** The number of 1-metre squares that cover the patch. Each of the `w` rows has `l` squares, so the area is `l` times `w`. The largest is 10000 × 10000 = 100000000. That is 10^8, below the `int` limit 2147483647, so an `int` is enough.

**Perimeter.** The length of wire that goes once around the patch. There are 4 sides: 2 of length `l` and 2 of length `w`. The largest is 4 × 10000 = 40000.

**Output.** 2 numbers with one space: area first, perimeter second.

> **Note:** Area is in square metres and perimeter is in metres. They measure different things, so they are almost never equal. Mixing up which is which, or printing them in the wrong order, is a common Wrong Answer.

**Process.** 2 formulas. The first has one operator. The second has 2 operators, and that is where the order starts to matter.

## Coming Up With The Solution

Let us work out a few patches on paper.

**Example 1:** `8 5` → `40 26`

Why this example? It is the first sample. 8 × 5 = 40. Walking around: 8 + 5 + 8 + 5 = 26.

**Example 2:** `7 7` → `49 28`

Why this example? It is the second sample, a square. The 4 sides are equal, so the perimeter is 4 × 7 = 28. Our formula must give the same.

**Example 3:** `10000 1` → `10000 20002`

Why this example? A long thin strip. The area is small next to the perimeter. It also uses the largest length.

**Example 4:** `5 3` → `15 16`

Why this example? It catches the missing-bracket mistake. `2 * 5 + 3` gives 13, which is 3 metres of wire short.

**Observations.**

- `l + w + l + w` and `2 * (l + w)` always give the same number. The second is shorter.
- Swapping `l` and `w` does not change either answer. A patch turned sideways is the same patch.
- Area grows much faster than perimeter. That is why we check the largest area for the type, not the perimeter.

### Brute force

Count like a farmer with a rope. Lay out the patch row by row: each of the `w` rows has `l` squares. Then walk the border and count the 1-metre pieces of wire.

```text
area ← 0
REPEAT w times: area ← area + l
fence ← 0
REPEAT 2 times:
    REPEAT l times: fence ← fence + 1
    REPEAT w times: fence ← fence + 1
PRINT area, fence
```

It is correct, and it shows where the formulas come from. But it needs loops, and it does up to 30000 steps for something 2 operators can do at once.

### Optimal

```text
READ l, w
area      ← l * w
perimeter ← 2 * (l + w)
PRINT area, " ", perimeter
```

**The wrong turn.** `perimeter = 2 * l + w`. It looks like "2 times length plus width", which is how we often say it out loud. But the computer follows precedence: `*` runs before `+`. So it computes `(2 * l) + w`. For `8 5` that is 16 + 5 = 21, not 26. One width is missing. The judge says Wrong Answer.

> **Note:** Precedence: brackets first, then `*`, `/`, `%`, then `+`, `-`. When you want the addition first, you must write the brackets: `2 * (l + w)`. If you are not sure, add brackets anyway. They cost nothing.

**Another wrong turn.** `perimeter = l + w`. This counts only 2 sides, the ones you see from one corner. It is exactly half the fence. For `8 5` it prints 13.

**A third wrong turn.** Computing both right but printing `perimeter area`. The output for `8 5` becomes `26 40`. Read the output format once more before you submit.

## Writing The Solution

The work is 2 lines and one print. Before you submit, check:

- Is the area `l * w`?
- Is the perimeter `2 * (l + w)`, with the brackets, or `l + w + l + w`?
- Do I print the area first and the perimeter second?
- Is there exactly one space between them?
- Did I test `1 1`, `5 3` and `10000 10000`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `8 5`.

[[visual:farm-patch-dry-run]]

| Step | l | w | area | perimeter | printed |
|---|---|---|---|---|---|
| read | 8 | 5 | – | – | – |
| area | 8 | 5 | 40 | – | – |
| perimeter | 8 | 5 | 40 | 26 | – |
| print | 8 | 5 | 40 | 26 | `40 26` |

Check the perimeter another way: walk around, 8 + 5 + 8 + 5 = 26. It matches. Now try `5 3` with the wrong formula in your head: 2 × 5 + 3 = 13. The right answer is 16. Seeing the 2 numbers side by side makes the missing bracket easy to spot.

**What is the time complexity?** O(1). One multiplication, one addition, one more multiplication and one print. The brute force is O(l + w), because its loops walk along the rows and the sides.

**What is the space complexity?** O(1): 4 boxes, `l`, `w`, `area` and `perimeter`.

**Interesting observations.**

- For a fixed perimeter, a square has the largest area. A 7 × 7 patch (area 49) needs 28 metres of wire, and so does a 10 × 4 patch, which has only 40.
- `2 * l + 2 * w` is also right, because each `*` happens before the `+`. Precedence works for you here.
- If the sides could reach 10^5, the area could reach 10^10 and would need `long long` / `long`. Always check the largest answer.

**Common mistakes.**

- `2 * l + w` without brackets.
- `l + w`, only half the fence.
- Printing the perimeter before the area.
- Using `l * l` or `w * w` by a typing slip.

> **Note:** When a formula has both `+` and `*`, read it once the way the computer does: multiply first, then add. If that is not what you meant, you need brackets.

**Related problems.** `equal-share-and-left` uses `/` and `%` on 2 inputs. `celsius-to-fahrenheit-int` is another formula where the order of `*`, `/` and `+` decides the answer.

**Interview follow-up.** How many fence posts does Gurpreet need if he puts one every metre along the border? Exactly one post per metre of wire, so the answer is the perimeter, 26 for `8 5`. And how much wire for 3 rounds of fence? `3 * 2 * (l + w)`, and the brackets still matter.

**Area is `l * w`, perimeter is `2 * (l + w)`, and the brackets are not optional: `*` always runs before `+`.**
