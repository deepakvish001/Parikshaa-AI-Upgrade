**Write the class `ThaliCounter`**, made as `ThaliCounter(cond)`, where `cond` is a `threading.Condition`. The counter starts with no thalis; a student who wants `k` waits until at least `k` are there.

- `add(k)` puts `k` more thalis on the counter.
- `take(k)` sleeps on `cond` until at least `k` thalis are there, then removes `k` and returns. It never takes fewer.

The program around the class is written for you. Every student and every `add` runs in a thread of its own. To make the output fixed, only one thread runs at a time: sleeping students that are woken get their turn one by one, in the order in which they went to sleep, and all of them before the next event. Sleep only with `cond`; a program that waits in any other way prints `STUCK`.
