**Make the class `FileSaver` small**: two options with defaults, and a free name when an old file must stay.

The saver in the starter has ten options. The callers have only ever used two of them, the folder and whether an old file may be replaced. The other eight always have the same value and change nothing. Today a saver that may not replace a file refuses to save. From now on it must look for a free name.

The interface `Drive` is given: `has(path)` tells whether there is a file at `path`, and `write(path, text)` writes one, over the old one if there is one.

A saver is made in three ways:

- `FileSaver(drive)`: folder `docs`, old files are replaced
- `FileSaver(drive, folder)`: old files are replaced
- `FileSaver(drive, folder, replace)`: `replace` is true or false

It has one method, `save(name, text)`. It writes `text` with exactly one `write` and returns the path it used:

- The path is `folder/name`.
- When `replace` is false and the drive has a file there, the saver tries `folder/name-2`, then `folder/name-3` and so on, and takes the first path that is free.

Many savers use the same drive, and the program also puts and deletes files on its own. So only the drive knows which paths are free at this moment. The options of one saver never change another saver.
