Find the fewest slides that solve a sliding puzzle with 2 rows and 3 columns. It holds tiles numbered `1` to `5` and one empty slot, written as `0`.

In one **slide**, a tile that is next to the empty slot (above, below, left or right) moves into it. Its old slot becomes empty.

The goal is:

```
1 2 3
4 5 0
```

**Find the fewest slides that reach this arrangement.** If no number of slides can reach it, the answer is `-1`.

Write the function `fewestSlides(board)` (in Python and C: `fewest_slides`). `board` has 6 numbers: the top row from left to right, then the bottom row.
