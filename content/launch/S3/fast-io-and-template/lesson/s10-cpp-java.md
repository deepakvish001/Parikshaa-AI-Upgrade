**C++:**

- Start `main` with `ios::sync_with_stdio(false);` and `cin.tie(nullptr);`, and end lines with `'\n'`, not `endl`.
- After that, never mix `scanf`/`printf` with `cin`/`cout`: lines come out of order or input goes missing.
- `cout` is flushed when `main` returns. After a crash the buffer is lost, so a Runtime Error can show less output than was printed.
- `getline` after `cin >> n` needs `cin.ignore(...)` or `cin >> ws` first.

**Java:**

- Read with `BufferedReader` + `StringTokenizer`, or a `DataInputStream` byte reader for the biggest inputs. Not `Scanner`.
- Write with `PrintWriter(new BufferedOutputStream(System.out))` and call `out.flush()` at the end.
- Do not mix `System.out.println` with `out`. Debug goes to `System.err`.
- `readLine()` returns the line without `'\n'`, and `null` at the end. It also drops a `'\r'`, which C++ `getline` keeps.

**Both:** the judge reads only stdout. Debug on stderr does not change the verdict, but it costs time.
