Roll out a new complaint sorter in steps: after each day, choose the share of complaints it gets on the next day.

Rukmini, who runs the desk of a food delivery, wants to give it five complaints in a hundred first, then more. When it chooses a wrong queue, her people move the complaint by hand.

**Write `open_slowly(desk, steps, need, limit)`.** `steps` are the shares in percent, for example `[5, 20, 50, 100]`. `desk` is given to you:

- `desk.days_left()`: the number of days still to run.
- `desk.weekday()`: the weekday of the next day to run, 0 for Monday to 6 for Sunday.
- `desk.run_day(share)`: runs that day with this share and returns `{"seen": ..., "moved": ...}`: how many complaints the new version sorted, and how many of those were moved by hand.

The first day runs with `steps[0]`. After each day, add up `seen` and `moved` over **all days since the present step began**. Then decide the next day's share:

1. Fewer than `need` seen: keep the share.
2. Otherwise, **more than** `limit` percent of the seen were moved: the share is 0, from the next day until the end.
3. Otherwise go to the next step and start counting anew. On the last step, stay and go on counting.
4. The share never goes **up** for a Saturday or a Sunday. Keep it one more day, go on counting, and decide again after that day.

Run all days. **Return the share that would hold for the day after the last.**
