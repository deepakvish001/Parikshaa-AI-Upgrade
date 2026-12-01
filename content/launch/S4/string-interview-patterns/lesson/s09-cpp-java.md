**C++:**

- `string` is mutable. `s[i] = 'x'`, `swap(s[i], s[j])` and `s.resize(w)` change it in place, so in-place work needs no copy.
- Anagram key: `string k = w; sort(k.begin(), k.end());` sorts a **copy**. Sorting `w` itself changes the word you wanted to print. For the count key, build a string from the 26 counts with a letter or `#` between them.
- `unordered_map<string, vector<string>>` groups by key; keep a separate `order` vector if the output order matters.
- `stoi(t)` throws `invalid_argument` with no digits and `out_of_range` on overflow, but returns 12 for "12x". Use `stoi(t, &pos)` and check `pos == t.size()`. `stoll` is the 64-bit version.
- `getline(cin, line)` reads a line with its spaces. After `cin >> n`, the rest of that line is still waiting: call `getline` once to skip it.
- `s.substr(i, len)` takes a length, not an end index.

**Java:**

- `String` is immutable. `s.charAt(i)` reads; there is no way to write. For in-place work, copy once: `char[] a = s.toCharArray();` and build the result with `new String(a, 0, w)`.
- Anagram key: sort a `char[]` and use `new String(chars)`, or use `Arrays.toString(count)`, which gives a text like `[1, 0, 2, …]` with the separators built in. Never use the `int[]` itself as a map key: arrays compare by identity, so 2 equal arrays are 2 different keys.
- `Integer.parseInt` throws `NumberFormatException` on overflow, on "12x" and on "". `Long.parseLong` is the 64-bit version.
- `s.substring(i, j)` takes an end index, not a length. `split(",")` drops empty pieces at the end.
- Building a string with `+=` in a loop copies it every time: O(n²). Use a `StringBuilder`.

**Both:** compare 2 strings by their text with `==` in C++ but `equals` in Java; `==` on Java strings compares references and can say `false` for the same text.

> **Note:** A Java `HashMap` with `String` keys and a C++ `unordered_map<string, …>` both hash the whole key, so 1 lookup costs O(L), not O(1). With n words of length L, the grouping is O(n · L) on top of building the keys.
