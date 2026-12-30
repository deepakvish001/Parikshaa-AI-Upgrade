**Design the phone booking of a gas cylinder agency: return how many booking agents work and how many callers may be in the queue at once.** Write `plan(need)`. It returns `{"workers": w, "queue_limit": q}`, or `None` when no design holds every need.

`need` is a dict. `calls[t]` is the number of callers in minute `t`. The queue starts empty. In each minute these steps happen in this order:

1. **Arrive.** Callers left from earlier minutes are still in the queue, and the callers of this minute join behind them until it holds `q` callers. **The rest are refused** and do not call again.
2. **Serve.** The agents take the first `w * per_worker` callers out of the queue, or all of them when there are fewer.

A caller served in the minute of the call has waited `0` minutes, in the next minute `1`, and so on. After the last minute of `calls` nobody new calls, and the minutes go on until the queue is empty.

A design holds when all three are true:

- `refused`: the refused callers are at most `max_refused` percent of all callers of the day (exact, no rounding);
- `wait`: no caller who joined waits more than `limit` minutes;
- `cost`: `w * worker_price + q * line_price` is at most `budget`. Each place in the queue is a phone line that is paid for, used or not.

Ranges: `workers` 1 to 100, `queue_limit` 1 to 500, whole numbers. **Any design that holds is right.** The program below your function has the simulator; you may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.per_worker`. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object. Return `{ workers, queue_limit }` or `null`.
- In Java, `queue_limit` of the design is `queueLimit`, and `simulate` and `report` belong to `Simulator`.
