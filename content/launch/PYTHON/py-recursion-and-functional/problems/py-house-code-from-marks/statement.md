A school house makes a secret code from its test marks in three steps. **Write three functions.**
- `after_bonus(marks, bonus)`: every mark gets `bonus` added, but never goes above `100`.
- `passed(marks, cut)`: keep the marks that are `cut` or more, in the same order.
- `house_score(marks)`: start with `0`. For each mark in order, the new score is `(score * 3 + mark) % 1000`. Return the last score; with no marks it is `0`.

The program calls them in this order: bonus first, then the cut on the new marks, then the score of the marks that passed. The `marks` given to your functions can be read **only once**. The first two functions may return a list or any other iterable.
