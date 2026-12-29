Write `operator<` and `operator==` for `struct Innings { int runs; int balls; };`. Each takes two `const Innings&` and returns a `bool`.

- `a < b` is true when `a` is **worse** than `b`: fewer runs, or the same runs from **more** balls.
- `a == b` is true when both runs and balls match.

The program is written. It keeps the best innings so far, starting with innings 1, and replaces it only by a better one. For every later innings it prints how it stands against the best so far, and whether it equals innings 1.
