A school scorer has a small machine with four buttons. The score starts at `0`, and every button takes one number `x`:

| name | new score |
|---|---|
| `run` | score + x, but at most `1000000` |
| `undo` | score - x, but at least `0` |
| `boost` | score * x, but at most `1000000` |
| `best` | the larger of score and x |

The type `struct Button { const char *name; int (*apply)(int score, int x); };` is given. **Write the four functions, the array `buttons`** (in the order of the table, ended by `{NULL, NULL}`) **and `const struct Button *findButton(const char *name)`**, which returns the button with exactly that name, or `NULL`.

The program first prints the names by walking your array, then presses the buttons. A name that is no button prints `?` and the score stays.
