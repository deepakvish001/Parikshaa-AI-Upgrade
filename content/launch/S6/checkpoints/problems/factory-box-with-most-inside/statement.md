**Find the box that directly holds the most boxes, and that number.** If several boxes hold the same largest number, take the smallest box number.

- The packing log is a string. `(` opens a box, and `)` closes the box opened last.
- A box opened while another is still open goes inside it. Every box gets closed.
- Boxes are numbered `1, 2, 3, ...` in the order they are **opened**.
- A box **directly** holds only the boxes put straight into it, not the deeper ones.

Write `busiestBox(log)` (in Python and C: `busiest_box`).
