Find which texts the service refused, how long each should have waited, and how many the mobile operator sees at once.

A ward office sends flood notices. The clerk asks why some texts are refused. The mobile operator complains that it sees far more than `limit` texts a minute.

The service accepts at most `limit` texts in **a minute of the clock**. Such a minute starts at second `0`, `60`, `120` and so on, whenever the first text comes. A text at second `60` belongs to the new minute.

**Write `explain(times, limit)`.** `times` holds the second of each text, in order; two texts may have the same second.

**Return a dict:**

- `"waits"`: one number for each text, `0` if it was accepted. If it was refused, the number of seconds from its own second to the start of the next minute.
- `"rush"`: the largest number of **accepted** texts in any 60 seconds in a row. The 60 seconds may start anywhere, for example seconds `45` to `104`.
