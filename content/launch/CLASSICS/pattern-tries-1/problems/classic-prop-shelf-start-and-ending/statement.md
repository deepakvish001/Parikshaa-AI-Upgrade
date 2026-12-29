Build a class that finds the last label having a given start and a given ending. Box `i` (counting from `0`) has a label, a word of lowercase letters. Two boxes may carry the same label.

**For each call, return the largest index of a label that begins with `start` and ends with `ending`.** If there is no such label, return `-1`. The two parts may overlap inside a label: the label `aba` begins with `ab` and ends with `ba`.

Write the class `PropShelf`: the constructor takes the list of labels, and the method `latest(start, ending)` returns the index (in C: `shelf_build` and `shelf_latest`).
