The hostel study room has an automatic light. It switches **on** when a student enters while it is off. After the room becomes empty it stays on for `k` more minutes and then switches off. If someone enters within those `k` minutes, also at the very last one, it simply stays on.

Tonight there are `n` visits. Visit `i` is in the room from minute `s[i]` to minute `e[i]`. A visit that starts at the same minute as another one ends does not leave the room empty.

The warden knows the bulb can bear only `m` switch-ons a night. **Find the smallest whole number `k ≥ 0` so that the light is switched on at most `m` times.**

Write the function `smallestWait(n, m, s, e)` (in Python and C: `smallest_wait`).
