## Problem

**Count the different patch shapes, turns allowed and flips not, and the size of the largest family.**

```text
Input   Output
3 5     2 2
##..#
....#
###..
```

The two pairs differ only by a quarter turn, so they are one shape held by 2 patches. The line of three squares is the second shape.

## Understand The Problem

- A patch is joined by sides only.
- Sliding a patch never changes its shape, and turning it does not either.
- A mirror image is a different shape, unless a turn also produces it.

> **Note:** A name that is the same for all four turns makes counting easy.

## Coming Up With The Solution

### Example 1: an L and its mirror image

Take the squares (0,0), (1,0), (2,0) and (2,1). One turn gives (0,0), (0,-1), (0,-2) and (1,-2), which shifts to (0,2), (0,1), (0,0) and (1,0). The mirror image (0,1), (1,1), (2,1), (2,0) never appears among the four turns.

**Why this example?** It shows that turning and flipping are not the same thing.

### Brute force

Keep one patch for each shape and compare every new patch with all of them, four turns each. The work grows with patches times shapes.

### Optimal

Flood fill each patch once. Turn its squares four times with (r, c) to (c, -r). After each turn shift so the smallest row and column are 0 and sort the squares. Take the smallest of the four sorted lists as the name, and count names in a map. All patches together have at most n · m squares, so sorting is cheap.

## Writing The Solution

Read the input, call `patchShapes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:treasure-patches-same-shape-af-run]]

The time complexity is O(n · m · log(n · m)) and the extra space is O(n · m).

Common mistake: adding the mirrored turns as well, or forgetting to shift before comparing.

**Turn a shape into one fixed name, then just count names.**
