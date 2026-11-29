## Problem

**Revathi teaches a nursery class in Erode. `t` children (1 ≤ t ≤ 10) each ask for a star staircase of height `n` (1 ≤ n ≤ 50). For each child, print a triangle of `n` rows, where row `i` has `i` stars. Put one empty line between 2 triangles, and no empty line after the last one.**

```text
Input:  2
        3
        2
Output: *
        **
        ***

        *
        **
```

In the pattern chapter you printed one triangle. Now the program prints many, one after another, and the output has a fixed shape between them. The work inside the case is easy. The care is all at the borders between cases.

## Understand The Problem

**Input.** Line 1 has `t`. Then come `t` lines, each with one height `n`. The starter is empty, so you read everything yourself.

- How many rows does one triangle have? Exactly `n`. Row 1 has 1 star, row 2 has 2 stars, and row `n` has `n` stars.
- Are there spaces between the stars? **No.** A row of 3 is `***`.
- Where do the empty lines go? Only **between** 2 triangles. With `t` triangles there are `t - 1` empty lines.
- What if `t = 1`? Then there is one triangle and no empty line at all.
- Can 2 children ask for the same height? **Yes.** Each child still gets a full triangle.

**Output.** All the triangles, in input order, with one empty line between each pair.

> **Note:** "Between" is the key word. The empty line belongs before every triangle **except the first**. So print it when `tc > 1`, before the rows of case `tc`.

## Coming Up With The Solution

The shape is the usual one. Read `t`. Loop `tc` from 1 to `t`. Inside, read `n`, print the gap if this is not the first case, then print the triangle with 2 nested loops.

Why print the gap before a case and not after it? Because after a case we do not yet know if another case comes. Before a case we know at once: if `tc > 1`, a triangle was printed before this one.

**Example 1:** heights `3 2` → a triangle of 3, an empty line, a triangle of 2

Why this example? It is the first sample. It shows the gap, and it shows that the second triangle uses its own `n = 2`, not the first `n`.

**Example 2:** heights `1 4 1` → `*`, gap, 4 rows, gap, `*`

Why this example? It is the second sample. A triangle of height 1 is a single star. With 3 cases there are exactly 2 empty lines.

**Example 3:** heights `1 1 1` → `*`, gap, `*`, gap, `*`

Why this example? Without the gaps, the output is 3 stars on 3 lines, and it looks like one tall column. Only the empty lines tell the 3 triangles apart.

**Example 4:** heights `2 5` → 2 rows, gap, 5 rows

Why this example? A program that reads `n` only once, before the loop, prints 2 triangles of height 2. This input shows that every case must read its own height.

| Case | n | Gap before it? | Rows printed |
|---|---|---|---|
| 1 | 3 | no | 3 |
| 2 | 2 | yes | 2 |

**Observations.**

- The total number of lines is the sum of all `n`, plus `t - 1` empty lines.
- Row `i` is the only thing that depends on `i`. The gap depends only on `tc`.
- The largest output is 10 triangles of height 50, which is 12750 stars. That is tiny.

### Brute force

Build each triangle as one block of text first. Join the rows of a block with line breaks. Then join all the blocks with an empty line between them, and print the result once.

```text
READ t
blocks ← empty list
REPEAT t TIMES:
    READ n
    block ← rows "*", "**", ... up to n stars, joined by line breaks
    add block to blocks
PRINT blocks joined by one empty line
```

It is correct, and "join with an empty line" puts the gaps exactly between the blocks. But it keeps the whole output in memory, and it needs a list. We have not met lists yet, so the loop version is the one to learn here.

### Optimal

```text
READ t
FOR tc FROM 1 TO t:
    READ n
    IF tc > 1 THEN PRINT an empty line
    FOR i FROM 1 TO n:
        FOR j FROM 1 TO i:
            PRINT "*" with no line break
        PRINT a line break
```

**A wrong turn: reading `n` once.** It is easy to read `t` and `n` together at the top, then loop `t` times. The first case is right. Every later case prints the first height again, and the other heights stay unread in the input.

**Another wrong turn: forgetting the gap.** The stars are all right, but 2 triangles touch. The judge compares lines, so the empty line is part of the answer.

> **Note:** An empty line is just a line break with nothing before it. In C++ write `cout << "\n";`, in Java `System.out.println();`, in Python `print()`.

## Writing The Solution

Check these before you submit:

- Do you read `n` inside the loop over the cases?
- Is the gap printed only when `tc > 1`?
- Does row `i` print exactly `i` stars, with `j <= i`?
- Is there no space between the stars?
- Does each row end with a line break?
- For the first sample, do you get 6 lines, with line 4 empty?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:triangle-cases-dry-run]]

| tc | n | Printed |
|---|---|---|
| 1 | 3 | `*`, `**`, `***` |
| 2 | 2 | empty line, `*`, `**` |

The empty line comes from case 2, at its very start, because `tc = 2 > 1`.

**What is the time complexity?** One triangle of height `n` prints 1 + 2 + ... + n = n × (n + 1) / 2 stars. So the work is O(n^2) per case, and O(t × n^2) in total. With `t = 10` and `n = 50` that is 12750 stars.

**What is the space complexity?** O(1) for the loop version: it prints as it goes. The brute force keeps the whole output, which is O(t × n^2).

**Interesting observations.**

- The output size grows like `n^2`. That is why `n` is only up to 50 here. Triangle problems with big `n` would break the output limit.
- The "gap before, when not first" trick works for any separator: commas between numbers, or lines between groups.

**Common mistakes.**

- No empty line between triangles.
- An empty line before the first triangle.
- Reading `n` once, outside the loop.
- `j < i`, so each row is one star short and row 1 is empty.
- Spaces between the stars.

> **Note:** An extra empty line after the very last triangle does no harm, because the judge ignores trailing line breaks. An empty line at the very top is a real error.

**Related problems.** `t-cases-is-prime` has the same `t`-case shape with one line per case. `t-cases-reverse-each` reads many cases and prints one number for each. The triangle itself comes from the pattern chapter; here the same nested loops simply run once per case.

**Interview follow-up.** What if each case asked for a triangle and a label, like `Case #2:` on its own line before it? Then print the label right after the gap. The `for (tc ...)` form gives you the case number for free.

**Read each case's own `n`, print an empty line only when `tc > 1`, and let row `i` print exactly `i` stars.**
