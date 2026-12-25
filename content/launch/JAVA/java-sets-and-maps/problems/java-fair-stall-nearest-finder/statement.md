A village festival has one long straight lane. Stalls open and close all evening. A visitor standing at metre `x` wants the closest open stall, but walks at most `r` metres.

**Write the class `StallLane`** with three methods:

- `void open(int pos, String name)`: a stall called `name` opens at metre `pos`. If a stall is already there, the new one replaces it.
- `void close(int pos)`: the stall at `pos` closes. If there is none, nothing happens.
- `String find(int x, int r)`: the name of the open stall closest to `x` with distance at most `r`. If two stalls are equally close, take the one at the smaller position. If no stall is near enough, return `"none"`.

The program around the class reads the events and prints the answer of every `find`.
