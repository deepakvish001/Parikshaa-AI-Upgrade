**Write the class `LimitedAnswers`**, which stands in front of a doubt-solving service and lets each user ask only so many questions a day.

Two interfaces are given: `Answers` with `ask(user, question)`, which returns a word, and `Clock` with `today()`, the number of the day. The day never goes back.

`LimitedAnswers(real, clock, limit)` is itself an `Answers`:

- `ask(user, question)`: if the user already has `limit` counted calls today, it returns the word `limit`, and `real` is not called. Otherwise it calls `real.ask` with the same user and question and returns the reply unchanged.
  - The reply `busy` means that the service had no time: such a call is **not counted**.
  - Every other reply counts as one call, whatever it says.
- `used(user)`: the user's counted calls today.
- `refused(user)`: how many calls this object has refused to the user, over **all** days.
- `topUsers(k)`: a list of at most `k` users with the most counted calls today, most first, ties in alphabetical order. Users with none today are left out.

A new day starts all counted calls from 0. A user never seen before has 0 everywhere.

Several `LimitedAnswers` may stand in front of one service, and each counts for itself. One may also stand in front of another; then the inner one is its `real`.

In Python the method is `top_users`.
