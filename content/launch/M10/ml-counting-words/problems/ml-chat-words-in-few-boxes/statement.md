Put chat words into a fixed number `B` of boxes by hashing, instead of keeping a word list.

For letters $c_1, \dots, c_m$ (ASCII numbers, `a` is 97):

$$h_0 = 3000000019, \qquad h_j = (15485863 \cdot h_{j-1} + c_j) \bmod 2^{32}$$

With $h = h_m$:

- **box** $= h \bmod B$ (0 to $B - 1$);
- **sign** $= -1$ if $h \ge 2^{31}$, else $+1$.

For the word `a` the hash is 1795223494, so with `B = 5` it goes to box 4 with sign $+1$.

Each time a word appears in a chat, its sign is added to its box in that chat's row.

**Write `fill_boxes(chats, B)`.** `chats` is a list of lists of words (bhai, bhaiii, …). Return the integer table `(len(chats), B)` and the number of **clashes**: pairs of different words in the whole case sharing a box, whatever their signs. A word counts once for clashes however often written; three different words in one box make 3 pairs. An empty chat has a row of zeros.
