A hostel trunk holds numbers and smaller boxes, and every box can hold more of both. It is given to you as a nested Python list. The trunk itself is at level `1`, a box inside it at level `2`, and so on.

**Write the function `weigh(box)`** that returns a tuple `(score, deepest, hollow)`:
- `score`: every number multiplied by the level of the box that holds it directly, all added;
- `deepest`: the largest level of any box, even an empty one;
- `hollow`: how many boxes (the trunk too) have **no number anywhere inside**, not even in a smaller box.

Do not change the list. The program reads the trunk and prints your three values.
