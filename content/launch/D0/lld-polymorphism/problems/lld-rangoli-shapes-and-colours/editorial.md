## Problem

**Let every shape say for itself whether a point is inside it, and let the rangoli use the answers.**

```text
Input                 Output
6                     yellow
circle yellow 0 0 5   red
rect red -1 -1 1 1    2
colour 3 4            floor
colour 1 1
layers 1 1
colour 5 5
```

The point (3, 4) is 5 away from the centre, just on the border. At (1, 1) both shapes say yes and the later one, red, is seen.

## Understand The Problem

- `contains` is the only thing that the rest of the program knows about a shape.
- A `Cut` holds two shapes and is a shape too, so cuts can be put into cuts.
- The rangoli knows about colours and layers, and nothing about circles.

> **Note:** A shape made of shapes works because both sides of the wall speak the same interface.

## Coming Up With The Solution

### Example 1: a round plate with a hole

Take a circle of radius 4 and cut a rect from (-1, -1) to (1, 1) out of it. At (3, 0) the circle says yes and the rect no, so the plate is there. At (0, 0) both say yes, so it is the hole.

**Why this example?** One question goes to two different kinds, and `Cut` reads both answers in the same way.

### Brute force

Keep a word for the kind and four numbers, and put all formulas into `colourAt` and again into `layersAt`. A cut has no numbers at all, only two other shapes, so the code has to call itself with a second list of cases.

### Optimal

Write each formula once, in the class that has its numbers. `Cut.contains` is one line with two calls. `Rangoli` keeps pairs of colour and shape in the order of adding: from the back for the colour, all of them for the layers. The program's `Diamond` fits in both places at once.

```text
            «interface»
              Shape <------------- Rangoli
          contains(x, y)   0..*    add(colour, shape)
         ^   ^    ^    ^           colourAt(x, y)
         |   |    |    |           layersAt(x, y)
    Circle Rect   |  Diamond (the program's)
                 Cut
        outer, inner: two Shapes of any kind
```

## Writing The Solution

Make one `Rangoli`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for a question and the extra space is O(n).

Common mistake: Testing for `Circle` and `Rect` inside `Cut`. The list of known kinds is then in two places, and a diamond is never cut out.

**Give a whole the same interface as its parts, and they can be put together without end.**
