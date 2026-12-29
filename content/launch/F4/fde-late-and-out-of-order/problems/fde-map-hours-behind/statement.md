A company that sells frozen peas has 900 refrigerated trucks. Our program was down for a night, and now the map shows where the trucks were hours ago: the GPS messages wait in a queue. The operations head asks one thing: "When is it right again?" The answer "we are faster than the trucks on average" was no help, because the trucks send far more by day than at night.

**Write `minutes_until_empty(waiting, arriving, workers, each, start)`.**

- `waiting`: how many messages are in the queue now;
- `arriving`: 24 whole numbers; in the hour that begins at `h` o'clock, `arriving[h]` messages come in **every minute**. Every day is the same;
- `workers` and `each`: every worker handles `each` messages a minute, so together `workers * each`;
- `start`: it is `start` o'clock now, exactly, from 0 to 23.

In every minute first the new messages of that minute join the queue; then the workers handle as many as they can, but never more than are there. Return after how many minutes the queue is empty at the end of a minute for the **first** time. If `waiting` is 0, return `0`. If the queue will **never** be empty, return `None`.

It can take years. Do not walk through single minutes.
