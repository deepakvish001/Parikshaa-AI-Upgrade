Find the tallest single tower you can build from `n` cartons. Each carton has three side lengths.

- A tower is one carton on top of another.
- You may turn every carton so that any of its sides is the height; the other two are then its width and depth.
- A carton may sit on another only if its width, depth and height are **each no larger** than those of the carton below. Width goes over width and depth over depth, and equal sizes are allowed.
- You need not use every carton, and each carton can be used once.

**Find the greatest height of a tower.**

Write the function `tallestStack(boxes)` (in Python and C: `tallest_stack`).
