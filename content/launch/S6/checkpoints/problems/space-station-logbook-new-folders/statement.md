The computer of a space station starts with no folders. It receives `n` folder paths, one after another. A path is a list of names joined by `/`, such as `lab/bio/seeds`. To open a path, every folder on it must exist, so the computer **creates each missing folder**.

Two folders are the same only if their whole path from the start is the same: `lab/bio` and `dock/bio` are two different folders named `bio`.

**For each path, find how many folders the computer creates for it.**

Write the function `newFolders(paths)` (in Python and C: `new_folders`) that returns one number for each path, in order.
