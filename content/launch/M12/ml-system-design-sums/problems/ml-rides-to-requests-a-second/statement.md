A cab app has several services: the fare model, the ETA model, search and so on. Before anyone buys machines, the team wants three numbers.

`users` people open the app every day. Service $i$ gets `calls[i]` requests from each of them in a day, and writes `size[i]` bytes for every request. A day's data is kept for `keep[i]` days and then deleted, so with `keep[i] = 0` nothing is stored.

The requests are not even over the day. `shape` has one row a service and 24 columns, one an hour: the requests of service $i$ are split over the hours in proportion to row $i$. The rows do **not** add up to 1. A row with only zeros means the service is used evenly all day.

$$\text{load}_h = \frac{1}{3600} \sum_i \text{users} \cdot \text{calls}_i \cdot \frac{\text{shape}_{i,h}}{\sum_j \text{shape}_{i,j}}$$

**Write `daily_load(users, copies, days, calls, size, keep, shape)`.** Return three numbers:

1. the average requests per second of the whole app over the day;
2. the requests per second of the whole app in its busiest hour, the largest $\text{load}_h$;
3. the gigabytes on disk when the app has run for exactly `days` full days. Every byte is stored `copies` times, and a gigabyte is $10^9$ bytes. A service holds the data of its last `keep[i]` days, or of all days if the app is younger than that.

Do not change the inputs.
