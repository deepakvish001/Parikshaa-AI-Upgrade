**`vector` (C++) and `ArrayList` (Java): a growable array.** Inside, both keep 1 block of memory with the items side by side. 2 numbers describe it: the **size** (items stored) and the **capacity** (slots in the block). `v[i]` is O(1), because the address is just "start + i".

**How it grows.** When `push_back` finds the block full, it gets a bigger block, copies every item across, frees the old one, and then writes the new item. That push costs O(n). But the block grows by a factor, not by 1 slot. With doubling, the capacity goes 1, 2, 4, 8, 16, and copies happen only when the size reaches a power of 2. For n pushes the copies add up to 1 + 2 + 4 + … , less than 2n. So n pushes cost O(n) in total: **amortised O(1)** per push. A single push can still be slow; the average is what is O(1).

The factor depends on the library: GCC's `vector` doubles, some libraries grow by about 1.5 times, and Java's `ArrayList` grows by about 1.5 times. Any fixed factor above 1 gives amortised O(1). The dry run uses our own mini array with exact doubling, so every step is certain.

**`reserve`.** If you know the final size, call `v.reserve(n)` (Java: `new ArrayList<>(n)`). No regrowth happens up to n items. It does **not** change the size: after `reserve(5)`, the size is still 0.

**The middle is O(n).** `insert` or `erase` at position i shifts every item after i by 1 slot. At the front that is all n items.

**`array<T, N>` (C++) and `int[]` (Java)** have a fixed size and no push. They are the lightest choice when the size is known. In Java, `int[]` holds plain values that start at 0; `Integer[]` holds references that start as `null`, and unboxing a `null` throws a NullPointerException.

**`deque` (C++): both ends.** `push_front`, `push_back`, `pop_front` and `pop_back` are O(1), and `d[i]` is O(1) too. Inside it is a set of fixed-size blocks, so indexing is a little slower than in a `vector`.

**`ArrayDeque` (Java): both ends.** `addFirst`, `addLast`, `pollFirst` and `pollLast` are amortised O(1) on a circular array that grows when full. It has no `get(i)` and refuses `null`. Prefer it over the old `Stack` (synchronised, slower) and over `LinkedList` (1 node object per item, `get(i)` in O(n)).

| Container | `[i]` | Back: add / remove | Front: add / remove | Middle: insert / erase |
|---|---|---|---|---|
| `vector` (C++), `ArrayList` (Java) | O(1) | amortised O(1) | O(n) | O(n) |
| `deque` (C++) | O(1) | O(1) | O(1) | O(n) |
| `ArrayDeque` (Java) | not offered | amortised O(1) | amortised O(1) | not offered |
| `array<T, N>` (C++), `int[]` (Java) | O(1) | fixed size | fixed size | fixed size |

**Worked example 1: a list of marks.** 4 marks are appended after a `reserve`, 99 goes in at index 1 (3 items shift), index 0 is erased (every item shifts), and the last is removed in O(1). The 3 marks left go into a fixed array and are added up.
