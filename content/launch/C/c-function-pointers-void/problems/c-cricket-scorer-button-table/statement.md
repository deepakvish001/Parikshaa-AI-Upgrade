Write four score functions and a lookup table. The score starts at `0`; each button takes a number `x`:

| name | new score |
|---|---|
| `run` | score + x, at most `1000000` |
| `undo` | score - x, at least `0` |
| `boost` | score * x, at most `1000000` |
| `best` | larger of score and x |

Given: `struct Button { const char *name; int (*apply)(int score, int x); };`. **Write the functions, the array `buttons`** (table order, ended by `{NULL, NULL}`) **and `const struct Button *findButton(const char *name)`**, returning the button with exactly that name, or `NULL`.

The program prints the names from your array, then presses buttons. An unknown name prints `?` and the score stays.
