For the annual fest of Gyan Deep School, the art club hangs a banner of letter cards above the stage. There are `n` cards, numbered `1` to `n`, tied one after another on a string. Card `h` hangs first, and for every card `i`, `next[i]` is the card tied right after card `i`, or `0` if card `i` is the last one. Card `i` shows the lowercase letter `ch[i]`.

Meena ma'am wants the banner to **read the same from left to right and from right to left**, because the stage has a big mirror behind it. There is no time to make new cards. But she may **take off at most one card**; the cards on both sides of it are then tied together.

For example, the banner `madaam` does not read the same both ways, but after taking off one of the two `a` cards in the middle it reads `madam`, which does. The banner `mithai` cannot be fixed by taking off one card.

You get several banners. **For each one, print `YES` if it reads the same both ways after taking off at most one card, and `NO` otherwise.** A banner that already reads the same both ways is a `YES`.

Write a function `canFixWithOne(nxt, ch, n, head)` (in Python and C: `can_fix_with_one`) that answers for one banner. Use `O(1)` extra memory: do not copy the letters into a new list or string. You may reverse parts of the chain while you check, but **leave every link as you found it** before you return. You may build real nodes with pointers or references, or use the arrays as the input gives them, where `0` plays the role of `nullptr` / `null`.

> **Note:** Taking off a card changes the position of every card after it. At the first pair of cards that do not match, there are two cards you could take off, and sometimes only one of them works.
