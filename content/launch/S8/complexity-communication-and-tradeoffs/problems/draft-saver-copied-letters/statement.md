Count how many letters are copied if the whole draft is saved after every key press.

A chat app saves a full copy of the message being typed (the draft) after **every** key press. Saving copies every letter in the draft at that moment.

The key presses are a string `keys`:

- a small letter adds that letter at the end of the draft;
- `<` removes the last letter, and does nothing if the draft is empty;
- `!` sends the message, so the draft becomes empty.

The draft is empty at the start.

**Return the total number of letters the app copies over all key presses.**

Write the function `copiedLetters(keys)` (in Python and C: `copied_letters`) that returns this total.
