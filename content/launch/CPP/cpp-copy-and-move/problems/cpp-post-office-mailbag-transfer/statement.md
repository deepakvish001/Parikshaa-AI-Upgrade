Build a mailbag class with correct copy, move and clean-up. A full bag holds `len` letter codes in an array made with `new int[len]`; an **empty bag** holds no array at all. A post office has `k` places for bags.

**Write the class `Mailbag`** with:
- `Mailbag()`, an empty bag, and `Mailbag(int len, int start)` with codes `start`, `start+1`, ..., `start+len-1`.
- A copy constructor and copy assignment: the target gets its **own** codes. Copying an empty bag gives an empty bag.
- A move constructor and move assignment: the codes go over **without being copied**, and the source becomes empty.
- `a = a` and `a = std::move(a)` change nothing.
- A destructor. An array that nobody uses any more must be freed at once.
- `int size() const`, `int get(int p) const`, `void set(int p, int v)`.

The program around the class is written for you. After every step it also prints how many arrays exist.
