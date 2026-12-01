A global array in C++, or a `static` array in Java, is set to 0 **once**, at program start. Test 2 sees what test 1 left.

Below, version A never resets; version B clears cells 0 to n before each test. In test 2, version A still remembers 1 and 2, so it finds 0 new values.

3 cheap, safe fixes:

- **Reset only what this test can touch.** Values are at most n, so clear cells 0 to n: O(n) per test.
- **Undo your own changes** after the test.
- **Declare per-test data inside the loop**, sized by n: `vector<int> cnt(n + 1)` or `new int[n + 1]`.

Not safe: `memset(cnt, 0, sizeof cnt)` on a global array of 10^6 `int` values in every test. With t = 10^4 that writes 4·10^10 bytes.

Also reset counters, answer variables, `vector`s and graph adjacency lists (only lists 1 to n).
