Chaar score functions aur ek lookup table likho. Score `0` se shuru; har button number `x` leta hai:

| name | naya score |
|---|---|
| `run` | score + x, max `1000000` |
| `undo` | score - x, min `0` |
| `boost` | score * x, max `1000000` |
| `best` | score aur x mein bada |

Diya hai: `struct Button { const char *name; int (*apply)(int score, int x); };`. **Functions, array `buttons`** (table ke order mein, ant mein `{NULL, NULL}`) **aur `const struct Button *findButton(const char *name)` likho**, jo theek usi naam ka button ya `NULL` de.

Program tumhare array se naam print karta hai, phir buttons dabata hai. Anjaan naam par `?` aur score wahi.
