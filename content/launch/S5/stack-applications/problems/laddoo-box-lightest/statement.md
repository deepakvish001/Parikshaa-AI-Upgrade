At Gupta Mithai Bhandar, the boxes of laddoos for the day are stacked in one pile on the counter. A new box always goes on top, and a customer is always given the top box. Every box has its weight in grams written on the lid.

Some customers want the lightest box for a small gift. Before he answers them, Guptaji wants to know two things about the pile: **the lightest weight in it, and how many boxes in the pile have exactly that weight.** The pile can be tall and the shop is busy, so he cannot lift every box to look.

There are `q` commands, one per line:

- `add w`: put a box of weight `w` on top of the pile. Print nothing.
- `sell`: give away the top box. Print its weight, or `EMPTY` if the pile has no boxes.
- `light`: print the lightest weight in the pile and how many boxes have it, separated by a space, or `EMPTY` if the pile has no boxes.

**Run the commands in order and print the answer to every `sell` and `light`.**

Write three functions: `addBox(w)`, `sellBox()` and `lightest()` (in Python and C: `add_box`, `sell_box`, `lightest`). Each one must take O(1) time: do not walk through the pile in `lightest`.
