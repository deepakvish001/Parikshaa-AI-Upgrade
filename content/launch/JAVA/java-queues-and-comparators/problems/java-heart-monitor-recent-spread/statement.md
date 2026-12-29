Write the class `Monitor`, which after every reading returns the **spread**: highest value minus lowest among the readings of the last `w` seconds.

Each reading has a second `t` and a value `v`. Seconds never go back, but several readings may share one second. The last `w` seconds are those from `t - w + 1` to `t`; only readings that have arrived count.

`new Monitor(w)` starts empty. `long add(int t, int v)` stores a reading and returns the spread.
