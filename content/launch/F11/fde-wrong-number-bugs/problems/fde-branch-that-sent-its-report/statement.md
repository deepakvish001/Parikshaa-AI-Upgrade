A bakery chain has many branches. Each night every branch sends one number: the day's sale in paise. By morning the owner wants one sheet: who has sent, who has not, and how the day went.

**What the customer saw.** The Civil Lines branch had no power all day, sold nothing, and said so in its report. The sheet still shows it as not sent, and three people rang the branch to ask. On the same day the average on the sheet looked too good.

**`morning_sheet(branches, reports)` should** work like this. `branches` is the list of all branches. `reports` holds the reports in the order they came, each a dict with `branch` and `sold`.

- `sold` is a whole number of paise. It is `None` when the branch opened the form and sent it empty: such a report says nothing and changes nothing.
- A branch may correct itself. Its **last number** counts.
- Return a dict with:
  - `sent`: the branches that have sent a number, in the order of `branches`;
  - `waiting`: all the others, in the same order;
  - `total`: the sum of the numbers that count;
  - `average`: `total` divided by the number of branches in `sent`, to the nearest paisa, a half goes up. `None` if nobody has sent;
  - `lowest`: the branch in `sent` with the smallest number, the earlier one in `branches` if several are equal. `None` if nobody has sent.

The program runs. **Find what is wrong and repair `morning_sheet`.**
