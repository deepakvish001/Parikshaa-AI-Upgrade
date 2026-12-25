At the mela jalebi stall, `n` people hold tokens numbered `1` to `n`, but they stand in a mixed-up queue. A volunteer wants token `1` at the front, then `2`, and so on.

With one **whistle** he names any group of people. All of them step out together and join the back of the queue, **keeping the order they had among themselves**. Everyone else moves up, also keeping their order.

**Find the smallest number of whistles that puts the queue in order, and give the group for each whistle.** Any valid plan with that number of whistles is accepted.

Write the function `whistlePlan(n, queue)` (in Python and C: `whistle_plan`). It returns one string of length `n` for each whistle: character `v` (counting from 1) is `1` if the person with token `v` steps out, else `0`.
