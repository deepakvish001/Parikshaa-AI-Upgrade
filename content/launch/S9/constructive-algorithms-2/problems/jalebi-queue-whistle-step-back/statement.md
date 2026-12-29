**Find the smallest number of whistles that puts token `1` at the front, then `2`, and so on, and give the group for each whistle.** Any valid plan with that number of whistles is accepted.

- `n` people hold tokens numbered `1` to `n` and stand in a mixed-up queue.
- With one **whistle** you name any group of people.
- All of them step out together and join the back of the queue, **keeping the order they had among themselves**. Everyone else moves up, also keeping their order.

Write the function `whistlePlan(n, queue)` (in Python and C: `whistle_plan`). It returns one string of length `n` for each whistle: character `v` (counting from 1) is `1` if the person with token `v` steps out, else `0`.
