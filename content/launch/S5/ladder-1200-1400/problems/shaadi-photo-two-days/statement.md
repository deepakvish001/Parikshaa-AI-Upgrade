The Rathore family of Jaipur is holding a long wedding, and relatives come and go for weeks. Relative `i` stays **from day `a[i]` to day `b[i]`**, both days included, and every relative stays at least two days (`a[i] < b[i]`).

The family has hired Imran bhai, a photographer. On every day he comes, he photographs every relative who is staying that day. Dadi has one wish: **every relative must be photographed on at least 2 different days** of their stay, so that the album has a choice.

Imran bhai charges by the day. **Print the fewest days he must come so that every relative is photographed on at least 2 days.**

Several relatives may have the same stay. Days are numbered from `1`.

Write the function `fewestPhotoDays(stays)` (in Python and C: `fewest_photo_days`). There can be `5 · 10^4` relatives, so trying sets of days is hopeless, and even a fast idea must not count the chosen days again for every relative.
