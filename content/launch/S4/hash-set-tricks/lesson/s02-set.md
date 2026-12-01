A set stores each key once and answers 1 question: **is x in it?** In C++ that is `unordered_set<int>` with `s.count(x)`. In Java it is `HashSet<Integer>` with `s.contains(x)`. Both take O(1) on average.

Inserting also tells you something. In C++, `s.insert(x).second` is `true` only when x was new. In Java, `s.add(x)` returns `true` only when x was new. That 1 bit means "first time" or "repeat". Worked example 2 uses it to find a double booking, and the dry run uses it to skip a repeated start.

3 habits make a set much stronger:

1. **Ask about neighbours, not only x.** The set can answer `x - 1`, `x + 1`, `T - x` or the cell `(r, c + 1)` just as fast. Most tricks in this chapter are a smart neighbour question.
2. **Build once, then ask many times.** n inserts cost O(n). After that, every question is O(1). Inserts and questions can also come mixed, 1 at a time.
3. **A set forgets how many.** If 2 equal values can be inside and only 1 leaves, you need counts: a map from value to count, as in `hashing-patterns`. The window in section 5 needs exactly this.

For example, the values `4 1 3 2 2 9` give the set {1, 2, 3, 4, 9} of size 5. Is 5 there? No. Is 3 + 1 there? Yes. Is 9 - 1 there? No, so 9 starts a run of its own.

A hash set is not always the best tool. If the values are small, say 0 to 10^6, an array of flags (`vector<bool>` or `boolean[]`) is faster and simpler. If you need order, such as the smallest value or the next bigger one, use `set` or `TreeSet` in O(log n), or sort.

> **Note:** A C++ set has no `s[x]`, but a map does, and `m[x]` inserts x with the value 0. To only look, use `count` or `find`.
