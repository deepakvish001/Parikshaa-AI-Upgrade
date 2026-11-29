A boxed number costs memory and time. Here is where the bytes go on a usual 64-bit JVM (heap under 32 GB, so references are 4 bytes):

| Storage | Per value | 10^7 values |
|---|---|---|
| `int[]` | 4 bytes, the value itself | about 38 MB |
| `ArrayList<Integer>` | a 4-byte reference in the list + a 16-byte `Integer` object (12-byte header, 4-byte value) | about 191 MB |

That is about 20 bytes against 4: **roughly 4 to 5 times** the memory. The exact number depends on the JVM. Small values that hit the cache share objects and cost less. An `ArrayList` that has grown also keeps some empty slots, which costs more.

**Time.** Every `add` may create an object, and every `get` follows a reference and then unboxes. `Integer` objects are scattered on the heap, unlike the side-by-side values of `int[]`, and the garbage collector must track millions of them. In a tight loop over 10^7 values, the boxed version is often several times slower.

**What to do in contests:**

- Use `int[]` or `long[]` for big fixed-size data and for hot loops.
- Keep sums and counters as `int` or `long`, never `Integer`. `Integer sum = 0; sum += x;` boxes a new object on almost every step.
- `ArrayList<Integer>`, `HashMap<Integer, Integer>` and `PriorityQueue<Integer>` are fine for moderate sizes. Switch to `int[]` when n reaches 10^6 and time is tight.

**C++ has no such cost.** A template makes real `int` code, so `vector<int>` stores plain 4-byte values, like a C++ array.
