C++ and Java each have 2 kinds of set and map. The hash ones are this chapter. The sorted ones (`set` / `map` in C++, `TreeSet` / `TreeMap` in Java) keep the keys in a balanced search tree and come in the next chapter.

| Question | Hash: `unordered_map` / `HashMap` | Sorted: `map` / `TreeMap` |
|---|---|---|
| insert, find, erase | O(1) average, O(n) worst | O(log n), always |
| Smallest, largest, next key above x | no | yes |
| What the key needs | a hash and `==` (Java: `hashCode`, `equals`) | `<` (Java: `compareTo` or a `Comparator`) |
| Loop order | not defined | sorted |
| `pair` key in C++ | no built-in hash | works |

**Rule of thumb.** Only "is it there?" and "how many?" → hash. Anything about order (smallest, next bigger, keys between a and b) → sorted. Printing counts in order once at the end is fine with a hash map plus 1 sort of the keys, as in worked example 4.

> **Note:** O(log n) for n = 10^5 is about 17 steps, so a sorted map is rarely too slow. Pick it when order or a sure worst case matters.
