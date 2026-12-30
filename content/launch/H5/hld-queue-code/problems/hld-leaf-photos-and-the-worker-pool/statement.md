**Write a class `LeafDesk` that hands out farmers' photos of sick leaves by urgency and age, and changes the number of workers with the backlog.**

The program makes one `LeafDesk(step, per, low, high, rest)`. The pool starts with `low` workers, all idle. A worker holds one photo at a time and is then busy. `now` is in seconds and never goes back.

- `add(now, name, urgency)`: a photo arrives at `now` and waits. Names are never repeated.
- `done(now, name)`: the worker holding this photo has finished. The photo is gone; the worker is idle.
- `crash(now, name)`: the worker holding this photo died. The pool has one worker less at once, even below `low`. The photo waits again, with its **first** arrival time and its old place among ties.
- `tick(now)`: do the 3 steps below and return the pair `(size, names)`: the pool's size after step 3, and the list of names handed out in step 2, in order.

The other methods return nothing and hand out nothing.

**Step 1, grow.** Let `waiting` be the number of waiting photos and `want = ceil(waiting / per)`, but at least `low` and at most `high`. If `want` is above the pool's size, the size becomes `want`; the new workers are idle at once, and `now` is the time of the last growth.

**Step 2, hand out.** While a worker is idle and a photo waits, give out the photo with the highest score

`urgency + floor((now - arrival) / step)`

On a tie, the photo that was added first.

**Step 3, shrink.** If the size is above `want` from step 1, and at least `rest` seconds have passed since the last growth, remove idle workers until the size is `want` or nobody is idle. A busy worker is never removed.

**In Java, C++ and JavaScript.**

- Java and C++: `tick` returns a `Tick` with `size` and `names`.
- JavaScript: `tick` returns `{ size, names }`.
