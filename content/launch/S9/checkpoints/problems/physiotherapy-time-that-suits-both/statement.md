A patient and a physiotherapist want to meet for one long session. Time is counted in minutes. The patient gives `n` free periods and the physiotherapist gives `m` free periods. A period `l r` means: free from minute `l` to minute `r`, so it lasts `r - l` minutes.

The periods of **one person** never overlap and never touch each other. They are written down in **no particular order**.

A **shared block** is a longest unbroken stretch of time in which both are free. A shared block is **useful** if it lasts at least `k` minutes.

**Find the number of useful shared blocks and the start of the earliest one.**

Write the function `sharedSlots(k, patient, physio)` (in Python and C: `shared_slots`) that returns these two numbers.
