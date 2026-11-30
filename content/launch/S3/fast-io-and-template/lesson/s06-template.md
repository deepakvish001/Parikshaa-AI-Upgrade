A template is the file you paste before you think. Keep it short enough to read in 30 seconds. Each part of ours has a job:

| Part | C++ | Java | Why |
|---|---|---|---|
| Headers | `bits/stdc++.h`, `using namespace std;` | `java.io.*`, `java.util.*` | Every library, no list to maintain. |
| 64-bit name | `using ll = long long;` | `long` | Sums of 10^5 numbers up to 10^9 overflow 32 bits. |
| Fast I/O | the 2 lines | `In`, `PrintWriter out` | The last 3 sections. |
| `solve()` | 1 test: read, solve, print | the same | 1 test and T tests are the same code. |
| Test loop | `cin >> t; while (t--) solve();` | `while (t-- > 0) solve();` | For 1 test, delete the read of `t`. |
| End | `main` returns, `cout` flushes | `out.flush()` | No flush, no Java output. |

What it leaves out is a choice too: no `#define` loops, no macros for `push_back`, no 1-letter names to decode under stress. A macro saves 3 letters and can hide a bug. Debug lines go to stderr, as the 3rd worked example shows, so they need no macro either.

> **Note:** Type your template from memory once, and change only what you understand. A copied template full of lines you cannot explain is a risk in a contest.
