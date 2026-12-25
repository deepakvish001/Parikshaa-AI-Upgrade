Every locker in a hostel gets a tag with the owner's name and a list of item codes. A printed tag **never changes**. When one code has to be corrected, a **new** tag is printed and the old one stays as it was.

**Write the class `LockerTag`** with `final` fields and:

- `LockerTag(String owner, int[] codes)`;
- `String owner()`, `int size()` (the number of codes) and `int code(int i)` (the code at position `i`, counting from `0`);
- `LockerTag withCode(int i, int value)`: returns a new tag with the same owner and codes, except that position `i` holds `value`.

The program around the class is written for you. It reuses its arrays: after making a tag, it may overwrite the same array for the next one. It runs `q` commands, and tags are numbered `1, 2, 3, …` in the order they are made:

- `make NAME k c1 … ck` makes a tag with `k` codes;
- `fix T i v` makes a new tag `withCode(i, v)` from tag `T`;
- `show T` prints the owner and all codes of tag `T`.

`make` and `fix` print the number of the new tag.
