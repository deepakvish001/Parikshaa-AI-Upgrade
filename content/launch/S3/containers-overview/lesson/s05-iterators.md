An **iterator** is a position inside a container that can move to the next item. Every container offers one, so 1 loop style works for all of them.

**C++.** `v.begin()` points at the first item; `v.end()` points just **past** the last, so a loop runs while `it != v.end()`. `*it` reads the item and `++it` moves on. Usually range-for writes this loop for you:

- `for (int x : v)` copies each item into `x`: fine for numbers;
- `for (const auto& s : names)` reads without a copy: use it for strings;
- `for (auto& x : v) x *= 2;` changes the items in place.

`auto` lets the compiler work out the type.

**Java.** `for (int x : list)` is the **for-each** loop; it uses the list's `Iterator` (`hasNext`, `next`) behind the scenes, and works for arrays too.

**The trap: do not change the size of a container while looping over it.**

- **Java:** `list.add` or `list.remove` inside a for-each over that list usually throws a **ConcurrentModificationException** at the next step. The check is only "best effort": removing the second-to-last item quietly ends the loop and skips the last item, which is worse. `set(i, x)` is fine.
- **C++:** no exception, only **undefined behaviour**. A `push_back` that grows the block moves every item, so every iterator, pointer and reference into the old block is now invalid. `erase` breaks the iterators at and after the erased item. Range-for holds iterators, so it can crash, print rubbish, or seem to work.

The safe ways: the iterator's own tool (`it = v.erase(it)`, `it.remove()`), a 1-pass removal (`erase` + `remove_if`, or `removeIf`), or reading 1 list and writing a new one.

**Worked example 3: remove the even numbers.** From 3 8 5 12 7 10, both ways leave 3 5 7. The iterator loop is O(n²) in the worst case, because each `erase` shifts the tail; the 1-pass way is O(n).
