**Write the generator function `donationTin(goal)`**, a donation tin with a goal in rupees. The program talks to it only through `next(value)`:

- The first `next` starts the tin. It yields the total, `0`. A value passed in this first call means nothing.
- Each later `next(x)` with `x > 0` adds a donation of `x` rupees. With `x = 0` it takes back the latest donation that is still in the tin; if there is none, nothing changes.
- While the total is below `goal`, the generator yields the new total.
- As soon as the total is `goal` or more, the generator **returns** the number of donations that are still in the tin.
