Before Diwali, Kamla aunty's gift shop in Jaipur packs boxes inside boxes. To keep track, her son Rohan writes every packing as a line of brackets: `(` is the moment a box is opened to put things in, and `)` is the moment it is closed. Boxes written next to each other stand side by side; a box written between `(` and `)` sits **inside** that box. For example, `(()(()))` is one big box holding an empty box and a box with one empty box inside it.

Kamla aunty prices the boxes with three rules:

- an **empty** box `()` is worth 1 rupee;
- boxes **side by side** are worth the **sum** of their values;
- a box with things **inside** is worth **twice** the value of what is inside.

So `()` is 1, `(())` is 2, `()()` is 2, and `(()(()))` is `2 · (1 + 2) = 6`.

**Print the total value of the boxes in the line `s`, modulo `1000000007`.**

Write a function `boxValue(s)` (in Python and C: `box_value`). The line can have 400000 characters, and boxes can sit 200000 deep, so the value can be a number with tens of thousands of digits: take the remainder as you go. A function that calls itself once for every level of boxes would need 200000 calls on top of each other.
