The template in both languages:

| Part | C++ | Java |
|---|---|---|
| Fast input | `ios::sync_with_stdio(false); cin.tie(nullptr);` | a `FastReader`: `BufferedReader` and `StringTokenizer` |
| Fast output | `'\n'`, never `endl` | a `PrintWriter` over a `BufferedWriter` |
| 64-bit | `using ll = long long;` | `long` |
| Per test | `void solve()`, called t times | `static void solve()`, called t times |
| The end | nothing extra | `out.close()` at the end of `main` |

**C++:** keep only what you need: fast I/O, `long long`, and `solve()` per test. Macros you do not use daily hide bugs.

**Java:** the template is `class Main`, a `FastReader`, a `PrintWriter` and `solve()`, with `out.close()` at the end. Forget the close and nothing is written: WA on test 1 with empty output. `Scanner` is too slow for 2·10^5 numbers.

**Both:** locals inside `solve()` start fresh in every test. A global or `static` counter must be reset by hand; that is the hands-on bug.
