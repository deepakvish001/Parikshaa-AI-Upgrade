Write `static void apply(List<String> duty, char op, long a, int b)`, which changes the night duty list `duty` itself. The first in the list is on duty tonight.

- `F`: `a` nights pass. Each night the first student goes to the end.
- `K`: `a` nights are cancelled backwards. Each time the last student comes to the front.
- `V`: the whole order is turned around.
- `X`: the students at positions `a` and `b` (first is `1`) change places.

For `F` and `K`, `b` is `0`; for `V` both are `0`. `a` can be far larger than the number of students.
