**Write a class `PdfShelf` that keeps school report PDFs in memory, never uses more than `budget` bytes, and lets the least recently used go first.**

The program makes one `PdfShelf(budget)`. A PDF has a name, a size in bytes and a copy (a short text that stands for its content).

- `get(name)` returns the copy kept under this name, or `None`. A `get` that finds the PDF counts as a **use** of it. A `get` that finds nothing changes nothing.
- `put(name, size, copy)` keeps the PDF and counts as a use of it. It returns the list of names it had to **evict**, in the order they went. It works in this order:
  1. If the name is already there, its old copy is removed and its bytes are free again. This is not an eviction; the name is not in the list.
  2. If `size` is larger than the whole `budget`, the new PDF is not kept, nobody is evicted, and the answer is `[]`. The old copy stays removed, because it is out of date.
  3. Otherwise PDFs are evicted, always the one whose last use is the oldest, until the new one fits. Stop as soon as it fits. Then the new one is kept.
- `used()` returns the sum of the sizes kept now. It is not a use of any PDF.

A shelf that is filled to exactly `budget` bytes is fine.

**In Java, C++ and JavaScript.**

- For `None`, `get` returns `null` in Java and JavaScript, and `nullopt` in C++ (type `optional<string>`).
- `put` returns a `List<String>` in Java, a `vector<string>` in C++ and an array in JavaScript; `[]` is an empty one.
- Bytes are a `long` in Java and a `long long` in C++.
