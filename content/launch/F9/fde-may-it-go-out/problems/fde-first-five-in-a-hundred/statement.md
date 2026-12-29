Version 2 of the complaint sorter passed its test. Rukmini, who runs the desk of a food delivery in Mysuru, still does not want it for everybody at once: "Give it to five in a hundred first. Let my people correct it. Then a little more." Whenever the sorter chooses a wrong queue, somebody at the desk moves the complaint by hand, and those moves are counted. Fridays and Saturdays the desk is full, so on a Saturday or Sunday morning nobody wants news.

**Write `open_slowly(desk, steps, need, limit)`.** It runs the days one after the other. `steps` are the shares in percent, for example `[5, 20, 50, 100]`. `desk` is given to you:

- `desk.days_left()` is the number of days still to run.
- `desk.weekday()` is the weekday of the next day to run: 0 is Monday, 6 is Sunday.
- `desk.run_day(share)` runs that day with this share and returns `{"seen": ..., "moved": ...}`: how many complaints version 2 sorted that day, and how many of those were moved by hand.

The first day runs with `steps[0]`. After each day add up `seen` and `moved` of **all days since the present step began**, and decide the share of the next day:

1. Fewer than `need` seen: too early to say, keep the share.
2. Otherwise, if **more than** `limit` percent of the seen were moved: the share is 0, from the next day until the end.
3. Otherwise go to the next step, and the counting begins anew. On the last step, stay and go on counting.
4. But the share never goes **up** for a Saturday or a Sunday. Then keep it one day more; the counting of the step goes on, and the next evening you decide again by the same rules.

Run all days, and return the share that would hold for the day after the last.
