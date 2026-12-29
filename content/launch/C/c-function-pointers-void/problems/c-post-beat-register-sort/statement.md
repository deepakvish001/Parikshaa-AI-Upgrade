Write comparators that sort parcels and town names ignoring case, and find a town's position.

There are `n` parcels, each `struct Parcel { char town[12]; int priority; int id; }`, and `m` beat towns. Capital and small letters do not matter anywhere: `Pune` and `pUNE` are one town. The program never moves the parcels or the names; it sorts **arrays of pointers**: `struct Parcel *view[]` and `const char *beat[]`.

**Write these four functions.**
- `int cmpText(const char *a, const char *b)`: compares two words like `strcmp`, but ignores case.
- `int cmpBeat(const void *a, const void *b)`: for `qsort` on `beat`; order of `cmpText`.
- `int cmpParcel(const void *a, const void *b)`: for `qsort` on `view`; by town (`cmpText`), then **higher priority first**, then smaller `id`.
- `int beatOf(const char **beat, int m, const char *town)`: the position (from 0) of the town in the sorted `beat`, or `-1`.

`main` sorts both arrays, counts the parcels of every beat town and answers the questions.
