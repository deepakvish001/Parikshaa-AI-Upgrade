A school quiz keeps a score for every pupil. Points are added and taken away all day, and the anchor often reads out the best few names.

**Write the class `Board`** with these methods:

- `void add(String name, int points)` adds `points` to the pupil's score. A new pupil starts at `0`. `points` may be negative or zero.
- `void drop(String name)` removes the pupil. If there is no such pupil, nothing happens.
- `Integer score(String name)` returns the score, or `null` if the pupil is not on the board.
- `List<String> top(int k)` returns the names of the best `k` pupils (fewer if the board is smaller): higher score first, equal scores in alphabetical order.

The list returned by `top` must **not change** when the board changes later.
