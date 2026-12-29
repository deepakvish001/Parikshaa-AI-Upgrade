**Write two functions** for a line of names. `look(line, pos, k)` returns a new array with the names at positions `pos`, `pos + 1`, ..., at most `k` of them, and leaves `line` as it is. `take(line, pos, k)` removes those names from `line` itself and returns them as an array, in the same order.

Positions start at `1`. If the line ends early, you get fewer than `k` names. If `pos` is past the end, the array is empty and nothing changes.

The program around your functions is written for you. It keeps one array `line` for the whole day and prints what each call returns, then the final line.
