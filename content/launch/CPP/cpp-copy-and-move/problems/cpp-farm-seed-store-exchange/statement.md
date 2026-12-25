A farm keeps the weights of its seed sacks in `k` stores. Each store owns an array made with `new int[n]`.

**Write the class `SeedStore`**, which owns that array:
- `SeedStore(int n, int start)` makes `n` sacks with weights `start`, `start+1`, ..., `start+n-1`.
- A copy (constructor) and an assignment `a = b` give `a` its **own** array with the same weights. `a = a` changes nothing.
- If memory runs out during `a = b`, `a` must stay **exactly as it was**.
- `swap(a, b)` exchanges two stores. It must not copy any weight and must not ask for memory.
- `int size() const`, `int get(int p) const` and `void set(int p, int v)`, with `p` from `0`.
- The destructor frees the array. No memory may leak.

The program around the class is written for you. It counts the arrays that exist and can make the next `new int[...]` fail.
