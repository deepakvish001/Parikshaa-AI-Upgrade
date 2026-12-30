**Write a class `ParcelFilter` that tells a courier depot, without opening a slow file, that a parcel is surely not in it.**

The filter must not store the parcel numbers. It has only `places` marks, numbered `0` to `places - 1`, all off at the start. It also gets `hashes`, a list of functions. Each one takes a parcel number and returns one place; two of them may return the same place.

- `add(parcel)`: switch on the mark at the place each function gives. A mark that is on stays on.
- `maybe(parcel)`: return `False` (surely not in the file) if at least one of the parcel's places is off, and `True` (maybe in the file) if all of them are on.
- `marked()`: return how many of the marks are on.
- `rebuild(parcels)`: switch all marks off, then add every parcel of this list. The list may be empty.

When a parcel leaves the file, the program does not tell the filter, so the marks stay as they are. From time to time the program calls `rebuild` with the parcels still in the file.

The program opens the file only when `maybe` returns `True`. So the filter may cause a wasted read, but it must never hide a parcel that is there.

**In Java, C++ and JavaScript.**

- Java: `hashes` is a `List<Hash>`, and `hash.placeOf(parcel)` gives the place.
- C++: `hashes` is a `vector<Hash>`. In C++ and JavaScript each hash is a function: `hash(parcel)` gives the place.
- `rebuild` gets a `List<Integer>` in Java, a `vector<int>` in C++ and an array in JavaScript. `maybe` returns `true` or `false`.
