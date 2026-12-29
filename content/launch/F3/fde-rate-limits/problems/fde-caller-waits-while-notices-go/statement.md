Decide in every second which waiting texts go out, so that callers are served fast and notices still get through.

A flood helpline texts the nearest shelter to people who are **still on the phone**. The same account sends 80,000 notices. "Callers always first" failed when notices had used up the minute; places kept free were wasted at night.

**Write the class `Line(limit, kept, late, patience)`.** Every second the program first calls `add(job, now)` for each new job and then `send(now)` once. `job` is a dict with `"id"` and `"kind"`, which is `"caller"` or `"notice"`.

1. At most `limit` texts go out in a minute of the clock. Minutes start at second `0`, `60`, `120` and so on.
2. A caller's text joins the front line at once. A notice joins the back line; when it has waited `patience` seconds, in second `added + patience`, it moves to the front line.
3. The front line goes in the order in which jobs joined it. In the same second, the one that was added first goes first. It may use every free place of the minute.
4. The back line goes only when the front line is empty, in the order in which the notices were added. Each notice needs **more than `kept`** free places in this minute before it goes.
5. In the last `late` seconds of the minute (`now % 60 >= 60 - late`) nothing is kept any more, and one free place is enough.

**`send` returns the list of the ids that go out in this second, in their order**: as many as these rules allow.
