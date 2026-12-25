A chat app on Meena's phone is slow, and she wants to know why. After **every** key press, the app saves a full copy of the message she is typing (the draft). Saving copies every letter that is in the draft at that moment.

Her key presses are given as a string `keys`:

- a small letter adds that letter at the end of the draft;
- `<` removes the last letter, and does nothing if the draft is empty;
- `!` sends the message, so the draft becomes empty.

The draft is empty at the start. **Find the total number of letters the app copies over all key presses.**

Write the function `copiedLetters(keys)` (in Python and C: `copied_letters`) that returns this total.
