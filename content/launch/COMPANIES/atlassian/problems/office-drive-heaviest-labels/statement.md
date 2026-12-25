An office keeps its files on a shared drive. Each file has a `size` and exactly one label. A label is nested like a folder path: 1 to 3 parts joined by `/`, for example `photos/trip/goa`.

- The full size of a file counts under **every prefix** of its label. A prefix is made of whole parts from the start.
- A file labelled `photos/trip/goa` counts under `photos`, under `photos/trip` and under `photos/trip/goa`.
- `photo` is not a prefix of `photos`, and `trip` alone is not a prefix of `photos/trip`.

**Report the total size of all files, each file once, and then the `k` labels that hold the most size.** Every prefix is a label of this list. A label with a larger size comes first. With equal size, the label with **fewer** files comes first. If both are equal, the label that is first in alphabetical order comes first: `/` comes before every letter, so `a` is before `a/b`, and `a/b` is before `ab`.

Write the function `heaviestLabels(n, k, sizes, labels)` (in Python and C: `heaviest_labels`).
