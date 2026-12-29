A staffing agency sends cooks to hostel kitchens. When a cook left, our app deleted her record. In December the hostel's auditor opened the duty sheet of October and found no name beside forty dinners. In January the same cook came back, and the app knew nothing of her.

Keep a record of everyone, for ever. **Write the class `WorkerBook`** with five methods:

- `joined(code, name)`: the worker works for the agency from now on, under this `name`. Return `"new"` when the code was never seen before, `"back"` when the worker had left, and `"known"` when the worker is working already (the name is updated in that case too).
- `left(code, day)`: the worker left on `day`. Return `True`. When the worker had left already, or the code was never seen, change nothing and return `False`.
- `working()`: the codes of all who work now, in a sorted list.
- `name_of(code)`: the last name we know, **also of a worker who has left**; `None` for a code never seen.
- `left_on(code)`: the day on which the worker left; `None` when the worker is working now or the code was never seen.

The office sends the same message twice now and then. The day of the first `left` is the true one.
