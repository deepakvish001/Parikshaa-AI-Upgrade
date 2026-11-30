## Problem

**A plot with bottom-left corner (`x1`, `y1`) and top-right corner (`x2`, `y2`), and a point (`px`, `py`), every number from -10^9 to 10^9. Print `INSIDE`, `BORDER` or `OUTSIDE`.**

```text
Input:  0 0 10 6
        4 3
Output: INSIDE
```

A point on a flat map has 2 numbers, so "inside the plot" is really 2 range checks at once: one for left and right, one for down and up. Each range check is an `&&` of 2 comparisons, and the 2 checks are joined with another `&&`. Then, only for points that passed, we ask a second question: is the point on one of the 4 sides? That question is an `||` of 4 equalities. So this problem uses all 3 logical operators, and the nesting of `if` inside `else` keeps the 3 answers apart.

## Understand The Problem

**Input.** 2 lines. Line 1 is the plot `x1 y1 x2 y2`, and line 2 is the tube well `px py`. The starter has already read all 6 numbers into `int` variables.

- Is `x1` always on the left? **Yes.** The statement promises `x1 < x2` and `y1 < y2`. The plot is never flat and never upside down.
- Is a corner `BORDER`? **Yes.** A corner lies on 2 sides at once, and any point on a side is `BORDER`.
- Can the numbers be large or negative? Yes, up to 10^9 in size. We only compare them, so `int` is enough.

**Output.** One word: `INSIDE`, `BORDER` or `OUTSIDE`, in capital letters.

**Process.** First decide if the point is in the closed plot, sides included. If it is not, the answer is `OUTSIDE`. If it is, decide whether it sits on a side.

> **Note:** There are 2 kinds of "inside" here. "In the closed plot" includes the sides and uses `<=`. "Strictly inside" leaves the sides out and uses `<`. Mixing the 2 is the main trap of this problem.

## Coming Up With The Solution

Let us place some tube wells by hand on the plot from (0, 0) to (10, 6). Sketch it on squared paper.

**Example 1:** `4 3` → `INSIDE`

Why this example? It is the first sample. 0 ≤ 4 ≤ 10 and 0 ≤ 3 ≤ 6, so the point is in the plot. It is not on any of the lines `x = 0`, `x = 10`, `y = 0` or `y = 6`, so it is strictly inside.

**Example 2:** `10 2` → `BORDER`

Why this example? It is the second sample. The point is in the plot, and `px` equals `x2`, so it is on the right side. Code that treats every point of the closed plot as inside prints `INSIDE` here.

**Example 3:** `5 20` → `OUTSIDE`

Why this example? `px` is in range, but `py` is far above the top. Only one of the 2 ranges holds. If you join the ranges with `||`, this point gets in, which is wrong.

**Example 4:** `11 6` → `OUTSIDE`

Why this example? `py` equals `y2`, so the point is on the **line** of the top side, but it is 1 step to the right of the plot. Code that asks "is it on a side?" before asking "is it in the plot?" wrongly prints `BORDER`.

**Observations.**

- In the closed plot means `in_x && in_y`, where `in_x` is `x1 <= px && px <= x2` and `in_y` is `y1 <= py && py <= y2`.
- Outside is the NOT of that. By De Morgan's law, `!(in_x && in_y)` is `!in_x || !in_y`: wrong in at least one direction.
- Once the point is in the plot, it is on a side when it matches any one of the 4 lines: `px == x1 || px == x2 || py == y1 || py == y2`.
- That side test is only safe **after** the plot test, which is exactly what Example 4 shows.

### Brute force

Ask the questions in the other order. First "strictly inside?", then "in the closed plot?", and whatever is left is outside. In Python you can even write the ranges the maths way:

```text
IF x1 < px < x2 AND y1 < py < y2:
    PRINT "INSIDE"
ELSE IF x1 <= px <= x2 AND y1 <= py <= y2:
    PRINT "BORDER"
ELSE:
    PRINT "OUTSIDE"
```

This is a fine checker, but it needs `else if`, which comes in the next chapter, and the chained `a < x < b` works only in Python. In C++ it compiles and means something else, and in Java it does not compile.

### Optimal

```text
READ x1, y1, x2, y2, px, py
in_x ← x1 <= px AND px <= x2
in_y ← y1 <= py AND py <= y2
IF NOT (in_x AND in_y):
    ans ← "OUTSIDE"
ELSE:
    IF px == x1 OR px == x2 OR py == y1 OR py == y2:
        ans ← "BORDER"
    ELSE:
        ans ← "INSIDE"
PRINT ans
```

**A wrong turn: the border counted as inside.** It is tempting to test only the closed plot and print `INSIDE` or `OUTSIDE`. The sample `10 2` then prints `INSIDE`. The statement has 3 answers, so the code needs 2 questions.

**Another wrong turn: `||` between the 2 ranges.** Writing `!(in_x || in_y)` for outside lets in every point that is right in just 1 direction. For `5 20`, `in_x` is true, so the point passes, is on no side, and gets `INSIDE`.

**A third wrong turn: `&&` inside the side test.** Writing `(px == x1 || px == x2) && (py == y1 || py == y2)` asks for a point on a left or right side **and** on a top or bottom side. Only the 4 corners pass that. The sample `10 2` is on a side but not a corner, so it wrongly gets `INSIDE`.

> **Note:** Read the rule aloud. "On a side" means on the left side **or** the right side **or** the bottom **or** the top. Every "or" in the sentence becomes an `||` in the code.

## Writing The Solution

Check these before you submit:

- Does each range use `<=` on both ends, so the sides are in the plot?
- Are `in_x` and `in_y` joined with `&&`?
- Is the side test inside the `else`, after the plot test?
- Does the side test join all 4 lines with `||`?
- Are the 3 words in capital letters, spelled exactly?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, plot `0 0 10 6` and point `4 3`.

[[visual:rectangle-dry-run]]

| Step | px | py | in_x | in_y | on_side | ans |
|---|---|---|---|---|---|---|
| read | 4 | 3 | – | – | – | – |
| in-x | 4 | 3 | true | – | – | – |
| in-y | 4 | 3 | true | true | – | – |
| side | 4 | 3 | true | true | false | – |
| pick | 4 | 3 | true | true | false | INSIDE |

Then `INSIDE` is printed. For the second sample `10 2`, `on_side` becomes true at the step "side", because `px == x2`, and `BORDER` is printed.

**What is the time complexity?** O(1): at most 8 comparisons, whatever the input. The brute force is also O(1).

**What is the space complexity?** O(1): 6 numbers and 3 small `bool` boxes.

**Interesting observations.**

- The 2 directions do not affect each other. A rectangle check is just 2 interval checks, one for `x` and one for `y`.
- The `!` in `!(in_x && in_y)` lets the first block be the short `OUTSIDE` case. That keeps the longer case, with its own inner `if`, in the `else`.
- Short-circuit helps a little: if `in_x` is false, `in_y` is never looked at inside the `&&`.

**Common mistakes.**

- Printing `INSIDE` for a point on a side.
- Joining the 2 ranges with `||`.
- Using `&&` in the side test, so only corners count.
- Testing the sides before the plot, so a point on the extended line of a side becomes `BORDER`.
- Writing `x1 <= px <= x2` in C++ or Java.

> **Note:** For a 3-way answer, test at least 1 point for each answer, plus the tricky ones: a corner, the middle of a side, and a point on the extended line of a side but outside the plot.

**Related problems.** `intervals-overlap` asks the same kind of range question for 2 stretches on one line. `shop-open-now` mixes `&&` and `||` with brackets that change the answer.

**Interview follow-up.** What if the 2 corners can come in any order, so `x1` may be greater than `x2`? Then first put the smaller of `x1` and `x2` into `left` and the larger into `right`, and do the same for `y`. After that, run the same code with `left`, `right`, `bottom` and `top`.

**A point is in a rectangle when it is in both ranges, joined by `&&`, and it is on the border when, inside that, it matches any one of the 4 sides, joined by `||`.**
