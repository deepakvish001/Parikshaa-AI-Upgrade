There are `n` relatives. Relative `i` stays **from day `a[i]` to day `b[i]`**, both included, and every stay is at least two days (`a[i] < b[i]`). Several may have the same stay. Days are numbered from `1`.

On every day a photographer comes, he photographs every relative staying that day. **Print the fewest days he must come so that every relative is photographed on at least 2 different days** of their stay.

Write the function `fewestPhotoDays(stays)` (in Python and C: `fewest_photo_days`). There can be `5 · 10^4` relatives, so trying sets of days is hopeless, and even a fast idea must not count the chosen days again for every relative.
