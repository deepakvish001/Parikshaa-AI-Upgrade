Meera copies holiday photos from her phone to her laptop. Copying runs only while **both** devices are online. Each device has a log of its online windows: a window `s e` means online from minute `s` up to minute `e`, so it lasts `e - s` minutes.

A **shared stretch** is a longest period in which both are online. At the start of **every** shared stretch, the first `setup` minutes are spent connecting and copy nothing. After that, copying runs until the stretch ends. What was already copied is kept, so the next stretch continues from there. A stretch of `setup` minutes or less copies nothing.

The copy needs `need` minutes of real copying. **Find the earliest minute at which it is complete, or `-1` if the logs end first.**

Write the function `finishMinute(a, b, setup, need)` (in Python and C: `finish_minute`), where `a` holds the laptop's windows and `b` the phone's.
