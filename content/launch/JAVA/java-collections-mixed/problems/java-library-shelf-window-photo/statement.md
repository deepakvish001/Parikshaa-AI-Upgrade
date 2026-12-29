Write the class `Shelf` of book titles in the order placed, offering a **window** that always shows the shelf as it is now and **photos** that never change.

- `void add(String title)`: put a book at the end. The same title may be there twice.
- `boolean remove(String title)`: take away the **first** book with that title. `false` if none.
- `List<String> window()`: a list that shows later changes of the shelf but refuses every change made through it.
- `List<String> photo()`: the titles as they are at this moment. It never changes, and refuses every change.

A list refuses a change by throwing `UnsupportedOperationException`. The program calls `window()` **only once**, before any command.
