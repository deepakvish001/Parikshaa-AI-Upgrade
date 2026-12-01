Each example has 1 bug, the exact message our tools printed (GCC 13 and OpenJDK 21, trimmed) and the fix. The fixed programs are below.

**Worked example 1: a sum that was never set.**

```cpp
int a[4] = {3, 1, 4, 1};
int sum;
for (int i = 0; i < 4; i++) sum += a[i];
cout << "sum = " << sum << "\n";
```

`g++ -std=c++17 -O2 -Wall -Wextra sum.cpp` says:

```text
sum.cpp:7:37: warning: 'sum' is used uninitialized [-Wuninitialized]
    7 |     for (int i = 0; i < 4; i++) sum += a[i];
sum.cpp:6:9: note: 'sum' was declared here
```

Without `-Wall`: no message, and `sum = 9` by luck on our machine; the judge may print anything. Java refuses to compile it:

```text
Main.java:5: error: variable sum might not have been initialized
        for (int i = 0; i < 4; i++) sum += a[i];
```

Fix: `int sum = 0;`.

**Worked example 2: reading 1 past the end.** The largest rise between neighbours in `h = {2, 5, 4, 9}`:

```cpp
for (int i = 0; i < (int)h.size(); i++)
    best = max(best, h[i + 1] - h[i]);
```

When `i` is 3, `h[i + 1]` is `h[4]`, which does not exist. The plain `-O2` build printed `largest rise = 5`, the right answer, by luck. `-Wall` says nothing. The check build stops at once:

```text
Error: attempt to subscript container with out-of-bounds index 4, but
container only holds 4 elements.
```

Without `-D_GLIBCXX_DEBUG`, AddressSanitizer reports the same read:

```text
==17740==ERROR: AddressSanitizer: heap-buffer-overflow on address 0x502000000020
READ of size 4 at 0x502000000020 thread T0
    #0 0x55a3cc996925 in main rise.cpp:9
```

Java throws on its own:

```text
Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index 4 out of bounds for length 4
	at Main.main(Main.java:6)
```

Fix: loop while `i + 1 < size`, so the last pair is `h[2]`, `h[3]`.

**Worked example 3: an overflow with no crash.** The number of pairs among `n = 50000` people is n · (n − 1) / 2:

```cpp
int n = 50000;
int pairs = n * (n - 1) / 2;
```

`n * (n - 1)` is about 2.5 · 10^9, more than an `int` holds. The plain build printed `pairs = -897508648`. `-fsanitize=undefined` names the line:

```text
pairs.cpp:6:19: runtime error: signed integer overflow: 50000 * 49999 cannot be represented in type 'int'
```

Java prints the same `-897508648` silently: overflow is legal there. A guard line `assert pairs >= 0 : "pairs overflowed: " + pairs;` does nothing under `java Main`, but `java -ea Main` stops:

```text
Exception in thread "main" java.lang.AssertionError: pairs overflowed: -897508648
	at Main.main(Main.java:5)
```

Fix: do the maths in `long long` (C++) or `long` (Java). The fixed programs keep the `assert` as a guard.
