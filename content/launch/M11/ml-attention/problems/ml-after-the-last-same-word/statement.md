A class plays a game. One student says words one after another, and after each word the others guess the next one. Their rule: find the **latest earlier** place where the same word was said, and guess the word that came **right after** it. If the word was never said before, guess the word itself again.

In "tea milk sugar tea" the guess after the second "tea" is "milk". In "tea tea" the guess after the second "tea" is "tea".

One attention layer can play this game with no training at all, if its four matrices are chosen well. You choose them by hand. The layer is fixed and stands in the program around your function.

**The input table.** Words are numbers from 0 to `words - 1`, and a text has at most `longest` words. Row `i` of the table $X$ has $D = 2 \cdot \text{words} + \text{longest}$ numbers, three blocks side by side. All are 0 except these 1s:

- block 1, `words` columns: a 1 at the word at place `i`
- block 2, `words` columns: a 1 at the word at place `i - 1`; for place 0 this block is all 0
- block 3, `longest` columns: a 1 at the place `i`, counted from 0

**The layer**, with $d$ the number of columns of $W_{Q}$:

$$Q = X W_Q \qquad K = X W_K \qquad V = X W_V$$

$$A = \text{softmax}\left(\frac{Q K^\top}{\sqrt{d}}\right) \qquad R = A V W_O$$

Softmax runs along each row, and place `i` hears only the places $j \le i$, itself too. The guess at place `i` is the column of the largest number in row `i` of $R$ (the smallest such column if several are equal).

**Write `wire_layer(words, longest)`.** Return `WQ, WK, WV, WO`: float arrays of shapes `(D, d)`, `(D, d)`, `(D, e)` and `(e, words)`. You choose `d` and `e`, each from 1 to `D`. Every entry must lie between `-1000000` and `1000000`. The same four matrices must guess right in **every** text of 1 to `longest` words; you do not see the texts.
