A toy maker in Channapatna has `n` sticks in a row. Stick `i` is `a_i` cm long. He joins sticks end to end into a closed frame for a floor puzzle.

A frame can be made from a group of sticks exactly when its longest stick is **strictly shorter** than all its other sticks together. (So a frame always has at least 3 sticks.) Sticks are never cut, and any order around the frame is allowed.

He paints the border in stripes of 1 cm, red and white by turns, all the way around. For the stripes to close, the total length of the frame must be **even**.

There are `q` customers. Customer `j` lets him use only the sticks from `l_j` to `r_j` of the row, any of them. **For every customer, find the largest possible total length of a frame with an even total length.** The customers do not change the row.

Write the function `evenFrames(a, queries)` (in Python and C: `even_frames`) that returns the `q` answers.
