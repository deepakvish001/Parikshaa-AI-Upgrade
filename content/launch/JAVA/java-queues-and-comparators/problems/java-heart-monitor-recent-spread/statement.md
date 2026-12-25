A hospital monitor records readings. Each has a second `t` and a value `v`. Seconds never go back, but several readings may share one second.

After every reading the screen shows the **spread**: the highest value minus the lowest value among the readings of the last `w` seconds, that is, those with second from `t - w + 1` to `t`. Only readings that have arrived count.

**Write the class `Monitor`.** `new Monitor(w)` starts empty. `long add(int t, int v)` stores a reading and returns the spread.
