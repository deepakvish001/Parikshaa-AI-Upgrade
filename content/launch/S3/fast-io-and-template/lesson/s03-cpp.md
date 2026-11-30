Put 2 lines at the start of `main`, before any input or output:

```cpp
ios::sync_with_stdio(false);
cin.tie(nullptr);
```

The 1st lets `cin` and `cout` keep their own buffers instead of passing every item through C's stdio. The 2nd stops `cin` from flushing `cout` before each read. Then print `'\n'`, not `endl`: you almost never need its "flush now" part.

**Never mix after unsync.** With sync off, `cout` and `printf` have 2 separate buffers, each flushed when it fills or the program ends. Lines can come out of order:

```cpp
ios::sync_with_stdio(false);
cin.tie(nullptr);
cout << "line 1 (cout)\n";
printf("line 2 (printf)\n");
cout << "line 3 (cout)\n";
printf("line 4 (printf)\n");
```

On our machine (GCC 13) this printed:

```text
line 1 (cout)
line 3 (cout)
line 2 (printf)
line 4 (printf)
```

Mixing `cin` with `scanf` is worse: each reads its own block of input, so one misses numbers the other took. Use 1 family per file.

> **Note:** In interactive problems the judge waits for your question before it sends more input. There you must flush after each question, with `cout << flush` or `endl`.
