School ke scorer ke paas chaar buttons wali ek chhoti machine hai. Score `0` se shuru hota hai, aur har button ek number `x` leta hai:

| name | naya score |
|---|---|
| `run` | score + x, par zyada se zyada `1000000` |
| `undo` | score - x, par kam se kam `0` |
| `boost` | score * x, par zyada se zyada `1000000` |
| `best` | score aur x mein jo bada ho |

Type `struct Button { const char *name; int (*apply)(int score, int x); };` diya hua hai. **Chaar functions, array `buttons`** (table ke order mein, ant mein `{NULL, NULL}`) **aur `const struct Button *findButton(const char *name)` likho**, jo theek usi naam wala button ya `NULL` lautata hai.

Program pehle tumhare array par chal kar naam print karta hai, phir buttons dabata hai. Jo naam kisi button ka nahi, us par `?` print hota hai aur score wahi rehta hai.
