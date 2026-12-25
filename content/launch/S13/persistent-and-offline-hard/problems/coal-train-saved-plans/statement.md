Coal leaves the mine in a train of wagons. The yard master writes **plans**: a plan is a row of wagons from front to back. Plan `0` is the empty train.

Every order takes one old plan `p` and makes one new plan from it. The new plan gets the next free number: the first new plan is `1`, then `2`, and so on. The old plan stays as it was and can be used again.

- `1 p x`: a wagon of `x` kg is added at the front.
- `2 p x`: a wagon of `x` kg is added at the back.
- `3 p`: the front wagon is taken away.
- `4 p`: the back wagon is taken away.
- `5 p`: the train is turned around, so the order of the wagons is reversed.

Between the orders there are questions. A question makes no new plan.

- `6 p w`: the lift can carry `w` kg in all. The wagons of plan `p` are put into it one by one, always the lightest wagon that is left, until the next one would make the load larger than `w`. How many wagons go up?

**Answer every question.** A question changes nothing: the plan keeps all its wagons.

Write the function `answerCage(kind, plan, value)` (in Python and C: `answer_cage`) that returns the answers. `value` is `x` or `w`, and `0` for the kinds `3`, `4` and `5`.
