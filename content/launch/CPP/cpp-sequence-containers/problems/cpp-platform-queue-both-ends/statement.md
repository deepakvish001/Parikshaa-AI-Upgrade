Write the class `WindowQueue`, a ticket window line of at most `cap` people, each known by a token number. Make it with `WindowQueue q(cap)`.

- `int joinBack(int t)`: `t` stands at the back. Return `1`, or `0` if the line is full (then `t` goes away).
- `int joinFront(int t)`: an urgent passenger stands at the front, even when full. If it was full, push out the back person and return their token; else return `-1`.
- `int serve()`: remove the front person and return their token, or `-1` if empty.
- `int giveUp()`: remove the back person and return their token, or `-1` if empty.
- `int size() const`: number of people in the line.

There are two windows, each with its own line. The program prints each result and the size after it.
