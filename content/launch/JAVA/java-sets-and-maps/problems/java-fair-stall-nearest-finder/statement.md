Write the class `StallLane` for stalls on one straight lane.

- `void open(int pos, String name)`: a stall `name` opens at metre `pos`, replacing any stall there.
- `void close(int pos)`: the stall at `pos` closes; nothing happens if none.
- `String find(int x, int r)`: the name of the open stall closest to `x` with distance at most `r`. On a tie, the one at the smaller position. If none is near enough, return `"none"`.

The program reads events and prints every `find` answer.
