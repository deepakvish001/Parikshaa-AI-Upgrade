**Write the class `UnitOfWork`**, which collects the changes to the pages of a school handbook and writes each page to the database at most once, in an order that never breaks a link.

The class `Page` is given: `id`, `parent` (the id of the page it hangs under, or `-`) and `title`, which may change. The program has one object for each id. The interface `Database` has `insert(page)`, `update(page)` and `remove(page)`; the program hands one in.

`UnitOfWork(database)` starts empty. A page is waiting as new, as changed, as removed, or not at all.

- `registerNew(page)`: a page that is not waiting is now new; returns true. A waiting page: returns false, nothing changes.
- `registerChanged(page)`: a page that is not waiting is now changed. A new or changed page stays what it is. Both return true. A removed page: returns false.
- `registerRemoved(page)`: a **new** page is simply no longer waiting, because the database never saw it. A changed page or one that is not waiting is now removed. All return true. A page that is already removed: returns false.
- `rollback()`: no page is waiting any more, nothing is written.
- `commit()`: writes everything, returns the number of writes, and then no page is waiting.

**Nothing reaches the database before `commit()`**, and each write shows the title of that moment.

**The order of `commit()`:**

1. Inserts. Go through the new pages in the order in which they became new. Before a page is written, its parent is written, if that is a new page not written yet; the same holds for the parent's parent.
2. Updates, in the order in which the pages became changed.
3. Removals. Go through the removed pages in the order in which they became removed. Before a page is removed, the removed pages directly under it are removed, in that same order; the same holds for the pages under those.

In Python the methods are `register_new`, `register_changed` and `register_removed`.
