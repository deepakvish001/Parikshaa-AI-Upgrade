**Write the class `ReturnBox`**, a box of at most `cap` books that gives them out in the order they came in, shared by reader and librarian threads. Do not use any queue of `java.util.concurrent`.

- `ReturnBox(int cap)` makes an empty open box.
- `boolean put(int book) throws InterruptedException` waits while the box is full. If the box is closed, also while waiting, it returns `false` and the book is not stored. Otherwise it stores the book and returns `true`.
- `int take() throws InterruptedException` waits while the box is empty and open. It returns the oldest book. If the box is closed and empty it returns `-1`.
- `void close()` closes the box and wakes everyone who waits. Books already inside can still be taken.
- `int size()` returns the number of books in the box.

A waiting thread must really wait (no busy loop). The program around the class is written: every command runs on a new thread, and if a thread that should finish does not, it prints `STUCK`.
