A studio in Kolkata rents rehearsal rooms to bands. The first half of your interview is over: your `bill` works, and it is in the editor. Its rule: *each quarter of an hour (15 minutes) that has begun is paid*, at a quarter of the room's hourly rate, and the sum of a session is rounded to whole paise, half up.

Then the owner, Mr. Biswas, says one more sentence: *"From April the evening costs half as much again, and no band pays more than 1,500 rupees for one day. But what was agreed before stays as it was."*

**Change `bill(sessions, change)` so that it does both.** `change` holds `from` (a date), `evening` (two times, `["18:00", "22:00"]`) and `most` (paise). A session has `id`, `band`, `day`, `from` and `to` on that day, `rate` (paise for one hour), `booked` (a date) and sometimes `moved` (the date on which the band agreed on another time; `day`, `from` and `to` show the new time).

After three questions Mr. Biswas has made it precise:

- **Which rule?** The date of the last agreement decides: `moved` if it is there, otherwise `booked`. On or after `change["from"]` the new rule holds, before it the old one. The `day` of the session does not matter.
- **Evening.** Under the new rule the quarters are counted as before, from the start of the session. A quarter that **begins** at or after the first evening time and before the second costs one and a half times as much. Round once, for the whole session.
- **The most for a day.** For one band and one `day`, all its **new-rule** sessions together cost at most `most`. Take them in order of `from`, then `id`: each pays its price as long as something is left, the last one only the rest, and the ones after it `0`. Old-rule sessions neither use up this amount nor are cut by it.

Return a dict from the `id` of every session to its paise.
