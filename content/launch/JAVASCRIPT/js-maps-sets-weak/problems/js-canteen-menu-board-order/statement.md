A canteen writes dishes on a board, one below the other. A dish is known by its code, such as `idli` or `12`.

**Write the function `makeBoard()`.** It returns an object with these methods:
- `put(code, price)`: a new dish is written **at the bottom**; a dish already on the board only gets the new price and **stays in its line**;
- `remove(code)`: rubs the dish out; returns `true` if it was there, else `false`. If it is put again later, it is new and goes to the bottom;
- `top()`: the code of the topmost dish, or `"-"` for an empty board;
- `lines()`: an array of texts `"code:price"`, from top to bottom.

The program around your function reads the operations and prints what you return.
