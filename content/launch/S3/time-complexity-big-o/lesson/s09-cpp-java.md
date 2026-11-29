Big-O is the same in every language. But some single lines of code hide a loop inside them, and those hidden costs differ between C++ and Java. A line that looks like 1 operation can be O(n). Put it inside a loop of n and you get O(n²) without seeing a second loop.

**Hidden costs in C++:**

| Code | Cost | Why |
|---|---|---|
| `s.substr(i, len)` | O(len) | builds a new string and copies `len` characters |
| `void f(vector<int> v)` | O(n) per call | passing by value copies the whole vector; write `const vector<int>& v` |
| `map` / `set`: insert, find, erase | O(log n) | a balanced tree; `unordered_map` is O(1) on average |
| `s = s + c` in a loop | O(n) per step | builds a new string each time; `s += c` or `s.push_back(c)` is O(1) on average |
| `v.erase(v.begin())` | O(n) | every later element moves 1 place left |
| `strlen(s)` in a loop condition | O(n) per check | it walks the whole string every time |

**Hidden costs in Java:**

| Code | Cost | Why |
|---|---|---|
| `s += c` on a `String` in a loop | O(n) per step, O(n²) total | a `String` cannot change, so each `+=` copies it; use `StringBuilder` |
| `list.remove(0)` on an `ArrayList` | O(n) | every later element moves 1 place left; use `ArrayDeque` for a queue |
| `ArrayList<Integer>` | same Big-O, slower | **boxing**: each number is a separate object, several times bigger than an `int`; use `int[]` when you can |
| `s.substring(i, j)` | O(j − i) | copies the characters into a new string |
| `TreeMap` / `TreeSet` | O(log n) | a balanced tree; `HashMap` is O(1) on average |
| `list.contains(x)` | O(n) | it checks the elements one by one |

Recursion depth is another difference. A C++ program on a typical judge can go about 10^5 to 10^6 calls deep. Java's default stack is smaller, and a deep recursion throws `StackOverflowError` much sooner. In Java, either rewrite the recursion as a loop, or run the work in a `new Thread(null, task, "main", 1 << 26)` with a bigger stack.

> **Note:** Fast I/O is a constant factor, not a Big-O change, but with 10^6 numbers it can decide the verdict. Use `ios::sync_with_stdio(false); cin.tie(nullptr);` in C++ and `BufferedReader` instead of `Scanner` in Java.
