On Monday the election officer asks: "80,000 voters must hear that their booth has moved. Polling is on Thursday. **When will the last one be told?**" You know the limits of the text service, so you can answer before anything is sent.

- One call carries up to `per_call` voters.
- The service takes `per_minute` calls in a minute and `per_day` calls in a day. A day's count starts anew at midnight.
- Texts may only go out in the daytime: in the minutes `opens`, `opens + 1`, …, `closes - 1` of each day. Minutes are counted from midnight, so `540` is 09:00.
- Your script is started on day 1 at minute `start`. That can be before `opens` or after `closes`.

The script never waits without need: in every minute in which texts may go, it makes as many calls as are left to make and allowed.

**Write `last_call(plan)`.** `plan` is a dict with `voters`, `per_call`, `per_minute`, `per_day`, `opens`, `closes` and `start`. Return a dict:

- `"calls"`: how many calls are needed in all;
- `"day"`: the day of the last call, `1` for the first day;
- `"clock"`: the minute of the last call as `"HH:MM"`, for example `"09:07"`.
