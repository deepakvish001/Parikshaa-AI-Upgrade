A post office keeps parcels on a shelf. The program holds every parcel as a `Parcel*`, also the insured ones, and removes one with `delete`.

**Write the classes `Parcel` and `Insured`** (a child of `Parcel`):

- `Parcel(id)` adds `1` to the global `openParcels`. When it is destroyed it takes that `1` back and prints `close <id>`.
- `Insured(id, value)` also adds `value` to the global `coverTotal`. When it is destroyed it takes `value` back and prints `release <id> <value>`. Its `release` line comes before the `close` line.

`Parcel` must have a virtual destructor, or the program does not compile. The rest is written for you.
