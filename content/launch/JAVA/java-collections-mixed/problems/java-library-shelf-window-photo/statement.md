A school library keeps the titles on one shelf in the order they were placed. Teachers want two things: a **window** that always shows the shelf as it is now, and **photos** that never change after they are taken.

**Write the class `Shelf`** with these methods:

- `void add(String title)` puts a book at the end. The same title may be there twice.
- `boolean remove(String title)` takes away the **first** book with that title. It returns `false` if there is none.
- `List<String> window()` returns a list that shows later changes of the shelf, but refuses every change made through it.
- `List<String> photo()` returns the titles as they are at this moment. It never changes, and it refuses every change.

A list refuses a change by throwing `UnsupportedOperationException`. The program calls `window()` **only once**, before any command.
