A ward office sends flood notices through a text service. The clerk writes: "Some texts go, some are refused, and nobody can tell me why." She sends you the second at which each text left her computer. The mobile operator complains too: "You promised us `limit` texts a minute, and we see far more."

The service's rule is short. It accepts at most `limit` texts in **a minute of the clock**. Such a minute starts at second `0`, `60`, `120` and so on, whenever the first text comes. A text at second `60` belongs to the new minute.

**Write `explain(times, limit)`.** `times` holds the seconds in order; two texts may have the same second. Return a dict:

- `"waits"`: one number for each text, `0` if it was accepted. If it was refused, the number of seconds from its own second to the start of the next minute.
- `"rush"`: what the operator sees: the largest number of **accepted** texts in any 60 seconds in a row. The 60 seconds may start anywhere, for example seconds `45` to `104`.
