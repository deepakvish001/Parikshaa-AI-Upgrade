A message is empty at first. Then `n` keys are pressed, given as a string `keys`, from left to right:

- a lowercase letter adds that letter at the end of the message;
- `<` erases the last letter. On an empty message it does nothing.

**After every key press, find the number of different phrases in the message as it is now.** A **phrase** is any non-empty run of consecutive letters in it. Equal phrases are counted once, wherever they appear.

Write the function `countPhrases(keys)` (in Python and C: `count_phrases`) that returns these `n` numbers in order.
