Build a gate that says, before a call is made, whether the text service will accept it.

A district control room texts village heads when the river rises. One call carries several texts, and if it breaks a limit, the service refuses the whole call. An early morning warning was refused "although a new day had begun".

The two limits are `per_minute` texts in a minute of the clock and `per_day` texts in a day. The service's day begins at **midnight in India**, which is 5 hours 30 minutes ahead of UTC: 19,800 seconds.

**Write the class `Gate(per_minute, per_day)` with one method, `ask(now, n)`.**

- `now`: the UTC time in seconds since a midnight in UTC, never less than at the ask before.
- `n`: the number of texts in the call.

**Return:**

- `{"go": True}` if both limits have room for all `n` texts. The call is made: count its texts in both.
- `{"go": False, "full": ..., "wait": ...}` otherwise. No text is sent and nothing is counted.

`"full"` is `"day"` when the day has too little room, whether the minute has room or not; otherwise it is `"minute"`. `"wait"` is the number of seconds until that day or that minute ends.

A smaller call after a refused one may still fit.
