At a railway station, `k` inspectors check the coaches of a train at the same time. Some coaches take longer, so they do not finish in the order they stand.

**Write `inspect_all(coaches, k, check)`.** `coaches` is a list of tuples `(number, wear, minutes)`. Call `check(coach)` once for every entry, using a `ThreadPoolExecutor` with `max_workers=k`: `k` checks must be in progress together whenever that many are left. `check` returns a text, or raises `ValueError` when a coach's door is jammed.

Return a list **in the order of `coaches`**: the text of `check`, or `jammed <number>` for a coach whose check raised. The same coach number may stand twice in the list.

`check` does not return until the program lets it, so calling the checks one by one gets stuck. The program prints your list.
