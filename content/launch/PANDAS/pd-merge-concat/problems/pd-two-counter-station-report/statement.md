A goods station books parcels at two counters, **North** and **South**. You get one DataFrame for each, `north` and `south`, with columns `id`, `src`, `dst`, `weight`. Both counters number their bookings on their own, so the same `id` can appear in both.

`stations` is the station register with columns `code`, `zone`. When a station moved to another zone, the clerk **added a new row** at the end. For every code, only its **last** row is true.

A booking is **rejected** if its `src` or its `dst` is not in the register.

**Write `zone_report(north, south, stations)`** that returns two DataFrames:

- `rejected`: columns `counter`, `id`, where `counter` is `N` or `S`. First the rejected bookings of `north`, then those of `south`, each in the order of its table.
- `report`: columns `zone_src`, `zone_dst`, `bookings`, `weight`: for every pair of zones (zone of `src`, zone of `dst`) with at least one accepted booking, the number of bookings and their total weight. Order by `zone_src`, then `zone_dst`.
