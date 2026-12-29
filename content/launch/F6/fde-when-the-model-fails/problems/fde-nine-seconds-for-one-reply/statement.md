Run a chain of steps inside one deadline, giving each step only the time that can be spared.

One reply of an airline's bag chat needs several steps. Their timeouts add up, and passengers close the chat. The airline promises a reply in **9 seconds**.

**Write `run_chain(app, steps, deadline)`.** All times are in milliseconds.

- `app.now()`: the time since the tap on "send"; it may be more than 0 when you begin.
- `app.run(name, ms)`: runs one step for at most `ms` milliseconds. It returns `True` when the step finished well, and `False` when it failed or was stopped.

`steps` is a list of dicts in running order. Each has a name and:

- `"limit"`: the most this step may ever get;
- `"least"`: with less than this there is no point in starting it;
- `"must"`: `True` if there is no reply without this step.

For each step in turn:

1. Take the time left until `deadline` and **keep back** the `least` of every later `must` step. The step gets the rest, but never more than its `limit`.
2. If that is less than its `least`, do not start it. An optional step is left out. With a `must` step, **return `"late"`**.
3. Otherwise run it with exactly that time. If a `must` step returns `False`, **return `"failed"`**. If an optional one does, go on.

After the last step **return `"done"`**.
