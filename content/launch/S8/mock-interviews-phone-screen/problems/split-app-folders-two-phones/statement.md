**Move exactly one folder other than folder `1` to a second phone, so that the data on the two phones differs as little as possible.** Print the folder and that difference. If several folders are equally good, take the smallest number.

- There are `n` folders that form a tree. Folder `1` is the top folder, and every other folder lies inside one parent folder.
- Folder `i` itself holds `size[i]` MB of files.
- Everything inside the moved folder, at any depth, moves with it.

Write the function `bestFolder(n, parent, size)` (in Python and C: `best_folder`) that returns the folder and the difference.
