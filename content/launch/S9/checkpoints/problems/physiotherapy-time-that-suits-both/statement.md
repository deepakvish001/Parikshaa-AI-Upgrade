**Find the number of useful shared blocks and the start of the earliest one.**

- A patient gives `n` free periods and a physiotherapist gives `m`. A period `l r` means free from minute `l` to minute `r`, so it lasts `r - l` minutes.
- The periods of **one person** never overlap and never touch. They come in **no particular order**.
- A **shared block** is a longest unbroken stretch of time in which both are free.
- It is **useful** if it lasts at least `k` minutes.

Write the function `sharedSlots(k, patient, physio)` (in Python and C: `shared_slots`) that returns these two numbers.
