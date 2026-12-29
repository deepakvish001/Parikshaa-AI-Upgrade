**Write the class `WorkerBook`**, which keeps a record of every worker for ever, also of those who left.

A staffing agency's app deleted a cook's record when she left. The auditor then found duty sheets without a name, and when she came back the app did not know her.

- `joined(code, name)`: the worker works from now on, under this `name`. Return `"new"` for a code never seen, `"back"` for a worker who had left, `"known"` for one who is working already. The name is updated every time.
- `left(code, day)`: the worker left on `day`. Return `True`. If the worker had left already, or the code was never seen, change nothing and return `False`.
- `working()`: a sorted list of the codes of all who work now.
- `name_of(code)`: the last name we know, **also of a worker who has left**; `None` for a code never seen.
- `left_on(code)`: the day the worker left; `None` when the worker is working now or was never seen.

The same message can come twice. The day of the first `left` is the true one.
