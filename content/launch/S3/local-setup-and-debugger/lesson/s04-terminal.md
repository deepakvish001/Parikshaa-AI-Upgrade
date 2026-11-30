The terminal is the most honest way to run, because it does what the judge does. In the folder of your file:

```bash
g++ -std=c++17 -O2 -Wall -Wextra a.cpp -o a
./a < in.txt
```

```bash
javac Main.java
java Main < in.txt
```

| Piece | Meaning |
|---|---|
| `< in.txt` | stdin comes from the file, not the keyboard |
| `> out.txt` | stdout goes into the file, not the screen (an old `out.txt` is overwritten) |
| `diff out.txt expected.txt` | prints nothing if the 2 files are equal, else the lines that differ |
| `time ./a < big.txt` | how long the run took |

The whole check in 1 line:

```bash
./a < in.txt > out.txt && diff out.txt expected.txt && echo OK
```

Without `< in.txt` the program waits for you to type. End typed input with Ctrl+D on Linux and macOS, or Ctrl+Z and then Enter on Windows.

> **Note:** On Windows, PowerShell does not accept `<`. Use the WSL or MSYS2 terminal, or `cmd`, where `fc out.txt expected.txt` does the job of `diff`.

Try it on the program below, with these 2 lines saved as `in.txt`:

```text
5
3 -8 12 0 7
```
