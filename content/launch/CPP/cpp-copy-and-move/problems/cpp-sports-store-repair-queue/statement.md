A sports store repairs bats and nets, first come, first served. The program keeps one queue for bats and one for nets and counts every copy and move of a kit item.

The types `Bat` and `Net` are written for you. Both can be default-made, copied and moved, and both keep an `id`. A copy may **throw**. Moving a `Bat` cannot throw (it is `noexcept`); the moves of `Net` are not marked so.

**Write the class template `LoanQueue<T>`:**
- `LoanQueue()` is empty, with capacity `0`. The destructor frees everything.
- `void add(const T& x)` puts a copy of `x` at the back; `void add(T&& x)` moves `x` to the back. `x` may be the queue's own `front()`.
- `void take(T& out)` removes the front item and **moves** it into `out`. It is called only when the queue is not empty.
- `const T& front() const`, `int size() const`, `int capacity() const`.
- **Growth.** When `add` finds `size == capacity`, the new capacity is `1` if it was `0`, else double. Every item already there goes to the new storage once: moved if moving `T` cannot throw, else copied.
- Apart from that, `add` copies or moves the new item exactly once, and `take` moves exactly once. Nothing else copies or moves an item.
- If a copy throws during `add`, the queue stays **as it was**: same items, same capacity.
