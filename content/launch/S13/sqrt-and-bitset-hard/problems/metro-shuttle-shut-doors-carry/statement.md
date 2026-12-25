A metro shuttle runs from the depot past `n` platforms, in the order `1` to `n`. It may leave the depot at any whole minute from `0` to `d`.

There are two tracks into each platform. For platform `i`, the ride from the place before it takes `a_i` minutes on the first track and `b_i` minutes on the second. The driver picks one of the two for each platform.

Each platform has glass doors of one of `p` kinds. A kind is a string of `O` (open) and `X` (shut), one character a minute, that starts at minute `0` and repeats forever. So at minute `x`, a kind of length `len` shows character number `x mod len`, counted from `0`.

The shuttle must open its doors at every platform. If the platform doors are open in the minute it arrives, that is done at once. If they are shut, it waits until the first minute in which they are open. Either way it leaves again in that same minute. It never waits longer than it must.

**Count the different minutes, from `0` to `T`, in which the shuttle can open its doors at platform `n`.** Two plans that give the same minute count once.

Write the function `doorMinutes(d, T, kinds, stops)` (in Python and C: `door_minutes`) that returns this number.
