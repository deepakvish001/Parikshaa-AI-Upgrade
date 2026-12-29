People ring the flood helpline and ask for the nearest shelter. The operator presses a button, and the address comes as a text **while the caller is still on the phone**. The same account sends 80,000 notices, and on Friday the callers waited four minutes for their text. Your first repair, "callers always first", helped little: the notices had used up the minute before the caller rang. Your second, "keep places free", wasted them at night, and on busy evenings some notices never went at all. Now you write down the whole rule.

**Write the class `Line(limit, kept, late, patience)`.** Every second the program first calls `add(job, now)` for each new job and then `send(now)` once. `job` is a dict with `"id"` and `"kind"`, which is `"caller"` or `"notice"`. `send` returns the list of the ids that go out in this second, in their order.

1. At most `limit` texts go out in a minute of the clock. Minutes start at second `0`, `60`, `120` and so on.
2. There is a front line and a back line. A caller's text joins the front line at once. A notice joins the back line; when it has waited `patience` seconds, in second `added + patience`, it moves to the front line.
3. The front line goes in the order in which jobs joined it. If two joined it in the same second, the one that was added first goes first. It may use every free place of the minute.
4. Only when the front line is empty does the back line go, in the order in which the notices were added. Each notice needs **more than `kept`** free places in this minute before it goes. In the last `late` seconds of the minute (`now % 60 >= 60 - late`) nothing is kept any more, and one free place is enough.

In every second `send` lets out as many texts as these rules allow.
