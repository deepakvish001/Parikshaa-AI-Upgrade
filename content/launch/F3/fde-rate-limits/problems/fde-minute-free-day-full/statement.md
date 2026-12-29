A district control room texts village heads when the river rises. One call carries several texts, and the service has **two limits**: `per_minute` texts in a minute of the clock and `per_day` texts in a day. If a call breaks either of them, the service refuses the whole call. Last week a warning was refused at 05:35 in the morning, "although a new day had begun". The control room wants a gate in front of the service that knows the answer before the call is made.

The service's day begins at **midnight in India**. The script counts time in UTC, and India is 5 hours 30 minutes ahead: 19,800 seconds.

**Write the class `Gate(per_minute, per_day)` with one method, `ask(now, n)`.** `now` is the UTC time in seconds since a midnight in UTC, never less than at the ask before. `n` is the number of texts in the call.

- If both limits have room for all `n` texts, the call is made. Count its texts in both, and return `{"go": True}`.
- Otherwise no text is sent and nothing is counted. Return `{"go": False, "full": ..., "wait": ...}`. `"full"` is `"day"` when the day has too little room, whether the minute has room or not; otherwise it is `"minute"`. `"wait"` is the number of seconds until that day or that minute ends.

A smaller call after a refused one may still fit.
