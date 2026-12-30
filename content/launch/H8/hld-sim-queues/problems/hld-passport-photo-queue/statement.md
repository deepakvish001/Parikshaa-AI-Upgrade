**Design the workers of a service that checks passport photos: return how many run all day, how many extra ones come for a short shift, and when that shift starts.** Write `plan(need)`. It returns `{"workers": w, "extra": e, "start": s}`, or `None` when no design holds every need.

`need` is a dict. The day is cut into slots of 10 minutes, numbered from `0`. `arrivals[t]` is the number of photos that come in slot `t`. In each slot these steps happen in this order:

1. **Arrive.** The photos of slot `t` join the end of the queue.
2. **Serve.** The `w` workers are there in every slot. The `e` extra ones are there only in slots `s` to `s + shift - 1`. Each worker that is there checks up to `per_worker` photos, the oldest first.
3. **Count.** Each photo still in the queue has the age `t` minus the slot it came in. A photo that came in this slot has age `0`.

The simulation ends after the last slot of `arrivals`. `start` may lie after it. Shift slots after it do no work, but the shift is paid in full.

A design holds when all four are true:

- `oldest`: no count finds a photo with an age above `limit`;
- `closing`: the queue is empty after the last slot;
- `licences`: `w + e` is at most `licences`, whatever `s` is;
- `cost`: `w * worker_price + e * extra_price` is at most `budget`.

Ranges: `workers` 1 to 60, `extra` 0 to 60, `start` 0 to 47, whole numbers. With `extra` 0 the number `start` changes nothing. **Any design that holds is right.** The program below your function has the simulator; you may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.per_worker`. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object. Return `{ workers, extra, start }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`.
