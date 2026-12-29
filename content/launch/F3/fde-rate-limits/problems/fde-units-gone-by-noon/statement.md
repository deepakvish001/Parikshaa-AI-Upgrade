Work out what each job costs in units, and in which minute it goes out.

An election office sends fewer texts than the units it bought, and the service still says **limit reached**. The service does not count calls but **units**:

- A **status** question costs 1 unit.
- A **text** costs 1 unit for each part. If every character is plain (ASCII, `ord(c) < 128`), up to 160 characters are one part, and a longer text is cut into parts of 153. If even one character is not plain, such as `₹` or a Hindi letter, up to 70 characters are one part, and a longer text is cut into parts of 67. The last part may be short. Count characters as `len` does.
- A **voice** call costs 5 units for every 30 seconds begun: 30 seconds cost 5, and 31 seconds cost 10.

**Write `plan_minutes(jobs, per_minute)`.** The jobs are:

- `{"kind": "status"}`
- `{"kind": "text", "text": "..."}`
- `{"kind": "voice", "seconds": 45}`

Rules:

1. The jobs go out in their order. Start with minute 1.
2. A job goes into the current minute if its units still fit there. Otherwise the next minute becomes the current one, with all its units free. No job goes back to an earlier minute.
3. A job that costs more than `per_minute` can never go. It uses no units, and the current minute stays as it is.

**Return a list with `[units, minute]` for each job**, and `[units, None]` for one that can never go.
