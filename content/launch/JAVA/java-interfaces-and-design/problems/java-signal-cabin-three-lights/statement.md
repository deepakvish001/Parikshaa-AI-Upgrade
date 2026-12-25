A railway signal shows `RED` for `r` seconds, then `GREEN` for `g` seconds, then `YELLOW` for `y` seconds, then `RED` again, and so on. It starts on `RED` with all `r` seconds left. At the moment a colour's time runs out, the next colour is already showing, with its full time.

**Write the class `Signal`** with the constructor `Signal(long r, long g, long y, long c)` and these methods:

- `void pass(long t)`: `t` seconds go by.
- `void hurry()`: a waiting train presses the button. Only on `GREEN` with more than `c` seconds left, the time left becomes `c`. Otherwise nothing happens, and the press is not remembered.
- `void fail()`: the signal goes to `BLINK` and stays there while time passes.
- `void fix()`: only on `BLINK`, the signal returns to `RED` with all `r` seconds left.
- `String show()`: the colour and the seconds left, like `GREEN 7`; on `BLINK` just `BLINK`.

Each colour behaves differently, so give each its own class behind one interface, if you like.
