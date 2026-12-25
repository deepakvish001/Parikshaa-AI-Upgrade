On the set of a film shot during the Dussehra mela, the prop man keeps his boxes on a long shelf. Box `i` (counting from `0`) has a label, a word of lowercase letters. Two boxes may carry the same label.

The director never remembers a full label. She shouts only how it **starts** and how it **ends**, and wants the box that was put on the shelf last among those that fit, that is, the one with the **largest index**.

**Build a class that keeps the labels. For each call, it returns the largest index of a label that begins with `start` and ends with `ending`.** If there is no such label, it returns `-1`. The two parts may overlap inside a label: the label `aba` begins with `ab` and ends with `ba`.

Write the class `PropShelf`: the constructor takes the list of labels, and the method `latest(start, ending)` returns the index (in C: `shelf_build` and `shelf_latest`).
