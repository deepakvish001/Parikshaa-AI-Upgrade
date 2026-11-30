Your program does not touch the screen or a file itself. It asks the operating system with a **system call**, such as `read` or `write`, and 1 system call costs far more than adding 2 numbers. So fast readers and writers keep a **buffer**, a few KB of memory. Output collects there and leaves in 1 big `write`; input arrives in big blocks. Sending the buffer out is a **flush**.

Each slow default breaks this trick:

| Default | What it costs |
|---|---|
| C++ `cin`/`cout` synced with C stdio | Every `>>` and `<<` also passes through C's stdio, so `printf` and `cout` can share 1 stream. Extra work per item. |
| C++ `cin` tied to `cout` | `cout` is flushed before each read. 1 `write` per read. |
| C++ `endl` | `'\n'` plus a flush. 1 `write` per line. |
| Java `Scanner` | Finds each token with a regular expression: correct, but slow. |
| Java `System.out.println` | Flushes and takes a lock on every call. 1 `write` per line. |
| Python `input()` | Extra work per line; `sys.stdin.readline` is faster. |

We counted `write` calls on our machine (Linux, GCC 13, OpenJDK 21). Each program printed 1 to 100000, 1 number per line, into a file:

| Program | `write` calls |
|---|---|
| C++ `cout << i << endl` | 100000 |
| C++ `cout << i << '\n'`, default sync | 144 |
| C++ `cout << i << '\n'` after the 2 fast lines | 72 |
| Java `System.out.println(i)` | 100000 |
| Java `PrintWriter` over a `BufferedOutputStream` | 72 |

All wrote the same 588895 bytes. A C++ program that read 100000 numbers and printed each made 100000 `write` calls while `cin` was tied to `cout`, and 79 after `cin.tie(nullptr)`.

> **Note:** The default sync adds few `write` calls but still costs time inside your program. We give counts, not seconds, because seconds depend on the machine.
