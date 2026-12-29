A string `s` of brackets describes boxes: `(` opens a box and `)` closes it. Boxes written one after another stand side by side; a box written between `(` and `)` is **inside** that box. **Print the total value of the boxes, modulo `1000000007`.**

- an **empty** box `()` is worth 1 rupee;
- boxes **side by side** are worth the **sum** of their values;
- a box with things **inside** is worth **twice** the value of what is inside.

So `()` is 1, `(())` is 2, `()()` is 2, and `(()(()))` is `2 · (1 + 2) = 6`.

Write a function `boxValue(s)` (in Python and C: `box_value`). The line can have 400000 characters, and boxes can sit 200000 deep, so the value can have tens of thousands of digits: take the remainder as you go. A function that calls itself once for every level of boxes would need 200000 calls on top of each other.
