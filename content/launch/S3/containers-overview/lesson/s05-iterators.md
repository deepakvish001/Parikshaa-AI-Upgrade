An **iterator** is a position inside a container that can move to the next item. Every container offers one, so 1 loop style works for all of them.

**C++.** `v.begin()` points at the first item; `v.end()` points just **past** the last one, so a loop runs while `it != v.end()`. `*it` reads the item and `++it` moves on. Most of the time you let the language write this loop for you:

- `for (int x : v)` copies each item into `x`: fine for numbers;
- `for (const auto& s : names)` reads each item without a copy: use it for strings and big objects;
- `for (auto& x : v) x *= 2;` changes the items in place.

`auto` asks the compiler to work out the type, which saves writing `vector<pair<int, int>>::iterator`.

**Java.** `for (int x : list)` is the **for-each** loop; it uses the list's `Iterator` (`hasNext`, `next`) behind the scenes. It works for every `Collection`, and for arrays too.

**The trap: do not change the size of a container while for-each-ing over it.**

- **Java:** calling `list.add` or `list.remove` inside a for-each over that same list usually throws a **ConcurrentModificationException** at the next step. The check is "best effort": removing the second-to-last item, for example, quietly ends the loop early and skips the last item, which is worse. Changing a value with `set(i, x)` is fine.
- **C++:** there is no exception, only **undefined behaviour**. A `push_back` that grows the block moves every item, so every iterator, pointer and reference into the old block now points at freed memory. `erase` breaks the iterators at and after the erased item. Range-for holds iterators, so `push_back` into the vector you loop over can crash, or print rubbish, or seem to work.

The safe ways: use the iterator's own tool (`it = v.erase(it)` in C++, `it.remove()` in Java), remove in 1 pass (`erase` + `remove_if`, or `removeIf`), or read 1 list and write a new one.

**Worked example 3: remove the even numbers.** From 3 8 5 12 7 10, both ways leave 3 5 7. The iterator loop is O(n²) in the worst case, because each `erase` shifts the tail; the 1-pass way is O(n).
