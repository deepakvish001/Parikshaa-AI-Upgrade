**Write `inspect_all(coaches, k, check)`.** `coaches` is a list of tuples `(number, wear, minutes)`. Call `check(coach)` once for every entry, using a `ThreadPoolExecutor` with `max_workers=k`: `k` checks must be in progress together whenever that many are left. `check` returns a text, or raises `ValueError` when a coach's door is jammed. Checks do not finish in input order.

Return a list **in the order of `coaches`**: the text of `check`, or `jammed <number>` for a coach whose check raised. The same coach number may stand twice in the list.

`check` does not return until the program lets it, so calling the checks one by one gets stuck. The program prints your list.
