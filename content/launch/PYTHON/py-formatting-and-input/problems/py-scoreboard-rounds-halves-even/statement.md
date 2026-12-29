Compare how Python's `round` treats a half with rounding halves **upwards**.

After every innings a scoreboard shows:

- `avg`: the average of all scores so far (total divided by the number of innings), rounded with Python's `round`;
- `ten`: the total so far, rounded to the nearest ten with `round(total, -1)`.

A score may be negative. The players round a half upwards instead: `2.5` becomes `3` and `-2.5` becomes `-2`.

**Write the function `scoreboard(scores)`.** **It returns two things:** a list with a pair `(avg, ten)` after each innings, and the number of innings at which the players' average differs from `avg`.
