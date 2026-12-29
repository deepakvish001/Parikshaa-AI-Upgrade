**Write the class `Mess`**, which runs a hostel mess for one month: menu, votes, leaves and bills. Invent any helper classes you like.

The interface `Plan` is given: `cost(price)` tells what a student pays for a dish of that price. The program has its own plans.

`Mess(days, least)` has days `1` to `days`. Today is day `1` at first.

- `addDish(dish, price)`: false if the dish is known.
- `setPrice(dish, price)`: the price for every day not yet ended. False if the dish is unknown.
- `join(student, plan)`: eats and pays from today on. False if the name is known.
- `setMenu(day, dish)`: sets or replaces the dish of a day. False if the dish is unknown or the day is not in today to `days`.
- `vote(student, day, dish)`: one vote for each student and day; a new one replaces the old. False if a name is unknown or the day is not in today to `days`.
- `closeVote(day)`: the dish with most votes becomes the menu and is returned; on a tie, the dish added first. **Votes of students on leave that day do not count.** Returns `-` and leaves the menu alone if no vote counts or the day is not in today to `days`. Afterwards the votes of that day are gone.
- `applyLeave(student, from, to)`: returns the first that fits: `unknown` student, `days` unless today ≤ `from` ≤ `to` ≤ `days`, `short` if under `least` days, `clash` if it shares a day with another leave of theirs, else `ok`. Leave days are free.
- `comeBack(student)`: the leave that holds today ends yesterday. **If fewer than `least` days of it are left, it is cancelled and its past days are billed.** False if the student is unknown or not on leave today.
- `endDay()`: returns how many students ate today, then the next day begins. A day without a menu serves `0` and costs nothing. After day `days` has ended it returns `-1`.
- `sheet(student)`: a new list of `day:dish:rupees` for each ended day they pay for, even `0` rupees, by day; empty if unknown. The program empties the list after printing it.
- `bill(student)`: the sum of that sheet, `-1` if unknown.

An ended day keeps its dish and price. Python names: `add_dish`, `set_price`, `set_menu`, `close_vote`, `apply_leave`, `come_back`, `end_day`.
