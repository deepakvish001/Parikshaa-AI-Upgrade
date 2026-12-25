A cricket coach notes each innings as `struct Innings { int runs; int balls; };`. An innings is **worse** than another when it has fewer runs, or the same runs from **more** balls. Two innings are equal when both runs and balls match.

**Write `operator<` and `operator==` for `Innings`.** Each takes two `const Innings&` and returns a `bool`. `a < b` is true when `a` is worse than `b`.

The program around them is written for you. It keeps the best innings so far, starting with innings 1, and replaces it only by a better one. For every later innings it prints how it stands against the best so far, and whether it equals innings 1.
