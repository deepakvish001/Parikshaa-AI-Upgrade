A hostel keeps a list of students for night duty. The first one in the list is on duty tonight.

**Write `static void apply(List<String> duty, char op, long a, int b)`**, which changes `duty` itself:

- `F`: `a` nights pass. Each night the first student goes to the end of the list.
- `K`: `a` nights are cancelled backwards. Each time the last student comes to the front.
- `V`: the whole order is turned around.
- `X`: the students at positions `a` and `b` (the first is `1`) change places.

For `F` and `K` the value `b` is `0`; for `V` both are `0`. `a` can be far larger than the number of students.
