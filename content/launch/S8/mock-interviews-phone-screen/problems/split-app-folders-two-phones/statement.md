A phone's files are kept in `n` folders that form a tree. Folder `1` is the top folder, and every other folder lies inside one parent folder. Folder `i` itself holds `size[i]` MB of files.

The owner moves **exactly one folder other than folder 1** to a second phone. Everything inside it, at any depth, moves with it.

**Choose the folder so that the data on the two phones differs as little as possible.** Print the folder and that difference. If several folders are equally good, take the smallest number.

Write the function `bestFolder(n, parent, size)` (in Python and C: `best_folder`) that returns the folder and the difference.
