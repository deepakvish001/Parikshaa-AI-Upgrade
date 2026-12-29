## Problem

**Draw many trees with few models, and load each model as late as possible.**

```text
Input                    Output
9                        yes
plant 1 1 pine green 5   yes
plant 2 1 pine green 7   yes
plant 3 3 oak red 4      no
plant 2 1 oak red 9      green-pine@1,1,7 green-pine@2,1,9 red-oak@3,3,6
grow 2                   green-pine@1,1,7 green-pine@2,1,9
draw 1 1 3 3             2 5
draw 1 1 2 2             pine:green oak:red
counts
loads
```

Two pines and an oak need two models. Three trees and then two are drawn, so `counts` says 2 made and 5 drawn.

## Understand The Problem

- Species and colour choose the model. Place and height belong to the tree.
- `made` is a number of the store, `drawn` a number of one forest.
- Planting is cheap: it writes down five small values.

> **Note:** This is flyweight together with lazy loading. One saves copies, the other saves models that nobody looks at.

## Coming Up With The Solution

### Example 1: a hill behind the player

Plant 100 green pines in front and 100 brown teaks behind, then draw the front twice. One model is loaded, 200 drawings are made. When the player turns and draws the back, the second model is loaded.

**Why this example?** It separates three counts that are easily mixed up: trees planted, trees drawn, models made.

### Brute force

Load a model for each planted tree. The texts are the same, but the loader is called once for each tree, seen or not.

### Optimal

`Tree` keeps its small facts. `ModelStore` is the only one that calls the loader, at most once for each pair. `Forest.draw` picks the trees in the window, asks the store for each and hands over place and height. The forest never asks which kind of model it got, so shadows work too.

```text
 Forest (many) ---------------> ModelStore ------> «interface» Loader
 plant, cut, grow,              get, made          load(species,
 draw, drawn                      |                     colour)
   | 0..* in order of planting    | one for each pair
   v                              v
 Tree                           «interface» TreeModel
 x, y, height (its own)         draw(x, y, height)
 species, colour (which model)    ^            ^
                                Full        Shadow (the program's)
```

## Writing The Solution

Make one `Forest`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for a drawing or a growth and the extra space is O(n) small trees and O(k) models for the k pairs that were drawn.

Common mistake: Fetching the model in `plant` and keeping it in the tree. Models are still shared, so it looks like a flyweight, but every look is loaded before the first picture.

**Share the heavy part, and fetch it only when it is used.**
