**Take the log cleaner apart into choosing, removing and reporting**, so that a dry run is the same work with another remover.

The starter's `LogCleaner.run` does everything in one loop. It ignores `keep`, takes the files in the wrong order and has no dry run.

Given are `LogFile` (`name`, `kb`, `age` in days) and the interface `Remover`. Its method `remove(file)` returns `true` when the file is gone and `false` when it could not be removed.

- `LogChooser(days, keep)` has `choose(files)`. It returns a new list of the files to remove, **oldest first, equal ages by name in alphabetical order**. A file is chosen when its `age` is at least `days`. But the last `keep` files of the whole list in that order (the youngest) are never chosen, whatever their age. The list that was handed in stays as it was.
- `DryRemover()` is a `Remover` that touches nothing and always returns `true`.
- `LogCleaner(chooser)` has `run(files, remover)`. It gives each chosen file to the remover once, in the chosen order, and returns a `CleanReport` about this run only. A file that cannot be removed does not stop the rest.
- `CleanReport` has `text()`, like `removed 2 freed 130 failed a b`: how many files were removed, the sum of their `kb`, and the names that failed, in the order tried, or `-`. How the report is made and filled is up to you.

`run` never asks whether this is a dry run. The program's `DiskRemover` writes down every call, and the same cleaner serves dry and real runs. A dry run knows nothing of locked files.
