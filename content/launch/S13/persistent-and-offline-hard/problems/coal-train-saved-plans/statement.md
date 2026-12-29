**Answer every type `6` question about saved train plans.** A plan is a row of wagons from front to back. Plan `0` is empty.

Each order takes an old plan `p` and makes a new one, numbered `1`, `2` and so on. Old plans stay and can be reused.

- `1 p x`: add a wagon of `x` kg at the front.
- `2 p x`: add a wagon of `x` kg at the back.
- `3 p`: remove the front wagon.
- `4 p`: remove the back wagon.
- `5 p`: reverse the order of the wagons.

A question makes no new plan and changes nothing:

- `6 p w`: a lift carries `w` kg. Wagons of plan `p` go in one by one, always the lightest left, until the next would make the load exceed `w`. How many go up?

Write `answerCage(kind, plan, value)` (in Python and C: `answer_cage`) that returns the answers. `value` is `x` or `w`, and `0` for kinds `3`, `4` and `5`.
