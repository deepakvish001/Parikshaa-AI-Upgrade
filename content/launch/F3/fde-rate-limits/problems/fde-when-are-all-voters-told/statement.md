Work out when the last call of a bulk send goes out, before anything is sent.

An election officer must tell 80,000 voters that their booth has moved. Polling is near, and he asks when the last one will know.

**Write `last_call(plan)`.** `plan` is a dict with:

- `voters`: how many voters must be told;
- `per_call`: the most voters in one call;
- `per_minute`, `per_day`: the most calls in a minute and in a day. A day's count starts anew at midnight;
- `opens`, `closes`: texts may go out only in the minutes `opens`, `opens + 1`, …, `closes - 1` of each day;
- `start`: the minute of day 1 at which the script is started. It can be before `opens` or after `closes`.

Minutes are counted from midnight, so `540` is 09:00. In every minute in which texts may go, the script makes as many calls as are left to make and allowed.

**Return a dict:**

- `"calls"`: how many calls are needed in all;
- `"day"`: the day of the last call, `1` for the first day;
- `"clock"`: the minute of the last call as `"HH:MM"`, for example `"09:07"`.
