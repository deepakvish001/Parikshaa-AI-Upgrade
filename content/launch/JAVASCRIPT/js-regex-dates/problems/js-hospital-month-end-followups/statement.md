**Write the function `followUps(start, gap, count)`** that returns an array of `count` strings `YYYY-MM-DD`: the follow-up visits after a first visit on the date `start` (same form). Visit number `i` (from `1` to `count`) falls in the month that is `gap * i` months after the month of `start`. Its day is chosen so:

- if `start` is the **last day** of its month, the visit is on the last day of its month;
- otherwise it has the same day number as `start`; if that month is too short, it is the last day of that month.

All dates are calendar dates in **UTC**: the answer must not depend on the time zone of the machine. Leap years follow the usual rule (2000 is one, 1900 is not).
