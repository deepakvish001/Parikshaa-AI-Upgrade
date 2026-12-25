An office keeps its files on a shared drive. The drive writes a log, one record for each save, in time order. A record has a file `id`, its new `size`, and its labels.

- A later record with the same `id` **replaces** the earlier one: the old size and the old labels are gone.
- A record with `size` equal to `0` means the file is **deleted**. It has no labels. The same `id` may be saved again later.
- A file may have 0 to 3 different labels. Its full size counts under **each** of its labels.

**Report the total size of the files now on the drive, each file once, and then the `k` labels that hold the most size.** A label with a larger size comes first. With equal size, the label with **fewer** files comes first. If both are equal, the label that is first in alphabetical order comes first. A label with no file now is not listed.

Write the function `heaviestLabels(n, k, ids, sizes, labels)` (in Python and C: `heaviest_labels`).
