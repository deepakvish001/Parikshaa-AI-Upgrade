In S1 and S2 your Java starters had a closed `In` box: you only called `in.nextInt()`, `in.next()` and `in.nextLine()`. Now we open it. The class in the program below plays the same role, written out in full:

| Part | What it does |
|---|---|
| `br` | A `BufferedReader` with a 64 KB buffer (`1 << 16`). |
| `st` | The tokens of the current line; `null` before the 1st line. |
| `next()` | While the current line has no tokens left, read and cut the next line. Return 1 token, or `null` at the end of the input. |
| `nextInt()`, `nextLong()` | `next()` turned into a number. |
| `nextLine()` | The rest of the current line if tokens are left on it, else the next whole line. |
| `throws IOException` | Reading can fail, and Java makes every reading method say so. |

The `while` in `next()` is the key: empty lines and numbers spread over many lines need no special code.

**Lines after tokens.** After you read `3` from the line `3`, the reader stands just before that line's `'\n'`. A plain "read a line" now returns the empty rest of that line. C++ `getline` after `cin >> n` does this, and so does `Scanner.nextLine()` after `nextInt()`. Our `nextLine()` sees that no tokens are left and reads the next real line. In C++, the program below writes `getline(cin >> ws, name)`: `ws` skips the leftover `'\n'` first.

> **Note:** `cin >> ws` also skips empty lines. When an empty line matters, use `cin.ignore(numeric_limits<streamsize>::max(), '\n')`, which skips exactly the rest of the current line.
