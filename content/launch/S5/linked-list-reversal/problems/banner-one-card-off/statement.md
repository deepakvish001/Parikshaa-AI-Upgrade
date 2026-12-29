A banner is a linked list of `n` letter cards. **For each banner, print `YES` if it reads the same from both ends after taking off at most one card, and `NO` otherwise.** For example, `madaam` becomes `madam` by taking off one `a`; `mithai` cannot be fixed.

Cards are numbered `1` to `n`. Card `h` hangs first, `next[i]` is the card right after `i` (`0` if `i` is last), and card `i` shows the lowercase letter `ch[i]`.

Write a function `canFixWithOne(nxt, ch, n, head)` (in Python and C: `can_fix_with_one`) that answers for one banner. Use `O(1)` extra memory: do not copy the letters into a new list or string. You may reverse parts of the chain while you check, but **leave every link as you found it** before you return. You may build real nodes, or use the arrays as given, where `0` plays the role of `nullptr` / `null`.

> **Note:** At the first pair of cards that do not match, there are two cards you could take off, and sometimes only one of them works.
