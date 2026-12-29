Simulate loading a truck from `q` chutes, numbered `1` to `q`, taking the highest priority parcel that is ready. Each chute holds a line of parcels with priorities, and only its **front** parcel can be taken.

Time goes in minutes `1, 2, 3, ...`. In one minute the loader takes at most one parcel. After a take, that chute must rest for `c` full minutes: a parcel taken at minute `t` means the next one from the same chute can be taken at minute `t + c + 1` or later.

Each minute, among the chutes that are not resting and not empty, take the front parcel with the **highest priority**. If two fronts are equal, take from the chute with the smaller number. If no chute is ready, wait.

**Find the minute at which the last parcel is taken, and the chute number of every take, in order.**

Write the function `loadingOrder(chutes, c)` (in Python and C: `loading_order`).
