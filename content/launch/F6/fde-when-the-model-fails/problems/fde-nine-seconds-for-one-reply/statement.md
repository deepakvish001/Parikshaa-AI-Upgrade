One reply of the bag chat needs a chain of steps: find the bag, look up the rules, let the model write, make the text polite. Each step has its own timeout, and each keeps to it. Still passengers wait 20 seconds and close the chat, because the timeouts add up. The airline wants one promise: **9 seconds from the moment the passenger taps "send"**.

**Write `run_chain(app, steps, deadline)`.** All times are in milliseconds.

- `app.now()` is the time since the tap. It may be more than 0 when you begin: the message has waited in a queue.
- `app.run(name, ms)` runs one step for at most `ms` milliseconds. It returns `True` when the step has finished well, and `False` when it failed or was stopped after `ms`.

`steps` is a list of dicts in the order in which they run:

- `"limit"`: the most this step may ever get;
- `"least"`: with less than this there is no point in starting it;
- `"must"`: `True` if there is no reply without this step.

For each step in turn, work out what you can give it. Take the time left until `deadline`, and **keep back** the `least` of every `must` step that comes later. The step gets the rest, but never more than its `limit`.

- If that is less than its `least`, do not start it. An optional step is simply left out. With a `must` step the chain ends: return `"late"`.
- Otherwise run it with exactly that many milliseconds. If a `must` step returns `False`, return `"failed"`. If an optional one does, go on.

After the last step return `"done"`.
