An election office writes: "We bought 100 units a minute. We send 40 texts a minute, and the service still says **limit reached**. Please look." You look: some notices are long, some are in Hindi, and between them the script makes voice calls and asks for the status of old texts. The service does not count calls but **units**:

- A **status** question costs 1 unit.
- A **text** costs 1 unit for each part. If every character is plain (ASCII, `ord(c) < 128`), up to 160 characters are one part, and a longer text is cut into parts of 153. If even one character is not plain, such as `₹` or a Hindi letter, up to 70 characters are one part, and a longer text is cut into parts of 67. The last part may be short. Characters are counted as `len` does.
- A **voice** call costs 5 units for every 30 seconds begun: 30 seconds cost 5, and 31 seconds cost 10.

The jobs must go out in their order. **Write `plan_minutes(jobs, per_minute)`.** Fill minute 1 first. Each job goes into the current minute if its units still fit there; otherwise the next minute becomes the current one, with all its units free. No job ever goes back to an earlier minute.

A job that costs more than `per_minute` can never be accepted. It gets no minute, uses no units, and the current minute stays as it is.

Return a list with `[units, minute]` for each job, and `[units, None]` for one that can never go. The jobs are:

- `{"kind": "status"}`
- `{"kind": "text", "text": "..."}`
- `{"kind": "voice", "seconds": 45}`
