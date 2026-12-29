## Problem

**Write the common part of a drag once, and let each tool decide which shape comes out.**

```text
Input           Output
6               yes
use rectangle   yes
drag 1 1 5 4    rectangle square
use square      48
drag 9 9 3 2
labels
area
```

The first drag gives a rectangle of 4 by 3. The second goes from right to left, is 6 by 7, and gives a square of side 6. The areas are 12 and 36.

## Understand The Problem

- `drag` lives in `Tool`, because corners and empty drags are the same for all.
- `makeShape` is the one thing that differs, so it is the one thing left open.
- The canvas talks to `Tool` and `Shape` and to nothing more special.

> **Note:** A method that a base class calls and a subclass fills with a new object is a factory method.

## Coming Up With The Solution

### Example 1: a poster for the school fair

With the stamp tool, drag from 7 5 to 4 1. The base class finds left 4, top 1, width 3 and height 4, and only then calls `makeShape`. The label is `stamp-4-1-3x4`.

**Why this example?** The stamp tool never sorted the corners, and its shape is still right.

### Brute force

Give the canvas an `if` for every tool and make the shapes there. It works for two tools. Every new tool opens the canvas again, and the program's own stamp tool is not drawn at all.

### Optimal

`Tool.drag` puts the corners in order, stops at width or height 0 and calls `makeShape`. The two tools answer in one line each. `Canvas` keeps the current tool and the shapes, adds what comes back and asks the shapes for label and area. A new tool is one small class.

```text
  Canvas ----------> Tool (abstract)
  use, drag           drag(x1, y1, x2, y2)
  labels, totalArea   makeShape(...)  <- left open
    |                  ^      ^      ^
    | 0..*             |      |      |
    v       RectangleTool SquareTool StampTool (the program's)
  Shape           | makes     | makes     | makes
  label, area  Rectangle    Square      Stamp
```

## Writing The Solution

Make one `Tool`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a drag, O(n) for a question and the extra space is O(n).

Common mistake: Copying the corner work into each tool. Then every tool has its own small bug, and a tool written by somebody else has none of the work done for it.

**Write the way once and leave open only what is made on it.**
