## Problem

**Let every shape be drawn by every painter, without a class for each pair.**

```text
Input                  Output
9                      xxxx
text ink x             xxxx
code thread            ..x
box wall ink 4 2       .xx
stairs steps ink 3     xxx
draw wall              2.1x
draw steps             1.2x
stairs knit thread 3   3x
draw knit              6
cells knit
```

The wall and the steps use the text painter. The second stairs use the code painter, and the class `Stairs` is the same one.

## Understand The Problem

- `Box` and `Stairs` know about sides, rows and growing.
- `TextPainter` and `CodePainter` know how one row looks.
- They meet in one method, `row(gap, length)`.

> **Note:** This is the Bridge pattern: two families that grow apart, joined by a field and not by inheritance.

## Coming Up With The Solution

### Example 1: a window grille on paper and in the workshop

A box of 2 by 1 with mark `o` gives `oo`. With the code painter it gives `2x`. After `grow(3)` they give three rows of `oooooo` and three rows of `6x`.

**Why this example?** The sides change in one place, and both drawings follow.

### Brute force

Write `TextBox`, `CodeBox`, `TextStairs` and `CodeStairs`. The rule about growing now stands in each of them. A third painter means two more classes, and the program's painter cannot be used at all.

### Optimal

Put the painter in a field of the shape. `draw` walks over the rows and asks the painter for each. Two shapes and two painters are four small classes, and the next one of either kind is one more. The program's `Comb` and `StitchPainter` work with yours at once.

```text
     «interface»                      «interface»
        Shape                           Painter
  draw, grow, cells   --- has a -->  row(gap, length)
    ^     ^     ^                     ^     ^     ^
    |     |     |                     |     |     |
   Box Stairs  Comb        TextPainter CodePainter StitchPainter
              (program's)                          (program's)
```

## Writing The Solution

Make one `Box`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r) rows for a drawing and the extra space is O(r).

Common mistake: Making the row inside the shape after a look at the painter's class. It passes for the painters you wrote and fails for the first new one.

**When two things change for different reasons, give each its own family and let one hold the other.**
