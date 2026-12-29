Design folders and bills where the total of any folder is available without walking through it.

A **folder** holds folders and bills; a **bill** holds only an amount. A path such as `/2030/may/b7` lists the names from the root folder `/`.

- `save(path, amount)`: store a bill at `path` and create any missing folders. If a bill is already there, replace its amount. Return `1`. Return `0` and change nothing if `path` is a folder, or if some name before the last one is a bill.
- `total(path)`: the amount of the bill at `path`, or the sum of all bills anywhere inside the folder `path`; `0` if nothing is there.
- `move(src, dst)`: move the bill or folder `src`, with everything inside, so that its path becomes `dst`. Return `1`. Return `0` and change nothing unless `src` exists, nothing is at `dst`, the parent of `dst` is an existing folder, and `dst` is not inside `src`.

Folders stay even when they become empty.

**Write the class `BillFolders`** with the constructor `BillFolders()` and these three methods. `total` must not walk through the folder's contents. In C the constructor is `folders_new`.
