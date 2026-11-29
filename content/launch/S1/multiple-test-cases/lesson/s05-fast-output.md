With t up to 10^4 and up to 2 * 10^5 numbers, input and output speed starts to matter. A few small habits in C++ make a big difference:

```cpp
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read with cin and print with cout as usual
}
```

- `ios::sync_with_stdio(false);` lets `cin` and `cout` stop waiting for C's `scanf` and `printf`, so they get much faster. After this line, use only `cin` and `cout`; do not mix in `scanf` or `printf`.
- `cin.tie(nullptr);` stops `cout` from flushing before every `cin`.
- Print `"\n"`, not `endl`. `endl` also **flushes** (forces the output out) every time: 10^4 answers, 10^4 slow flushes. `"\n"` only ends the line.

In Java, the `In` class already reads fast with a `BufferedReader`; `Scanner` is much slower on big inputs. For output, one `System.out.println` per case is fine at this stage (t <= 10^4). Building big output first and printing it once comes in S2 (`string-building-and-lines`).
