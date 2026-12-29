Find the shortest stretch in which at least `k` different apps appear twice or more.

There are `n` notifications in the order they arrived, and notification `i` came from app number `apps[i]`. An app is **noisy** inside a stretch of notifications in a row if it sent **at least 2** of the notifications in that stretch.

**Find the shortest stretch that has at least `k` different noisy apps.** Return where it starts (counting from 1) and how long it is. If several shortest stretches exist, take the one that starts first. If no stretch has `k` noisy apps, return `0 0`.

Write the function `noisyStretch(apps, k)` (in Python and C: `noisy_stretch`) that returns the start and the length.
