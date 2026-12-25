A railway station has ticket windows. The line at a window holds at most `cap` people, each known by a token number.

**Write the class `WindowQueue`**, made with `WindowQueue q(cap)`:
- `int joinBack(int t)`: `t` stands at the back. Returns `1`, or `0` if the line is full (then `t` goes away).
- `int joinFront(int t)`: an urgent passenger stands at the front, even when the line is full. If it was full, the person at the back is pushed out, and their token is returned. Otherwise returns `-1`.
- `int serve()`: removes the front person and returns their token, or `-1` if the line is empty.
- `int giveUp()`: removes the back person and returns their token, or `-1` if the line is empty.
- `int size() const`: the number of people in the line.

There are two windows, each with its own line. The program around the class calls it and prints each result and the size after it.
