A film set has `n` cameras. Each camera object has a `name`, a count of good `takes` (`0` at the start) and `left`, the seconds of film still free.

**Write the functions `shoot(seconds)` and `report()`.** The program puts the same two functions on every camera and calls them as `camera.shoot(s)` and `camera.report()`.

- `shoot(seconds)`: if `seconds` is at most `left`, take `seconds` off `left`, add `1` to `takes` and return the new `takes`. Otherwise change nothing and return `-1`.
- `report()`: return the string `name takes left`, with single spaces.

The program can also copy a camera: the copy gets a new name, starts with the same `takes` and `left`, and then lives its own life.
