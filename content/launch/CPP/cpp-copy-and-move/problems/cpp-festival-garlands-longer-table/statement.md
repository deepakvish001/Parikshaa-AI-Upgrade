For a festival, garlands lie in a row on a table. When the table gets too small, all garlands go to a longer one. In the program the row is a `vector<Garland>`, and nobody wants a garland **copied** just because the table changed.

**Write the class `Garland`**, which owns an array of flower colours made with `new int[len]`:
- `Garland(int len, int colour)` makes `len` flowers of that colour.
- It can be copied (constructor and assignment) and moved (constructor and assignment). A copy has its own flowers. A move takes the flowers without copying them.
- Every copy operation does `++Tally::copies`; every move operation does `++Tally::moves`.
- When the `vector` changes to a longer table, it must **move** the garlands, never copy them.
- `int size() const`, `int get(int p) const`, `void set(int p, int v)`, and a destructor.

The program around the class is written for you. It reserves room for `2000` garlands at the start.
