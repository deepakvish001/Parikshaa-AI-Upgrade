Find after how many minutes a queue of messages is empty, while new ones keep coming at a different rate each hour.

A frozen food company's truck map is hours behind, because our program was down for a night. The operations head asks when it is right again. An average does not help: the trucks send far more by day.

**Write `minutes_until_empty(waiting, arriving, workers, each, start)`.**

- `waiting`: how many messages are in the queue now;
- `arriving`: 24 whole numbers; in the hour that begins at `h` o'clock, `arriving[h]` messages come in **every minute**, the same every day;
- `workers` and `each`: together the workers handle `workers * each` messages a minute;
- `start`: it is exactly `start` o'clock now, from 0 to 23.

In every minute the new messages join first. Then the workers handle as many as they can, but never more than are there.

**Return after how many minutes the queue is empty at the end of a minute for the first time.** If `waiting` is 0, return `0`. If the queue will **never** be empty, return `None`.

It can take years: do not walk through single minutes.
