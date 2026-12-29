Combine the parcel bookings of two counters, list the rejected ones and total the rest by zone pair.

- `north` and `south` are DataFrames with columns `id`, `src`, `dst`, `weight`. Each counter numbers on its own, so the same `id` can appear in both.
- `stations` is the station register with columns `code`, `zone`. A station that moved zone got **a new row** at the end. For every code, only its **last** row is true.

A booking is **rejected** if its `src` or its `dst` is not in the register.

**Write `zone_report(north, south, stations)`** that **returns two DataFrames**:

- `rejected`: columns `counter`, `id`, where `counter` is `N` or `S`. First the rejected bookings of `north`, then those of `south`, each in the order of its table.
- `report`: columns `zone_src`, `zone_dst`, `bookings`, `weight`: for every pair of zones (zone of `src`, zone of `dst`) with at least one accepted booking, the number of bookings and their total weight. Order by `zone_src`, then `zone_dst`.
