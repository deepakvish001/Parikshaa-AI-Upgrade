A library notes the late fine of each book against its **book code**. New books have positive codes, old reference books have negative codes. The librarian changes, reads and strikes off fines all day.

**Build the class `FineBook` that keeps one fine for each code.** Build the store yourself instead of using a ready-made map.

- `put(code, fine)` saves the fine of `code`. It returns the fine saved before, or `-1` if there was none.
- `get(code)` returns the saved fine, or `-1`.
- `remove(code)` strikes off the entry and returns its fine, or `-1` if there was none.

The constructor takes nothing. The program reads the operations, calls your class and prints what each call returns.

In C the functions are `book_put`, `book_get`, `book_remove`.
