The chess clubs of Nagpur and Wardha meet for a friendly event. Nagpur has `a` players and Wardha has `b` players. A list of `m` games is already fixed; each game is between one player of Nagpur and one player of Wardha. The same two players may have several games in the list.

The hall has only `k` boards. So the days must follow two rules:

- a player plays at most one game on a day;
- at most `k` games are played on a day.

**Give every game a day so that the event ends in as few days as possible.** The days are numbered `1, 2, 3, ...`. If there are several best plans, print any one of them.

Write the function `planDays(a, b, k, games)` (in Python and C: `plan_days`) that returns the number of days and the day of each game.
