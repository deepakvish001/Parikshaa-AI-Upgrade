A factory packs small boxes inside bigger boxes. The packing log is a string. A `(` means a box is opened, and a `)` means the box opened last is closed. Every box opened while a box is still open goes inside it. The log is complete: every box gets closed.

Boxes are numbered `1, 2, 3, ...` in the order they are **opened**. A box **directly** holds only the boxes put straight into it, not the boxes deeper inside.

**Find the box that directly holds the most boxes, and that number.** If several boxes hold the same largest number, take the smallest box number.

Write the function `busiestBox(log)` (in Python and C: `busiest_box`).
