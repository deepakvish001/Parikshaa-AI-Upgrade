A post office window keeps parcels waiting. Every parcel has a class (`1`, `2` or `3`), a weight in grams and an arrival stamp. The **next parcel** is chosen like this:

1. the smaller class goes first;
2. in the same class, the lighter parcel goes first;
3. same class and same weight: the smaller arrival stamp goes first.

**Write the comparator `ServeAfter`** for `priority_queue<Parcel, vector<Parcel>, ServeAfter>`. `Parcel` has the `int` members `id`, `cls`, `grams` and `stamp`; no two waiting parcels share a `stamp`.

The program is written for you. `A` adds a parcel, `S` serves the next one, and `R` sends the next one back to the line: it gets a new, largest stamp.
