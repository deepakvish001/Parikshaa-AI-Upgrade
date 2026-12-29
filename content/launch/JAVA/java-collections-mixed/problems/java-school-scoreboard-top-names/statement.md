Write the class `Board`, which keeps a quiz score for every pupil while points are added and taken away.

- `void add(String name, int points)`: add `points` to the pupil's score. A new pupil starts at `0`. `points` may be negative or zero.
- `void drop(String name)`: remove the pupil; nothing happens if absent.
- `Integer score(String name)`: the score, or `null` if not on the board.
- `List<String> top(int k)`: the names of the best `k` pupils (fewer if the board is smaller): higher score first, equal scores in alphabetical order.

The list returned by `top` must **not change** when the board changes later.
