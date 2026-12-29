**Write the class `LazyPicture`**, which stands in for a picture and loads its file only when somebody looks at it.

Two interfaces are given:

- `Picture` has `name()`, `show()` and `isReady()`. An album knows only this interface.
- `Loader` has `load(name)`. It reads the file from the disk, which is slow, and returns its size in KB, a whole number. The size may be `0`.

`LazyPicture(name, loader)` is a `Picture`:

- `name()` returns the name. It never loads the file.
- `show()` returns the text `name size`, with one space between, for example `goa 40`. The first `show()` loads the file. Every later one uses the size of that first load, even if the file on the disk has changed.
- `isReady()` returns true when this picture has loaded its file, otherwise false. It never loads the file.

Each picture loads for itself: two pictures with the same name load the file once each. A file of size `0` is also loaded only once.

The program around your class writes down every call of `load`. It also has a second kind of `Picture`, `PlainPicture`, in the same album.

In Python the method is `is_ready`.
