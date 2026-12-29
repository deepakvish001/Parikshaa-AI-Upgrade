Estimate an app's average requests per second, peak-hour requests per second and disk space.

**Write `daily_load(users, copies, days, calls, size, keep, shape)`.**

- `users` people open the app every day.
- Service $i$ gets `calls[i]` requests from each of them per day, and writes `size[i]` bytes per request.
- Its data of one day is kept for `keep[i]` days; with `keep[i] = 0` nothing is stored.
- `shape` has one row per service and 24 columns, one per hour. Service $i$'s requests split over the hours in proportion to row $i$. Rows do **not** add up to 1. A row of all zeros means even use all day.

$$\text{load}_h = \frac{1}{3600} \sum_i \text{users} \cdot \text{calls}_i \cdot \frac{\text{shape}_{i,h}}{\sum_j \text{shape}_{i,j}}$$

**Return three numbers:**

1. average requests per second of the whole app over the day;
2. requests per second in its busiest hour, the largest $\text{load}_h$;
3. gigabytes on disk after exactly `days` full days. Every byte is stored `copies` times, and a gigabyte is $10^9$ bytes. A service holds the data of its last `keep[i]` days, or of all days if the app is younger.

Do not change the inputs.
