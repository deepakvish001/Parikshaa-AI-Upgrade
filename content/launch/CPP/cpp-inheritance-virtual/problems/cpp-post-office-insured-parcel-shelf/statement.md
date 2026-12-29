Write the classes `Parcel` and `Insured` (a child of `Parcel`) so that removing any parcel with `delete` through a `Parcel*` cleans up fully.

- `Parcel(id)` adds `1` to the global `openParcels`. When destroyed it takes that `1` back and prints `close <id>`.
- `Insured(id, value)` also adds `value` to the global `coverTotal`. When destroyed it takes `value` back and prints `release <id> <value>`. Its `release` line comes before the `close` line.

`Parcel` must have a virtual destructor, or the program does not compile. The rest is written.
