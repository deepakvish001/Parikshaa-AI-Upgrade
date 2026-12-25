Lata types a telegram on a machine that shows the message on a paper strip. The strip is empty at first. Then she presses `n` keys, given as a string `keys`, from left to right:

- a lowercase letter adds that letter at the end of the message;
- `<` erases the last letter of the message. On an empty message it does nothing.

A **phrase** of the message is any non-empty run of consecutive letters in it. The office charges by the number of **different** phrases. Equal phrases are counted once, wherever they appear.

**After every key press, find the number of different phrases in the message as it is now.**

Write the function `countPhrases(keys)` (in Python and C: `count_phrases`) that returns these `n` numbers in order.
