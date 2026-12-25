A prank in the school: a locker holds numbers and boxes, those boxes hold numbers and more boxes, and so on, **thousands of levels deep**. It is given as a nested Python list.

The **value** of a box is the sum of its own numbers **minus** the values of the boxes directly inside it. The **depth** is the largest level of any box, empty ones too; the locker itself is level `1`.

**Write the function `open_locker(locker)`** that returns the tuple `(value, depth)`. The depth can be up to `20000`, far more than the `1000` calls Python allows by default, and your function must still work. The program builds the list and prints your two values.
