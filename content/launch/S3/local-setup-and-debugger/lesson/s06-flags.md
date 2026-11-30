The judge compiles C++ with `g++ -std=c++17 -O2` and shows you no warnings, and it runs Java without `-ea`. On your machine you can switch on checks the judge leaves off:

| Flag | What it catches | Cost |
|---|---|---|
| `-Wall -Wextra` | at compile time: a variable used before it is set, `if (x = 5)`, signed and unsigned compared, a missing `return` | nothing at run time: use it always |
| `-fsanitize=address` | reading or writing outside an array or `vector`, use after `delete` | about 2 times slower or more, and much more memory |
| `-fsanitize=undefined` | signed overflow, shifting too far, dividing by 0 | slower |
| `-D_GLIBCXX_DEBUG` | `v[i]` out of range, broken iterators, `lower_bound` on unsorted data | some calls do O(n) extra work: each `lower_bound` checks the whole range |
| `java -ea` | your own `assert` lines in Java | small |

The local check build, with `-g` added so the reports carry line numbers:

```bash
g++ -std=c++17 -O2 -g -Wall -Wextra -fsanitize=address,undefined -D_GLIBCXX_DEBUG a.cpp -o a
```

In a report, the 1st line names the problem and the 1st line with your file name gives the line. The undefined-behaviour checker keeps running after a message; `-fno-sanitize-recover=all` stops at the 1st.

Java checks every index itself and has no undefined behaviour, so it needs no sanitizer. Its silent bug is overflow; guard such places with `assert cond : "message";`, which runs only under `java -ea Main`. In C++ it is the other way round: `assert(cond)` from `<cassert>` is on by default, and `-DNDEBUG` turns it off.

> **Note:** The sanitizer build is slow and hungry, so use it only to find bugs on small and medium tests. Measure speed with the plain `-O2` build, because that is what the judge runs. Never put `#define _GLIBCXX_DEBUG` in the code you submit: the judge would then run the slow checked library too.
