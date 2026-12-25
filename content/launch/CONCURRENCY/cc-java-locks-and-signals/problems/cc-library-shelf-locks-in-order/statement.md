A library has `s` shelves, numbered `0` to `s - 1`. Each shelf has its own `ReentrantLock`. A job needs some shelves, and it may run only while the thread holds the locks of **all** of them. Many librarians (threads) work at once.

**Write the class `Librarian`** with the constructor `Librarian(ReentrantLock[] shelves)` and two methods. In both, `ids` holds different shelf numbers in any order.

- `void work(int[] ids, Runnable job)` waits until it holds all the locks of `ids`, runs `job` once, and releases them.
- `boolean tryWork(int[] ids, Runnable job)` **never waits**. If some lock is held by another thread it returns `false` at once, and the job does not run. Otherwise it runs `job` once while holding the locks, releases them and returns `true`.

Two rules hold for both. Every lock taken must be released, also when the job throws (the exception goes on to the caller). And two jobs that share no shelf must be able to run **at the same time**.

The program around the class is written. It runs pairs of librarians together, keeps some shelves busy, and lets some jobs fail. If everybody stops moving, it prints `STUCK`.
