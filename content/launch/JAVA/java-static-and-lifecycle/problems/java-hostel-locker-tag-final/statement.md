Write the class `LockerTag` with `final` fields. A printed tag **never changes**; correcting a code makes a **new** tag.

- `LockerTag(String owner, int[] codes)`.
- `String owner()`, `int size()` (number of codes), `int code(int i)` (position `i` from `0`).
- `LockerTag withCode(int i, int value)`: a new tag with the same owner and codes, except position `i` holds `value`.

The program reuses its arrays: after making a tag it may overwrite the same array. It runs `q` commands; tags are numbered `1, 2, 3, …` as made:
- `make NAME k c1 … ck` makes a tag with `k` codes;
- `fix T i v` makes `withCode(i, v)` from tag `T`;
- `show T` prints tag `T`'s owner and codes.

`make` and `fix` print the new tag's number.
