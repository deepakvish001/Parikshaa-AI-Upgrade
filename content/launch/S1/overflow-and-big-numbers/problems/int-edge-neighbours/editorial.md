## Problem

**In Iyer sir's computer lab, the board shows a whole number `x`, anywhere in the `int` range from −2147483648 to 2147483647. Print its 2 neighbours, `x − 1` and `x + 1`, on one line. At the 2 edges of the range, one neighbour falls outside `int`, so the work must be done in 64 bits.**

```text
Input:  2147483647
Output: 2147483646 2147483648
```

It is the smallest possible sum, `+ 1`, and it can still overflow. That is the whole point.

## Understand The Problem

Read the bounds first. Here they are exactly the `int` range, which is the warning.

**Input.** One line with 1 whole number `x`. It may be negative, zero or positive. The starter has already read it into a `long long` (C, C++) or `long` (Java).

- How small can `x` be? −2147483648, which is −2^31, the smallest `int`.
- How big can `x` be? 2147483647, which is 2^31 − 1, the largest `int`.
- So `x` itself always fits in an `int`. But `x − 1` can be −2147483649, and `x + 1` can be 2147483648. Both are outside `int`.

**Output.** One line: `x − 1`, one space, `x + 1`. Left neighbour first.

**Process.** One subtraction and one addition, done in a box that can go past the `int` edges.

> **Note:** An input that fits in a type can still produce an answer that does not, even with `+ 1`. When the bounds touch the edge of a type, the answer will cross it.

Why is the range lopsided, −2147483648 to 2147483647, and not the same on both sides? An `int` has 2^32 patterns. One of them is 0, so the rest split into 2^31 negative numbers and 2^31 − 1 positive ones. The negative side has 1 extra number.

## Coming Up With The Solution

Let us try a few numbers on the board.

**Example 1:** `7` → `6 8`

Why this example? It is the first sample. Small and positive: any type gets this right. It checks the order and the single space.

**Example 2:** `2147483647` → `2147483646 2147483648`

Why this example? It is the second sample, the top edge. `x − 1` is fine, but `x + 1` is 1 past the largest `int`. In Java's `int` it wraps to −2147483648, the most negative number.

**Example 3:** `-2147483648` → `-2147483649 -2147483647`

Why this example? It is the bottom edge. Here `x + 1` is fine, and `x − 1` falls off the bottom. In `int` it wraps to 2147483647, the most positive number.

**Example 4:** `0` → `-1 1`

Why this example? Zero sits in the middle. Its left neighbour is negative, so the output has a minus sign. The program must print negative numbers correctly.

**Observations.**

- Only 2 inputs, the 2 edges, can break an `int` program. A random test almost never hits them, so tests must name them on purpose.
- In a 64-bit box both neighbours always fit: 64 bits reach about ±9.2·10^18.
- In Python whole numbers grow as needed. In JavaScript a `Number` is exact up to 2^53 − 1, so ±2147483649 is no problem.

### Brute force

Write the 3 numbers around `x` on a number line, and keep the 2 outer ones:

```text
line ← [x − 1, x, x + 1]
PRINT first of line, " ", last of line
```

This is the literal picture from the board. It needs a list, which you will meet later. It is a fine checker, but it does the same `− 1` and `+ 1` underneath, so it needs the same big type.

### Optimal

Do the 2 steps in 64 bits:

```text
READ x               (already in long long / long)
left ← x − 1
right ← x + 1
PRINT left, " ", right
```

**A wrong turn.** "`x` fits in `int`, so everything is `int`." In C that is `int x;` with `printf("%d %d\n", x - 1, x + 1)`. For 7 it prints `6 8`, and for most inputs it is right. For 2147483647 the `x + 1` overflows. In C and C++ that is undefined behaviour, and in practice it usually prints −2147483648. In Java it is defined: it wraps to −2147483648. Either way the answer is wrong.

**Another wrong turn.** "I will print the bigger one first." Printing `x + 1` before `x − 1` gives `8 6` for 7. The judge compares the whole line, so the order matters as much as the values.

> **Note:** The neighbour of the largest `int` is not the smallest `int`. On a number line, 2147483647 + 1 is 2147483648. Only a box that is too small turns it into −2147483648.

## Writing The Solution

The work is 3 short lines. Check these before you submit:

- Are `x`, `left` and `right` all `long long` (C, C++) or `long` (Java)?
- In C, is it `%lld` for reading and for both values when printing?
- Is the left neighbour printed first, with exactly one space?
- Do negative numbers come out with their minus sign?
- Did I test both edges, `-2147483648` and `2147483647`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `7`.

[[visual:padosi-dry-run]]

| Step | x | left | right | printed |
|---|---|---|---|---|
| read | 7 | – | – | – |
| left | 7 | 6 | – | – |
| right | 7 | 6 | 8 | – |
| print | 7 | 6 | 8 | `6 8` |

Now do it on paper for `-2147483648`. The left row shows −2147483649. In an `int`, that row would show 2147483647 instead: the far other end of the range.

**What is the time complexity?** O(1). 2 small steps and a print.

**What is the space complexity?** O(1): 3 boxes, `x`, `left` and `right`.

**Interesting observations.**

- Overflow is not only for products. `+ 1` and `− 1` are enough at the edges.
- An `int` behaves like a circle: walk past one end and you appear at the other. A 64-bit box is a much bigger circle, so you never reach its end here.
- Tests at the exact edges of a type are the cheapest way to find this bug.

**Common mistakes.**

- `int` arithmetic for `x − 1` and `x + 1`.
- `%d` in C for a `long long`.
- The 2 neighbours in the wrong order.
- Testing only small positive numbers.

> **Note:** When the constraints say "fits in `int`" for the input, still ask what the output can be. Here the output range is 1 wider on each side.

**Related problems.** `total-paise-from-rupees` has an input that is past `int` even before any work. `average-of-two-big` adds 2 values near the `int` edge before dividing, and meets the same overflow on the way.

**Interview follow-up.** What is `−x` when `x` is −2147483648? The answer, 2147483648, does not fit in `int`. So in `int`, `−x` and also the absolute value give back −2147483648. In a 64-bit box it is simply 2147483648.

**Even `+ 1` can overflow: when the input touches the edge of `int`, do the work in 64 bits.**
