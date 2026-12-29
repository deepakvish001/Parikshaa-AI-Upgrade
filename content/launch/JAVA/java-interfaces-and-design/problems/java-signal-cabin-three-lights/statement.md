Write the class `Signal`, which shows `RED` for `r` seconds, then `GREEN` for `g`, then `YELLOW` for `y`, then `RED` again, and so on. It starts on `RED` with all `r` seconds left. When a colour's time runs out, the next colour is already showing, with its full time.

- `Signal(long r, long g, long y, long c)`.
- `void pass(long t)`: `t` seconds go by.
- `void hurry()`: a waiting train presses the button. Only on `GREEN` with more than `c` seconds left, the time left becomes `c`. Otherwise nothing happens and the press is not remembered.
- `void fail()`: go to `BLINK` and stay there while time passes.
- `void fix()`: only on `BLINK`, return to `RED` with all `r` seconds left.
- `String show()`: colour and seconds left, like `GREEN 7`; on `BLINK` just `BLINK`.

You may give each colour its own class behind one interface.
