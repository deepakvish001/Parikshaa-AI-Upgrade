The hostel notice board is a row of slots. Every slot holds one character: a letter, a digit, or one of the marks `-`, `.`, `_`.

The warden gives this repair rule:

- The **letters** change places among the letter slots: their order becomes reversed.
- The **digits** change places among the digit slots: their order becomes reversed too. Letters and digits never swap with each other.
- The marks do not move.
- **Capital or small belongs to the slot, not to the letter.** A slot that had a capital letter before still has a capital letter after. A slot that had a small letter still has a small one.

**Print the board after the repair.**

Try it by looking at the characters yourself, without ready-made functions that reverse or change case. Write the function `fixNotice(s)` (in Python and C: `fix_notice`).
