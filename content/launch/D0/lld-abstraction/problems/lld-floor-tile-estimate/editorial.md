## Problem

**Add up the area and the cost of tiles whose shapes the estimate does not know.**

```text
Input           Output
4               20000
square 50 4     600
rect 100 50 2
area
cost 300
```

Four squares give 10000 and two rectangles give 10000. Together that is 2 square metres, and 300 rupees each make 600.

## Understand The Problem

- `Tile` says what every tile can do, and leaves out how.
- Sides, lengths and cuts are details of one shape. `Estimate` never sees them.
- The rounding belongs to the money, not to a tile, so it happens in `cost` only.

> **Note:** This is abstraction: keep the one thing the user needs, and hide the rest behind a name.

## Coming Up With The Solution

### Example 1: a small balcony

Three square tiles of side 20 have 400 each, 1200 in all. One rectangle of 30 by 10 adds 300, so the total is 1500. At 40 rupees a square metre the cost is exactly 6.

**Why this example?** Rounded for each kind, 4.8 becomes 5 and 1.2 becomes 2, together 7. That is a rupee too much, so round once.

### Brute force

Keep the sides in `Estimate` and pick a formula with an `if` for each shape. It works for squares and rectangles. The program's `CornerTile` has no `if`, so its area is lost, and every new shape opens `Estimate` again.

### Optimal

Let each shape answer `area()`. `Estimate` multiplies the answer by the count and keeps one sum. Every tile has the same face to the outside, so one line of code serves them all, and a new shape is only a new class.

```text
          «abstract»
             Tile  <------------ Estimate
            area()     adds      add(tile, count)
          ^    ^    ^            totalArea, cost
          |    |    |
  SquareTile RectTile CornerTile (the program's)
```

## Writing The Solution

Make one `Estimate`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a command and the extra space is O(1).

Common mistake: Asking which class a tile is, or reading its side from outside. Then the estimate depends on every shape, and the abstract class is there for nothing.

**Name what you need in an abstract method, and let each class decide how.**
