Boxes are stacked in one pile; each has a weight. Process `q` commands:

- `add w`: put a box of weight `w` on top;
- `sell`: remove the top box and print its weight, or `EMPTY`;
- `light`: print the lightest weight in the pile and how many boxes have it, separated by a space, or `EMPTY`.

**Print the answer to every `sell` and `light`.**

Write three functions: `addBox(w)`, `sellBox()` and `lightest()` (in Python and C: `add_box`, `sell_box`, `lightest`). Each must take O(1) time: do not walk through the pile in `lightest`.
