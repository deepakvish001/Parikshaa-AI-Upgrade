Find and repair the bug in `morning_sheet`, which shows which bakery branches have sent the day's sale and which have not.

**What the customer saw.** The Civil Lines branch had no power, sold nothing, and said so in its report. The sheet still shows it as not sent. On the same day the average looked too good.

**`morning_sheet(branches, reports)` should** work like this. `branches` is the list of all branches. `reports` holds dicts with `branch` and `sold`, in the order they came.

- `sold` is a whole number of paise. It is `None` when the branch sent an empty form: such a report changes nothing.
- A branch may correct itself. Its **last number** counts.

**Return a dict:**

- `sent`: the branches that have sent a number, in the order of `branches`;
- `waiting`: all the others, in the same order;
- `total`: the sum of the numbers that count;
- `average`: `total` divided by the number of branches in `sent`, to the nearest paisa, a half goes up;
- `lowest`: the branch in `sent` with the smallest number; on a tie, the earlier one in `branches`.

If nobody has sent, `average` and `lowest` are `None`.
