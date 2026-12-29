A string `s` has letters, digits and the marks `-`, `.`, `_`. **Print the string after this repair:**

- The **letters** are placed in the letter slots in reversed order.
- The **digits** are placed in the digit slots in reversed order. Letters and digits never swap with each other.
- The marks do not move.
- **Capital or small belongs to the slot, not to the letter.** A slot that had a capital letter before still has a capital after; a slot that had a small letter still has a small one.

Try it by handling the characters yourself, without ready-made functions that reverse or change case. Write the function `fixNotice(s)` (in Python and C: `fix_notice`).
